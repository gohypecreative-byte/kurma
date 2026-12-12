"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useProducts } from "@/lib/products-context";
import { useCurrency } from "@/lib/currency";
import cutoutImages from "@/lib/product-cutouts.json";
import styles from "./scroll-showcase.module.css";

const ELEMENTS = [
  { id: "fragrance-earth", name: "Earth", color: "#31543b", background: "#e8eee3" },
  { id: "fragrance-water", name: "Water", color: "#355d83", background: "#e6edf3" },
  { id: "fragrance-fire", name: "Fire", color: "#963e35", background: "#f2e6df" },
  { id: "fragrance-air", name: "Air", color: "#957032", background: "#f3eddc" },
  { id: "fragrance-space", name: "Space", color: "#514461", background: "#ebe7ef" },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
const productCutouts: Record<string, string> = cutoutImages;

export function ScrollShowcase() {
  const { getProduct } = useProducts();
  const { formatPrice, getOriginalPrice, getUnitPrice, formatAmount } = useCurrency();

  return (
    <section id="five-elements" className={styles.section} aria-labelledby="elements-heading">
      <div className={styles.header}>
        <div>
          <span className={styles.label}>The Five Elements</span>
          <h2 id="elements-heading" className={styles.heading}>
            Find your{" "}
            <span className={styles.headingAccent}>element</span>
          </h2>
        </div>
        <Link
          href="/shop"
          className={styles.label}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          Shop all <span style={{ fontSize: "14px" }}>→</span>
        </Link>
      </div>

      <div className={styles.track}>
        {ELEMENTS.map((element, index) => {
          const product = getProduct(element.id);
          if (!product) return null;
          const original = getOriginalPrice(product.originalPrice, product.id, product.name);
          const price = getUnitPrice(product.price, product.id, product.name);
          const soldOut = product.stock !== undefined && product.stock <= 0;

          return (
            <motion.div
              key={element.id}
              className={styles.productRow}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
            >
              {/* Image Panel */}
              <div
                className={styles.imagePanel}
                style={{ backgroundColor: element.background }}
              >
                <div className={styles.productImageWrapper}>
                  <Image
                    src={productCutouts[product.image] ?? product.image}
                    alt={product.name}
                    fill
                    className={styles.productImg}
                    sizes="(max-width: 900px) 80vw, 40vw"
                  />
                </div>
              </div>

              {/* Details Panel */}
              <div className={styles.detailsPanel}>
                <h3 className={styles.productTitle}>
                  {element.name}
                  <span>Luxury incense</span>
                </h3>

                <div className={styles.priceRow}>
                  <span className={styles.price}>
                    {formatPrice(product.price, product.id, product.name)}
                  </span>
                  {original && original > price ? (
                    <del>{formatAmount(original)}</del>
                  ) : null}
                </div>

                <p className={styles.description}>{product.description}</p>

                <div className={styles.actions}>
                  <Link href={`/products/${product.id}`} className={styles.addButton}>
                    Buy Now
                  </Link>
                  <Link href={`/products/${product.id}`} className={styles.detailsLink}>
                    Product Detail <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
