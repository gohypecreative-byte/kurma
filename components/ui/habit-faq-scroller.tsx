"use client";

import React from "react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqRow {
  id: string;
  speed?: string;
  direction?: "left" | "right";
  faqItems: FaqItem[];
}

export interface FaqSectionData {
  mainTitle: string;
  mainSubtitle: string;
  rows: FaqRow[];
}

export const FaqCard = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  return (
    <div className="flex flex-col items-start gap-3 p-6 bg-white rounded-2xl border border-stone-200/90 shadow-xs w-80 sm:w-96 flex-shrink-0 hover:border-[#c0881b]/60 transition-colors">
      <h3 className="text-base sm:text-lg font-bold text-[#1C1B18] leading-snug">
        {question}
      </h3>
      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
        {answer}
      </p>
    </div>
  );
};

export const HorizontalScroller = ({
  children,
  speed = "40s",
  direction = "left",
}: {
  children: React.ReactNode;
  speed?: string;
  direction?: "left" | "right";
}) => {
  const animationClass =
    direction === "right"
      ? "animate-scroll-horizontal-reverse"
      : "animate-scroll-horizontal";

  const style = { "--scroll-duration": speed } as React.CSSProperties;

  return (
    <div className="w-full overflow-hidden group relative">
      <div
        className={`flex w-max ${animationClass} group-hover:[animation-play-state:paused]`}
        style={style}
      >
        <div className="flex items-stretch justify-center flex-shrink-0 gap-6 pr-6">
          {children}
        </div>
        <div
          className="flex items-stretch justify-center flex-shrink-0 gap-6 pr-6"
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

const FaqSection = ({ data }: { data: FaqSectionData }) => {
  return (
    <div className="relative flex flex-col items-center gap-10 py-14 sm:py-20 w-full bg-white border-t border-[#EAE3D5] overflow-hidden">
      <div className="flex flex-col items-center gap-3 text-center z-10 max-w-5xl px-4">
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#1C1B18] leading-tight uppercase tracking-tight sm:whitespace-nowrap"
          style={{
            opacity: 0,
            animation: "fadeInUp 0.7s ease-out 0.15s forwards",
          }}
        >
          {data.mainTitle}
        </h2>
      </div>

      <div className="flex flex-col gap-6 z-10 w-full">
        {data.rows.map((row) => (
          <HorizontalScroller
            key={row.id}
            speed={row.speed}
            direction={row.direction}
          >
            {row.faqItems.map((item) => (
              <FaqCard
                key={item.id}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </HorizontalScroller>
        ))}
      </div>
    </div>
  );
};

export default FaqSection;
