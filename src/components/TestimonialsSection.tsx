import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";

const testimonials = [
  {
    name: "نورة م.",
    quote:
      "الذكاء الاصطناعي طابقني مع لونا، كان كأني عارفتها من قبل. الحين تنام على أوراقي وأنا أكتب.",
    cat: "لونا — سيامي",
    year: "٢٠٢٤",
  },
  {
    name: "فهد ع.",
    quote:
      "كنت متشكك في موضوع المطابقة الذكية، بس حبر وشوارب لقالي الرفيق المثالي. أنا وموتشي صرنا ما نفترق.",
    cat: "موتشي — راغدول",
    year: "٢٠٢٤",
  },
  {
    name: "ريم خ.",
    quote:
      "كل العملية حسيتها زي قصة من الكتب. من الاستبيان لحد ما قابلت أوليفر، كل خطوة كانت مظبوطة وساحرة.",
    cat: "أوليفر — مين كون",
    year: "٢٠٢٥",
  },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 relative" dir="rtl">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-mono text-sm tracking-widest text-accent uppercase mb-4">
              — تجارب —
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              قصص كُتبت مع بعض
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto text-lg">
              كل تبني هو بداية حكاية جديدة.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <div className="border-2 border-border p-10 md:p-14 shadow-md bg-card relative">
              {/* Corner decorations */}
              <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-accent" />
              <div className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-accent" />
              <div className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-accent" />
              <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-accent" />

              {/* Large quote mark */}
              <div className="absolute top-6 right-8 text-6xl text-accent/20 font-serif leading-none select-none">
                "
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <p className="text-xl md:text-2xl leading-relaxed italic relative z-10">
                    {testimonials[active].quote}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-lg">
                        {testimonials[active].name}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                        تبنّت {testimonials[active].cat}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {testimonials[active].year}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-3 h-3 border-2 transition-all duration-300 ${
                    i === active
                      ? "bg-accent border-accent scale-110"
                      : "bg-transparent border-border hover:border-accent/50"
                  }`}
                  aria-label={`تجربة ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}