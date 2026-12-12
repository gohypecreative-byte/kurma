"use client";

import type { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { Barlow_Condensed } from "next/font/google";
import { ArrowRight, Copy, Info, Plus, Share2 } from "lucide-react";
import styles from "./hero.module.css";

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-hero-display",
  display: "swap",
});

interface HeroProps {
  onExploreGifts?: () => void;
  onExploreBestsellers?: () => void;
}

export const Hero: FC<HeroProps> = () => {
  return (
    <section id="home" className={`${styles.hero} ${displayFont.variable}`} aria-labelledby="hero-heading">
      <div className={styles.composition}>
        <div className={styles.frame}>
          <Image src="/images/hero/kurma-walnut-campaign.webp"
            alt="Kurma marble incense gift box styled on a walnut console with five elemental fragrances and brass accessories"
            fill preload sizes="(max-width: 1800px) 100vw, 1800px" className={styles.background} />
          <div className={styles.shade} />
          <div className={styles.content}>
            <h1 id="hero-heading" className={styles.heading}>
              Thoughtfully curated.<br />Beautifully presented.<br />Always remembered.
            </h1>
            <Link href="/shop" className={styles.primary}>Explore all products</Link>
          </div>
          <Link href="/products/marble-gift-box" className={styles.productCard} aria-label="View the Marble Gift Box product details">
            <div className={styles.chrome} aria-hidden="true">
              <span className={styles.lights}><i /><i /><i /></span>
              <span className={styles.tools}><Info /><Share2 /><Plus /><Copy /></span>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.thumbnail}>
                <Image src="/uploads/product-1796625730918-ex50rwp.png" alt="" fill sizes="(max-width: 600px) 82px, 110px" className={styles.productImage} />
              </div>
              <div className={styles.cardCopy}>
                <span className={styles.cardHeading}>See the<br />product<br />details</span>
                <span className={styles.cardAction}>View gift <ArrowRight size={17} aria-hidden="true" /></span>
              </div>
            </div>
          </Link>
          <span className={styles.wordmarkInside} aria-hidden="true">KURMA.</span>
        </div>
        <div className={styles.wordmarkBelow} aria-hidden="true"><span>KURMA.</span></div>
      </div>
    </section>
  );
};
