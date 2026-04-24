import { motion } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";

export function CTAFooter() {
  return (
    <section className="py-24 relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 bg-primary/[0.03]" />
      {/* Decorative ink blots */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center border-2 border-border p-12 md:p-16 shadow-lg bg-card relative">
            {/* Corner decorations */}
            <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-accent" />
            <div className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-accent" />
            <div className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-accent" />
            <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-accent" />

            <p className="font-mono text-sm tracking-widest text-accent uppercase mb-4">
              — ابدأ قصتك —
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              مستعد تقلب الصفحة؟
            </h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8 leading-relaxed">
              رفيقك المثالي ينتظرك بين السطور. خلّنا نساعدك تكتب أجمل فصل في حياتك.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="px-10 py-4 bg-accent text-accent-foreground font-mono text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-shadow"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                ابدأ المطابقة الذكية
              </motion.button>
              <motion.button
                className="px-10 py-4 border-2 border-border bg-transparent text-foreground font-mono text-sm uppercase tracking-wider shadow-sm hover:shadow-md hover:border-accent/50 transition-all"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                تصفّح كل القطط
              </motion.button>
            </div>
          </div>
        </ScrollReveal>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🐈‍⬛</span>
              <span className="font-bold text-lg tracking-tight">
                حبر وشوارب
              </span>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              © ٢٠٢٤ حبر وشوارب لتبني القطط. كل الحكايا محفوظة.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors uppercase tracking-wider"
              >
                عن الموقع
              </a>
              <a
                href="#"
                className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors uppercase tracking-wider"
              >
                تواصل معنا
              </a>
              <a
                href="#"
                className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors uppercase tracking-wider"
              >
                الخصوصية
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}