import React from 'react';

export const DreamyBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Soft pastel aurora bokeh orbs */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#FFD6EA]/45 blur-3xl animate-dreamy-float-slow" />
      <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full bg-[#D8ECFF]/55 blur-3xl animate-dreamy-float" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-80 rounded-full bg-[#EAE8FF]/55 blur-3xl animate-dreamy-float-slow" />
      <div className="absolute bottom-12 right-12 w-64 h-64 rounded-full bg-[#FFF0B3]/45 blur-3xl animate-dreamy-float" />

      {/* Cute floating pastel clouds */}
      <svg
        viewBox="0 0 120 68"
        fill="none"
        className="hidden sm:block absolute top-20 left-[5%] w-24 text-white/80 animate-dreamy-float-slow drop-shadow-xs"
      >
        <path
          d="M28 56H92C104 56 112 48 112 38C112 29 105 22 96 20.5C92.5 10.5 82.8 4 71.5 4C58.2 4 47.4 13.5 45.2 26C35 27.5 27 35.8 27 45.8C27 51.5 27.5 56 28 56Z"
          fill="currentColor"
          stroke="#F3D5E8"
          strokeWidth="2.5"
        />
        <circle cx="62" cy="36" r="2.2" fill="#C23878" opacity="0.45" />
        <circle cx="76" cy="36" r="2.2" fill="#C23878" opacity="0.45" />
        <path
          d="M66.5 40.5C68 42.5 70 42.5 71.5 40.5"
          stroke="#C23878"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>

      <svg
        viewBox="0 0 100 58"
        fill="none"
        className="hidden md:block absolute top-36 right-[6%] w-20 text-white/75 animate-dreamy-float drop-shadow-xs"
      >
        <path
          d="M22 48H78C87.5 48 94 41.5 94 33C94 25.5 88.5 19.5 81 18.3C78 9.8 69.8 4 60 4C49 4 40 12 38.2 22.5C29.5 23.8 23 30.8 23 39.2C23 44 22.4 48 22 48Z"
          fill="currentColor"
          stroke="#D8ECFF"
          strokeWidth="2.5"
        />
      </svg>

      {/* Cute twinkling 4-point pastel stars & crescent moon */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="absolute top-24 right-[14%] w-7 h-7 animate-dreamy-twinkle"
      >
        <path
          d="M18 3L21.5 14.5L33 18L21.5 21.5L18 33L14.5 21.5L3 18L14.5 14.5L18 3Z"
          fill="#FFF0B3"
          stroke="#DFC66B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="hidden sm:block absolute bottom-28 left-[7%] w-8 h-8 animate-dreamy-float"
      >
        <path
          d="M22 6C15.5 6.8 10.5 12.2 10.5 18.8C10.5 25.8 16.2 31.5 23.2 31.5C26.7 31.5 29.8 30.1 32.1 27.8C27.2 28.4 22.4 25.2 21.1 20.3C19.8 15.6 21.4 10.4 22 6Z"
          fill="#FFF0B3"
          stroke="#DFC66B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="absolute top-[52%] left-[3%] w-5 h-5 animate-dreamy-twinkle"
      >
        <path
          d="M14 2L16.5 11.5L26 14L16.5 16.5L14 26L11.5 16.5L2 14L11.5 11.5L14 2Z"
          fill="#FFD6EA"
          stroke="#E8A2C6"
          strokeWidth="1.3"
        />
      </svg>

      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="hidden lg:block absolute bottom-24 right-[8%] w-6 h-6 animate-dreamy-twinkle"
      >
        <path
          d="M14 2L16.5 11.5L26 14L16.5 16.5L14 26L11.5 16.5L2 14L11.5 11.5L14 2Z"
          fill="#D8ECFF"
          stroke="#9FC7F2"
          strokeWidth="1.3"
        />
      </svg>
    </div>
  );
};
