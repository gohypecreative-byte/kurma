"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function TypewriterQuote({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = window.setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(interval);
      }
    }, 18);
    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <p className="text-xs text-stone-700 leading-relaxed min-h-[54px]">
      {displayed}
      {displayed.length < text.length && (
        <span className="inline-block w-[2px] h-3.5 bg-[#092B20] ml-0.5 align-middle animate-pulse" />
      )}
    </p>
  );
}

interface ReviewsSectionProps {
  onExploreProducts?: () => void;
}

interface Review {
  id: string;
  name: string;
  location: string;
  reviewsCount: string;
  avatar: string;
  rating: number;
  productName: string;
  categoryTag: string;
  quote: string;
}

const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Simran Kapoor",
    location: "Mumbai, MH",
    reviewsCount: "Corporate Patron",
    avatar: "/images/community/simran.jpg",
    rating: 5,
    productName: "5 Elements Luxury Suite",
    categoryTag: "SACRED FRAGRANCE SUITE",
    quote:
      "The 5 Elements Suite transformed our evening rituals completely. 100% charcoal-free with pure natural aromas that linger gently without any harsh smoke or eye irritation.",
  },
  {
    id: "rev-2",
    name: "Rohan Varma",
    location: "Bengaluru, KA",
    reviewsCount: "Verified Connoisseur",
    avatar: "/images/community/rohan.jpg",
    rating: 5,
    productName: "Solid Brass Turtle Incense Holder",
    categoryTag: "HEIRLOOM BRASSWARE",
    quote:
      "The weight and craftsmanship of the solid cast brass turtle is extraordinary. It feels like a timeless temple heirloom sitting in my meditation room.",
  },
  {
    id: "rev-3",
    name: "Ananya Deshmukh",
    location: "Delhi, NCR",
    reviewsCount: "Design & Wellness",
    avatar: "/images/community/ananya.jpg",
    rating: 5,
    productName: "Earth & Water Incense",
    categoryTag: "BOTANICAL RESINS",
    quote:
      "Earth and Water are my daily sanctuary staples. Pure sandalwood, vetiver, and lotus notes with zero synthetic after-smell.",
  },
  {
    id: "rev-4",
    name: "Siddharth Rao",
    location: "Jaipur, RJ",
    reviewsCount: "Luxury Gifting",
    avatar: "/images/community/siddharth.jpg",
    rating: 5,
    productName: "Elements in Harmony Marble Box",
    categoryTag: "HERITAGE KEEPSAKE",
    quote:
      "Gifted the green marble keepsake suite for a family wedding. Everyone was blown away by the presentation and the 55-minute slow burn.",
  },
  {
    id: "rev-5",
    name: "Tanvi Nair",
    location: "Mysuru, KA",
    reviewsCount: "Yoga & Meditation",
    avatar: "/images/community/tanvi.jpg",
    rating: 5,
    productName: "Space Luxury Incense",
    categoryTag: "TEMPLE FLORA",
    quote:
      "Hand-rolled in Mysore with genuine temple flora. You can immediately tell the difference from commercial charcoal sticks.",
  },
  {
    id: "rev-6",
    name: "Nikhil Joshi",
    location: "Pune, MH",
    reviewsCount: "Verified Buyer",
    avatar: "/images/community/nikhil.jpg",
    rating: 5,
    productName: "Air & Fire Incense",
    categoryTag: "SACRED RITUALS",
    quote:
      "Pure botanical fragrance without any charcoal smoke. My morning meditation space feels completely transformed.",
  },
];

const FLOATING_AVATARS = [
  { reviewIndex: 0, left: "12%", top: "28%", delay: 0 },
  { reviewIndex: 1, left: "27%", top: "62%", delay: 0.6 },
  { reviewIndex: 2, left: "48%", top: "32%", delay: 1.1 },
  { reviewIndex: 3, left: "67%", top: "60%", delay: 0.4 },
  { reviewIndex: 4, left: "80%", top: "26%", delay: 0.9 },
  { reviewIndex: 5, left: "90%", top: "62%", delay: 1.4 },
];

export function ReviewsSection({}: ReviewsSectionProps) {
  const [hoveredAvatar, setHoveredAvatar] = useState<number | null>(null);
  const marqueeItems = [...REVIEWS, ...REVIEWS];

  return (
    <section
      id="reviews"
      className="relative bg-[#FAF7F2] pt-24 sm:pt-32 pb-14 sm:pb-20 overflow-hidden border-t border-[#EAE3D5]"
    >
      {/* Heading */}
      <div className="mx-auto max-w-6xl px-4 text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-tight uppercase text-[#1C1B18]">
          WHAT OUR CUSTOMERS SAY ABOUT{" "}
          <span className="text-[#092B20]">KURMA</span>
        </h2>
      </div>

      {/* Animated Wave Lines + Floating Avatars */}
      <div className="relative w-full h-40 sm:h-48 mb-6 sm:mb-10">
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const y = 24 + idx * 20;
            return (
              <path
                key={idx}
                d={`M0 ${y} Q 360 ${y - 14} 720 ${y} T 1440 ${y}`}
                fill="none"
                stroke="#D9D2C5"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
            );
          })}
        </svg>

        {FLOATING_AVATARS.map((item, idx) => {
          const rev = REVIEWS[item.reviewIndex];
          const isHovered = hoveredAvatar === idx;
          return (
            <motion.div
              key={idx}
              style={{ left: item.left, top: item.top }}
              animate={{ y: [-5, 5, -5] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
              onMouseEnter={() => setHoveredAvatar(idx)}
              onMouseLeave={() => setHoveredAvatar(null)}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
            >
              <div
                className={`relative w-11 h-11 sm:w-13 sm:h-13 rounded-full overflow-hidden border-2 shadow-md bg-stone-200 transition-transform duration-200 ${
                  isHovered ? "border-[#c0881b] scale-110" : "border-white"
                }`}
              >
                <Image
                  src={rev.avatar}
                  alt={rev.name}
                  fill
                  className="object-cover"
                  sizes="52px"
                />
              </div>

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 sm:w-80 rounded-2xl bg-white border border-stone-200/90 shadow-xl p-4 z-50 pointer-events-none"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="w-3.5 h-3.5 fill-[#c0881b] text-[#c0881b]"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-stone-500 shrink-0">
                        {rev.location}
                      </span>
                    </div>
                    <div className="mb-3">
                      <TypewriterQuote text={rev.quote} />
                    </div>
                    <div className="pt-2 border-t border-stone-100">
                      <p className="text-xs font-bold text-[#1C1B18] truncate">
                        {rev.name}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate">
                        {rev.reviewsCount}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Continuous Smooth Infinite Marquee */}
      <div className="relative w-full overflow-hidden group">
        <div className="flex w-max gap-5 sm:gap-6 animate-[kurmaMarquee_36s_linear_infinite] group-hover:[animation-play-state:paused] px-4">
          {marqueeItems.map((rev, idx) => (
            <div
              key={`${rev.id}-${idx}`}
              className="w-[300px] sm:w-[360px] shrink-0 rounded-2xl bg-white border border-stone-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Stars & Location */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#c0881b]">
                    {Array.from({ length: rev.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-4 h-4 fill-[#c0881b] text-[#c0881b]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-stone-500">
                    {rev.location}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed mb-6">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              {/* Bottom Row: Avatar & Name */}
              <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-stone-200 shrink-0">
                  <Image
                    src={rev.avatar}
                    alt={rev.name}
                    fill
                    className="object-cover"
                    sizes="36px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#1C1B18] truncate">
                    {rev.name}
                  </p>
                  <p className="text-[11px] text-stone-500 truncate">
                    {rev.reviewsCount}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes kurmaMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
