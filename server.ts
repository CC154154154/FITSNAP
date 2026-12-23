import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface WardrobeSummary {
  id: string;
  slot: string;
  name: string;
  brand?: string;
  tags?: string[];
  warmth?: number;
}

interface StylistRequestBody {
  occasion?: string;
  profile?: {
    gender?: string;
    height?: number;
    weight?: number;
    shape?: string;
    fit?: string;
  };
  spot?: {
    name?: string;
    temp?: number;
    vibe?: string;
    alert?: string;
  };
  wardrobe?: WardrobeSummary[];
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/weather', async (req, res) => {
    const lat = Number(req.query.lat);
    const lon = Number(req.query.lon);
    const city = typeof req.query.city === 'string' ? req.query.city.trim().slice(0, 32) : '台北';

    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return res.status(400).json({ error: '無效的城市座標參數' });
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=precipitation_probability&forecast_days=1&timezone=auto`;
      const upstream = await fetch(url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'fitsnap-weather-client' },
      });
      if (!upstream.ok) {
        return res.status(502).json({ error: '即時氣象服務暫時無法取得資料' });
      }
      const data = (await upstream.json()) as {
        current?: {
          temperature_2m?: number;
          apparent_temperature?: number;
          weather_code?: number;
          wind_speed_10m?: number;
        };
        hourly?: {
          precipitation_probability?: number[];
        };
      };

      const temp = Math.round(data.current?.temperature_2m ?? 24);
      const apparentTemp = Math.round(data.current?.apparent_temperature ?? temp);
      const windSpeed = Math.round(data.current?.wind_speed_10m ?? 8);
      const code = Number(data.current?.weather_code ?? 0);
      const hourlyRain = data.hourly?.precipitation_probability ?? [];
      const rainChance = hourlyRain.length
        ? Math.max(...hourlyRain.slice(0, 12).map((n) => Number(n) || 0))
        : 10;

      let conditionLabel = '晴朗舒爽';
      if (code === 0) conditionLabel = '晴空萬里';
      else if (code <= 3) conditionLabel = '多雲微風';
      else if (code <= 48) conditionLabel = '霧氣朦朧';
      else if (code <= 67) conditionLabel = '微雨綿綿';
      else if (code <= 77) conditionLabel = '降雪微寒';
      else if (code <= 82) conditionLabel = '午後陣雨';
      else conditionLabel = '雷陣雨警戒';

      const tips: string[] = [];
      if (rainChance >= 45 || code >= 51) {
        tips.push(`降雨機率 ${rainChance}%，記得帶折疊傘與防潑水鞋履`);
      }
      if (apparentTemp <= 19) {
        tips.push('體感偏涼，推薦疊穿針織或廓形外套保暖');
      } else if (apparentTemp >= 28) {
        tips.push('陽光偏暖，推薦透氣輕薄上衣與淺色系降溫');
      } else {
        tips.push('氣溫剛剛好，單穿或輕薄外搭都很上鏡');
      }
      if (windSpeed >= 20) {
        tips.push('風勢偏大，長裙或寬褲可注意防風層次');
      }

      return res.json({
        city,
        temp,
        apparentTemp,
        rainChance,
        windSpeed,
        conditionLabel,
        outfitTip: `${city}即時體感 ${apparentTemp}°C（${conditionLabel}）・${tips.join('；')}`,
        updatedAt: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }),
      });
    } catch {
      return res.status(502).json({ error: '目前無法連線即時氣象，請稍後再試' });
    } finally {
      clearTimeout(timeoutId);
    }
  });

  app.post('/api/stylist/recommend', async (req, res) => {
    const body = req.body as StylistRequestBody;
    const occasion = typeof body?.occasion === 'string' ? body.occasion.trim().slice(0, 300) : '';
    const profile = body?.profile;
    const spot = body?.spot;
    const wardrobe = Array.isArray(body?.wardrobe) ? body.wardrobe.slice(0, 40) : [];

    if (!occasion) {
      return res.status(400).json({ error: '請輸入約會行程、場合或想要的穿搭感覺。' });
    }
    if (wardrobe.length === 0) {
      return res.status(400).json({ error: '衣櫃中沒有可用的單品，請先加入單品。' });
    }

    const tops = wardrobe.filter((w) => w.slot === '上衣');
    const bottoms = wardrobe.filter((w) => w.slot === '下身');
    const accs = wardrobe.filter((w) => w.slot === '飾品');
    const shoes = wardrobe.filter((w) => w.slot === '鞋履');

    if (!tops.length || !bottoms.length || !accs.length || !shoes.length) {
      return res.status(400).json({ error: '衣櫃需至少包含上衣、下身、飾品與鞋履各一件。' });
    }

    let ai: GoogleGenAI;
    try {
      ai = getGeminiClient();
    } catch {
      return res.status(503).json({
        error: '尚未偵測到伺服器端 Gemini API 金鑰，請在 Settings > Secrets 確認設定。',
      });
    }

    const wardrobeLines = wardrobe
      .map(
        (w) =>
          `- [${w.slot}] id="${w.id}" 名稱="${w.name}" 風格=${(w.tags ?? []).join('/')} 厚薄=${w.warmth ?? 2}`
      )
      .join('\n');

    const prompt = `
你是一位懂台北／首爾街頭流行、擅長依個人身形與約會場景搭配的專業造型師。
請根據以下使用者資訊，從他的衣櫃中配出 **3 套風格有區隔** 的完整穿搭提案（每套必須包含上衣、下身、飾品、鞋履各 1 件，且 id 必須嚴格從下方衣櫃清單挑選）：

【使用者身形與性別認同】
性別與風格認同：${profile?.gender ?? '女性'}
身高：${profile?.height ?? 163} cm，體重：${profile?.weight ?? 50} kg，身形：${profile?.shape ?? '梨形'}，版型偏好：${profile?.fit ?? '標準'}
（請以包容、不設性別刻板印象的語氣提供比例與搭配建議）

【目前選擇約會地點與天氣】
地點：${spot?.name ?? '大稻埕河岸咖啡'}（${spot?.temp ?? 24}°C，${spot?.vibe ?? '微風鬆弛'}）
天氣提醒：${spot?.alert ?? ''}

【使用者本次行程與心情需求】
「${occasion}」

【使用者現有衣櫃清單（請嚴格使用 id）】
${wardrobeLines}

請用自然親切的繁體中文回覆 JSON，每套包含：
- title：4~10 字吸睛穿搭主題名
- matchScore：82~99 之間的整數適配度
- summary：一句話說明為何這套適合這次行程與天氣（30字內）
- bodyTip：針對此身形的顯瘦／比例小技巧（35字內）
- topId, bottomId, accessoryId, shoeId：必須完全符合衣櫃清單中對應部位的 id
`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            '你是 FITSNAP 智慧造型師，回覆必須是精準、親切的繁體中文 JSON，只挑選清單中真實存在的單品 id。',
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              stylistNote: {
                type: Type.STRING,
                description: '整體造型師開場點評（25字內）',
              },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    matchScore: { type: Type.INTEGER },
                    summary: { type: Type.STRING },
                    bodyTip: { type: Type.STRING },
                    topId: { type: Type.STRING },
                    bottomId: { type: Type.STRING },
                    accessoryId: { type: Type.STRING },
                    shoeId: { type: Type.STRING },
                  },
                  required: [
                    'title',
                    'matchScore',
                    'summary',
                    'bodyTip',
                    'topId',
                    'bottomId',
                    'accessoryId',
                    'shoeId',
                  ],
                },
              },
            },
            required: ['stylistNote', 'recommendations'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText) as {
        stylistNote?: string;
        recommendations?: Array<{
          title: string;
          matchScore: number;
          summary: string;
          bodyTip: string;
          topId: string;
          bottomId: string;
          accessoryId: string;
          shoeId: string;
        }>;
      };

      const validTopIds = new Set(tops.map((t) => t.id));
      const validBottomIds = new Set(bottoms.map((b) => b.id));
      const validAccIds = new Set(accs.map((a) => a.id));
      const validShoeIds = new Set(shoes.map((s) => s.id));

      const normalized = (parsed.recommendations ?? []).slice(0, 3).map((rec, idx) => ({
        id: `ai-rec-${Date.now()}-${idx}`,
        title: rec.title || `精選約會提案 #${idx + 1}`,
        matchScore: Math.min(99, Math.max(80, Math.round(rec.matchScore || 92))),
        summary: rec.summary || '',
        bodyTip: rec.bodyTip || '',
        topId: validTopIds.has(rec.topId) ? rec.topId : tops[idx % tops.length].id,
        bottomId: validBottomIds.has(rec.bottomId) ? rec.bottomId : bottoms[idx % bottoms.length].id,
        accessoryId: validAccIds.has(rec.accessoryId) ? rec.accessoryId : accs[idx % accs.length].id,
        shoeId: validShoeIds.has(rec.shoeId) ? rec.shoeId : shoes[idx % shoes.length].id,
      }));

      return res.json({
        stylistNote: parsed.stylistNote || '已依你的身形與行程配好 3 套推薦戰袍！',
        recommendations: normalized,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '造型師服務暫時無法連線';
      console.error('[FITSNAP Stylist API Error]', err);
      const status = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') ? 429 : 502;
      return res.status(status).json({
        error:
          status === 429
            ? '目前免費額度請求較頻繁，請稍候幾秒再試一次。'
            : 'AI 造型師暫時無法回應，請稍後再試或檢查 API 金鑰設定。',
      });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';
  const publicDir = path.resolve(__dirname, 'public');

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(publicDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`FITSNAP server running on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start FITSNAP server:', err);
  process.exit(1);
});
