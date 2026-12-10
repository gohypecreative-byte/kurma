"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const SHOWCASE_PRODUCTS = [
  {
    src: "/kurma-images/Kurma Earth/White background/DSC09471.JPG",
    alt: "Earth Luxury Incense",
    initial: { opacity: 0, y: 80, scale: 0.94 },
    delay: 0.08,
  },
  {
    src: "/images/scroll-water.jpg",
    alt: "Water Luxury Incense",
    initial: { opacity: 0, x: -70, y: 20, scale: 0.94 },
    delay: 0.16,
  },
  {
    src: "/kurma-images/Kurma Fire/White background/DSC09490.JPG",
    alt: "Fire Luxury Incense",
    initial: { opacity: 0, y: -80, scale: 0.94 },
    delay: 0.24,
  },
  {
    src: "/images/scroll-air.jpg",
    alt: "Air Luxury Incense",
    initial: { opacity: 0, x: 70, y: 20, scale: 0.94 },
    delay: 0.32,
  },
  {
    src: "/kurma-images/Kurma Space/White background/DSC09499.JPG",
    alt: "Space Luxury Incense",
    initial: { opacity: 0, y: 90, scale: 0.94 },
    delay: 0.4,
  },
];

export function ScrollShowcase() {
  return (
    <section
      className="relative z-10 w-full bg-[#F5EDE4] bg-cover bg-center bg-no-repeat border-y border-[#E5D9CA] py-12 sm:py-16 md:py-20 px-4 sm:px-8 lg:px-10 overflow-hidden"
      style={{ backgroundImage: "url('/images/scroll-showcase-bg.jpg')" }}
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Top Centered Title */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-[#1C1B18]">
            Pure Sacred Incense Crafted Smarter
          </h2>
        </motion.div>

        {/* Full-Width 5-Element Products Grid with Scroll-Triggered Entry */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-end">
          {SHOWCASE_PRODUCTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={item.initial}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: 0.75,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden shadow-lg bg-[#E3E5EA] border border-white/70"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-white text-stone-700 border border-stone-200 text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#123D2D] hover:text-white hover:border-[#123D2D] active:bg-[#123D2D] active:text-white transition-all shadow-sm"
          >
            Explore Collection
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
