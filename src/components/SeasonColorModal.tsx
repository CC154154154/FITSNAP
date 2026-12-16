import React, { useEffect, useMemo, useState } from 'react';
import { SEASON_COLOR_PROFILES } from '../data/fitsnapData';
import { SeasonColorType } from '../types';
import { CuteMagicWandIcon, CuteSparkleStarIcon } from './CuteIcons';

interface SeasonColorModalProps {
  isOpen: boolean;
  currentSeason: SeasonColorType | null;
  onSaveSeason: (season: SeasonColorType | null) => void;
  onClose: () => void;
}

interface QuizQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    hint: string;
    weights: Partial<Record<SeasonColorType, number>>;
  }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'vein',
    question: '1. 自然光下看手腕內側血管，偏向哪種色調？',
    options: [
      { label: '偏青綠色・暖調', hint: '帶一點陽光溫潤感', weights: { spring: 2, autumn: 2 } },
      { label: '偏藍紫色・冷調', hint: '帶清透冷白感', weights: { summer: 2, winter: 2 } },
      { label: '藍綠交織・中性', hint: '柔和不太挑色', weights: { spring: 1, summer: 1 } },
    ],
  },
  {
    id: 'jewelry',
    question: '2. 配戴哪種金屬飾品時，臉部氣色最亮？',
    options: [
      { label: '亮金色・香檳金', hint: '眼神瞬間溫柔提亮', weights: { spring: 3 } },
      { label: '霧銀・玫瑰銀', hint: '清透顯白不顯黃', weights: { summer: 3 } },
      { label: '復古金・古銅金', hint: '質感沉穩很有氛圍', weights: { autumn: 3 } },
      { label: '冰亮銀・純白金', hint: '五官立體俐落感', weights: { winter: 3 } },
    ],
  },
  {
    id: 'white',
    question: '3. 穿上哪種「白色上衣」最襯膚色？',
    options: [
      { label: '奶油米白', hint: '柔和暖白最自然', weights: { spring: 2, autumn: 2 } },
      { label: '霧面乳白', hint: '帶一點柔紗濾鏡感', weights: { summer: 3 } },
      { label: '純粹雪白', hint: '越純淨越有精神', weights: { winter: 3 } },
    ],
  },
  {
    id: 'contrast',
    question: '4. 原生髮色與瞳孔的整體對比感？',
    options: [
      { label: '明亮暖棕・輕盈', hint: '柔和帶光澤感', weights: { spring: 3 } },
      { label: '柔灰深棕・清淡', hint: '霧感低對比', weights: { summer: 3 } },
      { label: '深暖可可・濃郁', hint: '醇厚溫潤質地', weights: { autumn: 3 } },
      { label: '烏黑深瞳・鮮明', hint: '清晰高對比輪廓', weights: { winter: 3 } },
    ],
  },
];

const SEASON_ORDER: SeasonColorType[] = ['spring', 'summer', 'autumn', 'winter'];

export const SeasonColorModal: React.FC<SeasonColorModalProps> = ({
  isOpen,
  currentSeason,
  onSaveSeason,
  onClose,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [manualChoice, setManualChoice] = useState<SeasonColorType | null>(currentSeason);

  useEffect(() => {
    if (isOpen) {
      setManualChoice(currentSeason);
    }
  }, [isOpen, currentSeason]);

  const quizResult = useMemo<SeasonColorType | null>(() => {
    if (Object.keys(answers).length < QUIZ_QUESTIONS.length) return null;
    const scores: Record<SeasonColorType, number> = {
      spring: 0,
      summer: 0,
      autumn: 0,
      winter: 0,
    };
    QUIZ_QUESTIONS.forEach((q) => {
      const idx = answers[q.id];
      const opt = q.options[idx];
      if (!opt) return;
      (Object.keys(opt.weights) as SeasonColorType[]).forEach((season) => {
        scores[season] += opt.weights[season] || 0;
      });
    });
    return SEASON_ORDER.reduce((best, cur) => (scores[cur] > scores[best] ? cur : best), 'spring');
  }, [answers]);

  if (!isOpen) return null;

  const activeSeason = manualChoice || quizResult;
  const activeProfile = activeSeason ? SEASON_COLOR_PROFILES[activeSeason] : null;
  const answeredCount = Object.keys(answers).length;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setManualChoice(null);
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="season-quiz-title"
      className="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] dreamy-card border border-light-outline-variant p-5 flex flex-col gap-4 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <CuteMagicWandIcon className="w-6 h-6 shrink-0" />
            <div className="min-w-0">
              <h2
                id="season-quiz-title"
                className="font-headline text-[18px] font-bold text-light-on-surface truncate"
              >
                四季星光色彩診斷
              </h2>
              <p className="font-body text-[11px] text-light-on-surface-variant">
                1 分鐘找到最襯你的春 / 夏 / 秋 / 冬命定色盤
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉四季色彩診斷"
            className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center pop-btn-blue cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Result Banner (shows once diagnosed or selected) */}
        {activeProfile && (
          <div className="rounded-[22px] bg-gradient-to-br from-light-primary-container/75 via-white to-light-secondary-container/60 border border-light-primary/35 p-3.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <CuteSparkleStarIcon className="w-4 h-4 shrink-0" />
                <span className="font-headline text-[15px] font-bold text-light-on-surface">
                  你的命定季型：{activeProfile.name}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-white/90 border border-light-outline-variant font-mono text-[10px] font-semibold text-light-primary">
                {activeProfile.tone}
              </span>
            </div>
            <p className="font-body text-[12px] text-light-on-surface leading-relaxed">
              {activeProfile.summary}
            </p>
            <div className="flex items-center gap-2 pt-0.5">
              {activeProfile.swatches.map((hex) => (
                <div key={hex} className="flex items-center gap-1">
                  <span
                    className="w-6 h-6 rounded-full border-2 border-white shadow-xs"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                </div>
              ))}
              <span className="font-mono text-[10px] text-light-on-surface-variant ml-auto">
                推薦提亮色票
              </span>
            </div>
          </div>
        )}

        {/* Quick Direct Picker */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              已知自己的季型？點一下快速設定
            </span>
            {activeSeason && (
              <button
                type="button"
                onClick={() => {
                  setManualChoice(null);
                  setAnswers({});
                  onSaveSeason(null);
                }}
                className="font-label text-[11px] text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                清除紀錄
              </button>
            )}
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {SEASON_ORDER.map((seasonId) => {
              const prof = SEASON_COLOR_PROFILES[seasonId];
              const isSelected = activeSeason === seasonId;
              return (
                <button
                  key={seasonId}
                  type="button"
                  onClick={() => setManualChoice(seasonId)}
                  className={`py-2 px-1.5 rounded-[16px] border flex flex-col items-center gap-1 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary pop-btn-yellow'
                      : 'bg-white/90 text-light-on-surface border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <span className="inline-flex items-center -space-x-1">
                    {prof.swatches.slice(0, 3).map((hex) => (
                      <span
                        key={hex}
                        className="w-3 h-3 rounded-full border border-white"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span className="font-label text-[11px] font-semibold whitespace-nowrap">
                    {prof.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Question Interactive Quiz */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              或完成 4 題趣味小測驗
            </span>
            <span className="font-mono text-[11px] text-light-primary tabular-nums">
              {answeredCount} / {QUIZ_QUESTIONS.length} 題
            </span>
          </div>

          {QUIZ_QUESTIONS.map((q) => (
            <div
              key={q.id}
              className="rounded-[18px] bg-light-surface-container-low/75 border border-light-outline-variant p-3 flex flex-col gap-2"
            >
              <p className="font-label text-[12px] font-bold text-light-on-surface">
                {q.question}
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {q.options.map((opt, idx) => {
                  const chosen = answers[q.id] === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelectOption(q.id, idx)}
                      className={`px-3 py-2 rounded-[14px] border text-left flex items-center justify-between gap-2 cursor-pointer transition-all ${
                        chosen
                          ? 'bg-light-primary-container/80 border-light-primary text-light-on-primary-container'
                          : 'bg-white/95 border-light-outline-variant text-light-on-surface hover:border-light-primary/50'
                      }`}
                    >
                      <span className="font-label text-[12px] font-semibold">
                        {opt.label}
                      </span>
                      <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          disabled={!activeSeason}
          onClick={() => {
            if (!activeSeason) return;
            onSaveSeason(activeSeason);
            onClose();
          }}
          className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold pop-btn-primary disabled:opacity-50 cursor-pointer"
        >
          {activeProfile ? `套用「${activeProfile.shortName}」星光季型` : '請先挑選或完成測驗'}
        </button>
      </div>
    </div>
  );
};
