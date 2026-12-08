"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useCart } from "@/lib/cart-context";

const CORE_PILLARS = [
  {
    id: "air-incense",
    title: "AIR LUXURY INCENSE",
    description: "Desi gulab petals, camphor, and morning dew for freshness and clarity — 100% charcoal-free.",
    image: "/kurma-images/elements-mobile/air.jpg",
  },
  {
    id: "earth-incense",
    title: "EARTH LUXURY INCENSE",
    description: "Grounding Mysore sandalwood, vetiver, and pure botanical resins — 100% charcoal-free.",
    image: "/kurma-images/elements-mobile/earth.jpg",
  },
  {
    id: "fire-incense",
    title: "FIRE LUXURY INCENSE",
    description: "Warm saffron, camphor, and sacred temple resins cured for a clean, steady burn.",
    image: "/kurma-images/elements-mobile/fire.jpg",
  },
  {
    id: "space-incense",
    title: "SPACE LUXURY INCENSE",
    description: "Rare wild oudh, frankincense, and myrrh crafted for deep meditation and tranquility.",
    image: "/kurma-images/elements-mobile/space.jpg",
  },
];

const STATEMENT_WORDS =
  "WE'RE COMMITTED TO EVERYTHING WE MAKE, CHOSEN WITH CARE, CHECKED BEFORE IT EVER REACHES YOU. THAT'S WHAT WE ACTUALLY STAND ON. NOT A CLAIM, JUST THE WORK BEHIND IT.".split(
    " "
  );

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

function ScrollRevealStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <div ref={containerRef} className="max-w-5xl mx-auto px-4 sm:px-8 py-20 sm:py-28 text-center">
      <p className="text-2xl sm:text-4xl lg:text-[42px] font-semibold uppercase leading-[1.35] tracking-tight text-[#111110]">
        {STATEMENT_WORDS.map((word, idx) => {
          const start = idx / STATEMENT_WORDS.length;
          const end = start + 1 / STATEMENT_WORDS.length;
          return (
            <ScrollWord
              key={`${word}-${idx}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </p>
    </div>
  );
}

export default function AboutPage() {
  const { cartCount, setIsCartOpen } = useCart();
  const [activePillar, setActivePillar] = useState<string>("air-incense");

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111110] selection:bg-[#EADBCC] font-sans">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1 w-full overflow-x-hidden">
        {/* ================================================================= */}
        {/* 1. OUR STORY                                                      */}
        {/* ================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16 sm:pb-20">
          <div className="pb-6 border-b border-black/10">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight uppercase text-[#092B20]">
              OUR STORY
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-3"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F6F3] border border-black/5">
                <Image
                  src="/kurma-images/about/story.jpg"
                  alt="Kurma Keepsake Chest"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7 bg-[#F7F6F3] p-6 sm:p-10 lg:p-12 space-y-6 border border-black/5"
            >
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-medium leading-snug text-[#111110]">
                <span className="font-bold text-[#092B20]">Kurma</span> started with a simple idea.
                The things we choose to keep in our homes should feel distinctive, sacred and worth
                keeping.
              </h2>

              <div className="space-y-4 text-sm sm:text-[15px] text-black/65 leading-relaxed">
                <p>
                  We started by asking a simple question. Why does so much of modern gifting rely
                  on synthetic fragrances, loud packaging and disposable trends? We wanted to take
                  a quieter, more intentional path.
                </p>
                <p>
                  We began with handcrafted 100% charcoal-free incense and solid Moradabad
                  brassware because scent and ritual are among the most personal things you bring
                  into your space.
                </p>
                <p>
                  But Kurma was never meant to stop there. Over time, we continue to introduce
                  heirloom keepsake trunks and sacred pieces that belong to the same world — guided
                  by the same standard.
                </p>
              </div>

              <div className="pt-6 border-t border-black/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 mb-1">
                    ALWAYS
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#111110]">
                    THOUGHTFULLY MADE
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 mb-1">
                    STARTING WITH
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#111110]">
                    SACRED INCENSE
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45 mb-1">
                    BUILDING TOWARD
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#111110]">
                    A LIFESTYLE BRAND
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. BEHIND KURMA                                                   */}
        {/* ================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 border-t border-black/10">
          <div className="pb-6 border-b border-black/10">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight uppercase text-[#092B20]">
              BEHIND KURMA
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1C1B18]">
                <Image
                  src="/kurma-images/brass-square-holder/dark.jpg"
                  alt="Kurma Atelier & Studio"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7 bg-[#F7F6F3] p-6 sm:p-10 lg:p-12 space-y-6 border border-black/5"
            >
              <blockquote className="text-xl sm:text-2xl lg:text-[26px] font-medium uppercase leading-snug tracking-tight text-[#111110]">
                &ldquo;KURMA BEGAN WITH A SIMPLE BELIEF. THE THINGS WE CHOOSE TO LIVE WITH SHOULD
                FEEL CONSIDERED, USEFUL AND WORTH KEEPING.&rdquo;
              </blockquote>

              <div className="space-y-4 text-sm sm:text-[15px] text-black/65 leading-relaxed">
                <p>
                  We didn&apos;t set out to build another trend-driven gifting brand. We set out to
                  build something we would be proud to put our name behind.
                </p>
                <p>
                  We&apos;re starting with pure botanical incense and heirloom brassware, built the
                  way we intend to build everything that follows.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. TICKER STRIP (AUTO HORIZONTAL MARQUEE)                         */}
        {/* ================================================================= */}
        <div className="w-full border-y border-black/10 bg-[#F7F6F3] py-3.5 overflow-hidden">
          <motion.div
            className="flex w-max items-center gap-8 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 22 }}
          >
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-8 shrink-0">
                <span>100% CHARCOAL-FREE INCENSE</span>
                <span className="text-black/25">•</span>
                <span>LIMITED BATCH DROPS</span>
                <span className="text-black/25">•</span>
                <span>THE KURMA GUARANTEE</span>
                <span className="text-black/25">•</span>
                <span>QUIET DISTINCTION</span>
                <span className="text-black/25">•</span>
                <span>MORADABAD SOLID BRASSWARE</span>
                <span className="text-black/25">•</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ================================================================= */}
        {/* 4. BOLD STATEMENT SECTION (SCROLL-LINKED WORD REVEAL)             */}
        {/* ================================================================= */}
        <section>
          <ScrollRevealStatement />
        </section>

        {/* ================================================================= */}
        {/* 5. OUR APPROACH                                                   */}
        {/* ================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 border-t border-black/10">
          <div className="pb-6 border-b border-black/10">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight uppercase text-[#092B20]">
              OUR APPROACH
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              {[
                { src: "/kurma-images/about/craft.jpg", alt: "Air Luxury Incense" },
                { src: "/kurma-images/Kurma Water/White background/DSC09481.JPG", alt: "Water Luxury Incense" },
                { src: "/kurma-images/about/philosophy.jpg", alt: "Brass Turtle Burner" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-square w-full overflow-hidden bg-[#F7F6F3] border border-black/5"
                >
                  <Image src={img.src} alt={img.alt} fill className="object-cover" />
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111110] leading-snug">
                WE REFUSE TO FLOOD THE MARKET WITH DISPOSABLE RELEASES.
              </h3>
              <p className="text-sm sm:text-[15px] text-black/65 leading-relaxed">
                Every release starts with a distinct sacred concept and is honed over months of
                testing. We evaluate botanical purity, burn consistency, brass weight, and tactile
                finish.
              </p>
              <div className="pt-4 border-t border-black/10">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#111110]">
                  THE CATEGORY MAY EVOLVE. THE APPROACH WILL STAY UNYIELDING.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. THE CORE PILLARS (DARK GREEN SECTION)                          */}
        {/* ================================================================= */}
        <section className="w-full bg-[#123D2D] text-white py-16 sm:py-24 px-4 sm:px-8 lg:px-12 mt-8">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center space-y-4">
              <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-tight">
                EVERY PIECE, BUILT TO{" "}
                <span className="text-[#C5A45B] underline decoration-[#C5A45B]/60 underline-offset-8">
                  THE SAME STANDARD.
                </span>
              </h2>
            </div>

            {/* Interactive Expanding Pillars */}
            <div className="flex flex-col lg:flex-row gap-3 h-auto lg:h-[420px]">
              {CORE_PILLARS.map((pillar) => {
                const isActive = activePillar === pillar.id;
                return (
                  <div
                    key={pillar.id}
                    onMouseEnter={() => setActivePillar(pillar.id)}
                    onTouchStart={() => setActivePillar(pillar.id)}
                    className={`relative overflow-hidden rounded-xl cursor-pointer transition-all duration-500 ease-out bg-transparent ${
                      isActive
                        ? "lg:flex-[2] aspect-[3/4] lg:aspect-auto min-h-[340px]"
                        : "lg:flex-[1] min-h-[90px] lg:min-h-full"
                    }`}
                  >
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      className={`object-cover lg:object-contain transition-all duration-700 ${
                        isActive ? "opacity-100" : "opacity-65"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                    {isActive ? (
                      <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
                        <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/80 mt-1.5 max-w-md">
                          {pillar.description}
                        </p>
                      </div>
                    ) : (
                      <div className="relative z-10 h-full flex items-end lg:items-center justify-start lg:justify-center p-4">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-white/90 lg:-rotate-90 whitespace-nowrap">
                          {pillar.title}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-8 border-t border-white/10 text-center">
              <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-white/80 max-w-2xl mx-auto leading-relaxed">
                KURMA TRANSFORMS DAILY RITUALS INTO AN ARCHITECTURAL STATEMENT OF QUIET CONFIDENCE.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
