import { motion } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";

const HERO_IMAGE =
  "https://mgx-backend-cdn.metadl.com/generate/images/1150176/2026-04-24/nhzzd2iaaflq/hero-cat-ink-portrait.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" dir="rtl">
      {/* Ink splatter decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-primary/3 blur-2xl" />
      </div>

      {/* Decorative border lines */}
      <div className="absolute top-8 left-8 right-8 bottom-8 border border-border/20 pointer-events-none" />
      <div className="absolute top-10 left-10 right-10 bottom-10 border border-border/10 pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text Content */}
        <ScrollReveal direction="left" className="space-y-8">
          <div className="space-y-2">
            <motion.p
              className="font-mono text-sm tracking-widest text-muted-foreground uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              — من سنة ٢٠٢٤ —
            </motion.p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              لاقي قطتك
              <br />
              <span className="relative inline-block">
                المثالية
                <motion.span
                  className="absolute -bottom-2 left-0 h-1 bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                />
              </span>
              <br />
              واكتب قصتكم
            </h1>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed">
            كل قطة وراها قصة تنتظر أحد يكملها. خلّي الذكاء الاصطناعي يساعدك تلاقي الفصل اللي يبدأ بيك.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              className="px-8 py-3 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              لاقي قطتك
            </motion.button>
            <motion.button
              className="px-8 py-3 border-2 border-border bg-transparent text-foreground font-mono text-sm uppercase tracking-wider shadow-sm hover:shadow transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              تصفّح القطط
            </motion.button>
          </div>

          <div className="flex gap-8 pt-4">
            <div>
              <p className="text-3xl font-bold">+٢,٤٠٠</p>
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                قطوة تبنّت
              </p>
            </div>
            <div className="w-px bg-border" />
            <div>
              <p className="text-3xl font-bold">٩٨٪</p>
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                نسبة التطابق
              </p>
            </div>
            <div className="w-px bg-border" />
            <div>
              <p className="text-3xl font-bold">٤.٩★</p>
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                تقييم المستخدمين
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Hero Image */}
        <ScrollReveal direction="right" delay={0.2}>
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-border/30" />
            <div className="absolute -inset-2 border border-border/15" />
            <motion.img
              src={HERO_IMAGE}
              alt="بورتريه قطة بالحبر"
              className="w-full h-auto shadow-xl relative z-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            {/* Ink corner decorations */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-accent z-20" />
            <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-accent z-20" />
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-accent z-20" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-accent z-20" />
          </div>
        </ScrollReveal>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          انزل تحت
        </span>
        <div className="w-px h-8 bg-border" />
      </motion.div>
    </section>
  );
}