"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

interface HeroProps {
  onExploreGifts?: () => void;
  onExploreBestsellers?: () => void;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onExploreGifts, onExploreBestsellers }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // Subtle depth dimming as the overlapping content stack glides over the hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const dimOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [0, 0.08, 0.22]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative z-0 w-full h-[380px] min-h-[360px] sm:h-[calc(100vh-80px)] sm:min-h-[620px] bg-[#EDE1D1] border-b border-[#28513B]/40 overflow-hidden flex items-end sm:items-center text-[#092B20]"
    >
      <div className="w-full h-full flex items-end sm:items-center relative">
        {/* Full-Bleed Editorial Background Banner */}
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
          {/* Desktop/Tablet Editorial Background Banner */}
          <Image
            src="/Banner%20image/Gemini_Generated_Image_l4daidl4daidl4da-clean.png"
            unoptimized
            alt="Kurma 5 Elements Sacred Incense Suite & Brass Turtle Burner"
            fill
            priority
            className="hidden sm:block object-cover object-right md:object-[center_35%]"
            sizes="100vw"
          />

          {/* Mobile-Only Portrait Editorial Background Banner (Clean Zero-Static-Smoke Image) */}
          <Image
            src="/Banner%20image/mobile/Gemini_Generated_Image_6dyv3b6dyv3b6dyv-clean.png"
            unoptimized
            alt="Kurma 5 Elements Sacred Incense Suite & Brass Turtle Burner"
            fill
            priority
            className="block sm:hidden object-cover object-bottom"
            sizes="100vw"
          />
        </div>

        {/* Content Container (Headline, Subtitle, and Action CTAs) */}
        <div className="relative w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 z-10 pt-4 sm:pt-16 lg:pt-20 pb-5 sm:pb-16 lg:pb-20">
          <div className="max-w-xl lg:max-w-[560px] xl:max-w-[640px] space-y-3.5 min-[380px]:space-y-4 sm:space-y-6">
            {/* Framer Motion Animated Headline */}
            {shouldReduceMotion ? (
              <h1 className="text-xl min-[360px]:text-2xl min-[410px]:text-[26px] sm:text-4xl md:text-[44px] lg:text-[46px] xl:text-[54px] 2xl:text-[58px] font-serif font-medium text-[#FFFDF8] sm:text-[#092B20] drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)] sm:drop-shadow-none leading-[1.2] tracking-normal">
                <span className="block text-[#FFFDF8] sm:text-[#092B20]">Elements in Harmony</span>
                <span className="block font-medium text-[#FFFDF8] sm:text-[#092B20] sm:whitespace-nowrap mt-0.5 sm:mt-0">
                  Higher Consciousness
                </span>
              </h1>
            ) : (
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
                  },
                }}
                className="text-lg min-[360px]:text-xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px] font-serif font-medium text-[#FFFDF8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] leading-[1.2] tracking-normal max-w-[340px] sm:max-w-[420px] lg:max-w-[460px]"
              >
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 28 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.85, ease: LUXURY_EASE },
                    },
                  }}
                  className="block text-[#FFFDF8]"
                >
                  Elements in Harmony
                </motion.span>
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 28 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.9, ease: LUXURY_EASE },
                    },
                  }}
                  className="block font-medium text-[#FFFDF8] mt-0.5 sm:mt-0"
                >
                  Higher Consciousness
                </motion.span>
              </motion.h1>
            )}


            {/* Action Button - Shop */}
            {shouldReduceMotion ? (
              <div className="pt-1 sm:pt-1">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-4 py-1.5 sm:px-10 sm:py-3.5 bg-transparent hover:bg-[#092B20] active:bg-[#092B20] text-white hover:text-white active:text-white border border-white/60 hover:border-[#092B20] text-[9.5px] sm:text-sm font-semibold tracking-widest uppercase rounded-full shadow-md hover:shadow-xl transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  Shop
                </Link>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.48, ease: LUXURY_EASE }}
                className="pt-1 sm:pt-1"
              >
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-4 py-1.5 sm:px-10 sm:py-3.5 bg-transparent hover:bg-[#092B20] active:bg-[#092B20] text-white hover:text-white active:text-white border border-white/60 hover:border-[#092B20] text-[9.5px] sm:text-sm font-semibold tracking-widest uppercase rounded-full shadow-md hover:shadow-xl transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  Shop
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle depth dimming overlay as next section slides over it */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ opacity: dimOpacity }}
          className="absolute inset-0 bg-black pointer-events-none z-20 will-change-[opacity]"
        />
      )}
    </section>
  );
}
