import { ScrollReveal } from "./ScrollReveal";

const steps = [
  {
    number: "I",
    title: "احكِ قصتك",
    description:
      "شاركنا أسلوب حياتك، ذوقك، واللي تبحث عنه في رفيقك القططي من خلال استبياننا الذكي.",
    icon: "✎",
  },
  {
    number: "II",
    title: "الذكاء يقرا العلامات",
    description:
      "خوارزميتنا الذكية تحلل إجاباتك زي قراءة الفنجان، وتلاقي الأنماط اللي تربطك بقطتك المثالية.",
    icon: "⟡",
  },
  {
    number: "III",
    title: "قابل نصيبك",
    description:
      "زور قطتك المتطابقة عندنا، قضّ وقت معاها، وابدأ اكتب أول فصل من قصتكم مع بعض.",
    icon: "♡",
  },
  {
    number: "IV",
    title: "وعاشوا مبسوطين",
    description:
      "كمّل عملية التبني بدعمنا، وخذ رفيقك الجديد البيت وابدأ فصل جديد حلو من حياتكم.",
    icon: "⌂",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 bg-primary/[0.02]" />
      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border/20 -translate-x-1/2 hidden lg:block" />

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-mono text-sm tracking-widest text-accent uppercase mb-4">
              — الخطوات —
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              كيف القصة تمشي
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto text-lg">
              أربع فصول بينك وبين رفيقك المثالي.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.15} direction="up">
              <div className="relative text-center group">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-border/30" />
                )}

                {/* Step number circle */}
                <div className="inline-flex items-center justify-center w-20 h-20 border-2 border-border bg-card mb-6 relative group-hover:border-accent transition-colors duration-300">
                  <span className="text-3xl">{step.icon}</span>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-accent-foreground text-xs font-mono flex items-center justify-center">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}