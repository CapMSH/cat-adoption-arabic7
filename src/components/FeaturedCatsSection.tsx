import { motion } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";

const CATS = [
  {
    name: "عنبر",
    breed: "تابي برتقالي",
    age: "سنتين",
    personality: "دافئة وحبوبة",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1150176/2026-04-24/nhzyx3aaafla/cat-adopt-gallery-1.png",
  },
  {
    name: "ظل",
    breed: "شيرت هير",
    age: "٣ سنوات",
    personality: "غامض ووفي",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1150176/2026-04-24/nhzy3pyaafmq/cat-adopt-gallery-2.png",
  },
  {
    name: "محبرة",
    breed: "توكسيدو",
    age: "سنة",
    personality: "شقية ونشيطه",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1150176/2026-04-24/nhzzw4iaafla/cat-adopt-gallery-3.png",
  },
  {
    name: "رق",
    breed: "كاليكو",
    age: "٤ سنوات",
    personality: "فضولية وهادية",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1150176/2026-04-24/nhzzvhaaafmq/cat-adopt-gallery-4.png",
  },
];

export function FeaturedCatsSection() {
  return (
    <section className="py-24 relative" dir="rtl">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-mono text-sm tracking-widest text-accent uppercase mb-4">
              — متوفرة الحين —
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              قطط مميزة
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto text-lg">
              كل قطة مخطوطة فريدة، تنتظر القارئ الصح يقلب صفحاتها.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATS.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={i * 0.1} direction="up">
              <motion.div
                className="group border-2 border-border bg-card shadow-sm hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                  {/* Corner accents */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-accent/60" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-accent/60" />
                </div>

                {/* Info */}
                <div className="p-5 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-bold">{cat.name}</h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {cat.age}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                    {cat.breed}
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    {cat.personality}
                  </p>
                  <motion.button
                    className="w-full py-2 border-2 border-border font-mono text-xs uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    اقرأ قصة {cat.name}
                  </motion.button>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-12">
            <motion.button
              className="px-10 py-3 border-2 border-border font-mono text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-colors shadow-sm hover:shadow-md"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              شوف كل القطط
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}