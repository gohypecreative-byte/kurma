"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

export interface TimelineItem {
  title: string;
  subtitle?: string;
  description: string;
  quote?: string;
  profile?: string;
  inspiration?: string;
  experience?: string;
  date: string;
  image: string;
}

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.75"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative divide-y divide-[#EAE3D5]">
      {/* Center vertical progress line */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#EAE3D5] pointer-events-none">
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="w-full h-full bg-[#C5A45B]"
        />
      </div>

      {items.map((item, idx) => {
        const isEven = idx % 2 === 0;
        return (
          <div
            key={item.title}
            className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 p-6 sm:p-10 lg:p-14 items-center overflow-hidden"
          >
            {/* Content Column (Left on even, Right on odd) */}
            <motion.div
              initial={{ opacity: 0, x: isEven ? -48 : 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={`md:col-span-5 space-y-3 ${
                isEven ? "md:order-1 md:pr-6" : "md:order-3 md:pl-6"
              }`}
            >
              <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#8B5F10]">
                {item.date}
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal text-[#092B20]">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#8B5F10] font-semibold">
                  {item.subtitle}
                </p>
              )}
              <p className="text-sm sm:text-base text-[#3D3935] leading-relaxed">
                {item.description}
              </p>

              {item.quote && (
                <p className="italic text-sm sm:text-base text-[#092B20] pt-1">
                  &ldquo;{item.quote}&rdquo;
                </p>
              )}

              {(item.profile || item.inspiration || item.experience) && (
                <div className="pt-2 space-y-2 border-t border-[#EAE3D5] text-xs sm:text-sm text-[#3D3935]">
                  {item.profile && (
                    <p>
                      <span className="font-bold uppercase tracking-wider text-[#092B20]">
                        Fragrance Profile:{" "}
                      </span>
                      {item.profile}
                    </p>
                  )}
                  {item.inspiration && (
                    <p>
                      <span className="font-bold uppercase tracking-wider text-[#092B20]">
                        Inspiration:{" "}
                      </span>
                      {item.inspiration}
                    </p>
                  )}
                  {item.experience && (
                    <p>
                      <span className="font-bold uppercase tracking-wider text-[#092B20]">
                        Experience:{" "}
                      </span>
                      {item.experience}
                    </p>
                  )}
                </div>
              )}
            </motion.div>

            {/* Center Column: Dot on the center line */}
            <div className="hidden md:flex md:col-span-2 md:order-2 justify-center items-center relative z-10">
              <span className="w-3.5 h-3.5 rounded-full bg-[#C5A45B] ring-4 ring-white" />
            </div>

            {/* Product Image Column (Right on even, Left on odd) */}
            <motion.div
              initial={{ opacity: 0, x: isEven ? 48 : -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={`md:col-span-5 ${
                isEven ? "md:order-3 md:pl-6" : "md:order-1 md:pr-6"
              }`}
            >
              <div className="relative aspect-[3/4] w-full max-w-[400px] mx-auto overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 90vw, 400px"
                />
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
