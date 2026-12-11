"use client";

import Timeline from "@/components/ui/timeline-01-utils/timeline";

const timelineData = [
  {
    title: "The Essence of Earth",
    subtitle: "GROUND • NOURISH • BELONG",
    description:
      "Earth is the foundation steady, nurturing and abundant. It reminds us to stay rooted, find balance and grow with intention. With every breath, this fragrance brings you closer to the natural world, evoking the quiet strength of forests, fertile soil and timeless landscapes.",
    quote: "Rooted in nature, at home within.",
    profile: "Fresh Green, Earthy, Anisic, Woody, Mossy, Oudhy",
    inspiration:
      "Ancient forests, sacred groves and the grounding energy of the earth.",
    experience:
      "A sense of stability, calm and belonging. Helps you feel centred, present and connected.",
    date: "01 • EARTH",
    image: "/kurma-images/about/timeline-earth.png",
  },
  {
    title: "The Essence of Water",
    subtitle: "FLOW • PURIFY • RENEW",
    description:
      "Water is life fluid, adaptive and endlessly renewing. It teaches us to let go, to flow with change and to find strength in softness. From gentle rivers to vast oceans, water cleanses, heals and restores balance, inviting clarity, peace and emotional well-being.",
    quote: "Flow with life, and all things find their place.",
    profile: "Aquatic, Floral Fresh, Leathery, Green, Citrus, Sweet",
    inspiration:
      "Sacred rivers, serene lakes and the timeless purity of water.",
    experience:
      "A calming, refreshing and cleansing aroma. Brings mental clarity, emotional balance and a sense of inner peace.",
    date: "02 • WATER",
    image: "/kurma-images/about/timeline-water.png",
  },
  {
    title: "The Essence of Fire",
    subtitle: "ENERGIZE • TRANSFORM • INSPIRE",
    description:
      "Fire is the spark, the energy that ignites change, awakens creativity and fuels transformation. It represents courage, purpose and the light within us. This fragrance is a tribute to the inner fire that inspires, motivates and renews.",
    quote: "Within you burns infinite potential.",
    profile:
      "Leathery, Spicy, Musk, Tonka Beans, Herbs Fresh, Green, Balsamic",
    inspiration:
      "Sacred flames, sunlit horizons and the transformative power of fire.",
    experience:
      "A warm, energising and uplifting aroma. Ignites focus, confidence and a sense of renewal.",
    date: "03 • FIRE",
    image: "/kurma-images/about/timeline-fire.png",
  },
  {
    title: "The Essence of Air",
    subtitle: "BREATHE • CLARIFY • UPLIFT",
    description:
      "Air is movement invisible yet powerful. It carries life, ideas and new perspectives. It reminds us to breathe, to let go, and to embrace the flow of change. This fragrance captures the light, ethereal essence of air, uplifting the spirit and clearing the mind.",
    quote: "Breathe deeper. Discover a lighter you.",
    profile: "Fresh, Rosy, Geranium, Sweet, Citrus, Floral",
    inspiration:
      "Open skies, gentle winds and the boundless expanse of the horizon.",
    experience:
      "A light, refreshing and uplifting aroma. Brings mental clarity, freedom and a renewed sense of possibility.",
    date: "04 • AIR",
    image: "/kurma-images/about/timeline-air.png",
  },
  {
    title: "The Essence of Space",
    subtitle: "EXPAND • TRANSCEND • ALIGN",
    description:
      "Space holds everything. It is the silence between, the infinite possibilities within. The fragrance of space creates a sense of openness, peace and higher consciousness. This fragrance invites you to pause, look within and experience the vastness that connects all things.",
    quote: "In the stillness, we find everything.",
    profile: "Fresh, Ambery, Vanillic, Oudhy, Woody, Aromatic Powdery",
    inspiration:
      "The night sky, infinite horizons and the mystery of the universe.",
    experience:
      "Meditative and serene, encouraging presence, perspective and a deeper sense of connection.",
    date: "05 • SPACE",
    image: "/kurma-images/about/timeline-space.png",
  },
];

const TimelineBlock01 = () => {
  return (
    <section
      className="relative z-40 -mt-6 rounded-t-[28px] bg-cover bg-center bg-fixed bg-no-repeat text-[#1C1B18] overflow-hidden"
      style={{ backgroundImage: "url('/kurma-images/about/timeline-bg.jpg')" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="px-6 py-10 md:px-10 md:py-16 lg:px-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center space-y-3">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-[#092B20]">
              The 5 Elements Incense Journey
            </h2>
            <p className="md:text-lg text-base text-[#3D3935] leading-relaxed md:whitespace-nowrap">
              Each Kurma incense stick is a handcrafted expression of nature,
              blending pure botanicals and ancient tradition.
            </p>
          </div>
        </div>
        <div>
          <Timeline items={timelineData} />
        </div>
        <div className="h-14 md:h-20" />
      </div>
    </section>
  );
};

export default TimelineBlock01;
