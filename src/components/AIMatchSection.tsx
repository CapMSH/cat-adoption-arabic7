import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";

const AI_IMAGE =
  "https://mgx-backend-cdn.metadl.com/generate/images/1150176/2026-04-24/nhzy5ciaafnq/cat-ai-match.png";

const questions = [
  {
    id: 1,
    question: "بيتك يكون كيف؟",
    options: [
      { label: "هادي ومستريح", value: "calm" },
      { label: "معتدل الحركة", value: "moderate" },
      { label: "دايمًا يبي حركة", value: "active" },
    ],
  },
  {
    id: 2,
    question: "كيف مسائك المثالي؟",
    options: [
      { label: "أقرأ وأرتاح", value: "cozy" },
      { label: "ألعب وأسولف", value: "playful" },
      { label: "أستكشف وأمشي", value: "adventurous" },
    ],
  },
  {
    id: 3,
    question: "كم تقدر تتحمّل تمشيط وتنظيف؟",
    options: [
      { label: "أبغاه سهل — بدون وجع راس", value: "low" },
      { label: "شوية تمشيط عادي", value: "medium" },
      { label: "أحب أدلّع وأهتم!", value: "high" },
    ],
  },
];

const matchResult = {
  name: "شعشورة",
  breed: "سكوتش فولد",
  personality: "هادية، فضولية، وتحب الوناسة الهادية",
  match: 96,
};

export function AIMatchSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (questionId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep((s) => s + 1), 400);
    } else {
      setTimeout(() => setShowResult(true), 600);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
  };

  return (
    <section className="py-24 relative overflow-hidden" dir="rtl">
      <div className="absolute inset-0 bg-primary/[0.02]" />
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="font-mono text-sm tracking-widest text-accent uppercase mb-4">
              — بالذكاء الاصطناعي —
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              لاقي رفيقك المكتوب لك
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto text-lg">
              الذكاء الاصطناعي يقرا أسلوب حياتك ويطابقك مع القطة اللي قصتها تتقاطع مع قصتك.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* AI Visual */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-3 border border-accent/20" />
              <img
                src={AI_IMAGE}
                alt="مطابقة القطط بالذكاء الاصطناعي"
                className="w-full h-auto shadow-lg relative z-10"
              />
              {/* Animated scan line */}
              <motion.div
                className="absolute left-0 right-0 h-px bg-accent/60 z-20"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              />
            </div>
          </ScrollReveal>

          {/* Interactive Quiz */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="border-2 border-border p-8 shadow-md bg-card relative">
              <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-accent" />
              <div className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-accent" />
              <div className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-accent" />
              <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-accent" />

              <AnimatePresence mode="wait">
                {!showResult ? (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-6">
                      {questions.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 transition-colors duration-300 ${
                            i <= currentStep ? "bg-accent" : "bg-border/30"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2">
                      السؤال {currentStep + 1} من {questions.length}
                    </p>
                    <h3 className="text-2xl font-bold mb-6">
                      {questions[currentStep].question}
                    </h3>

                    <div className="space-y-3">
                      {questions[currentStep].options.map((option) => (
                        <motion.button
                          key={option.value}
                          className={`w-full text-right px-5 py-4 border-2 transition-all font-mono text-sm ${
                            answers[questions[currentStep].id] === option.value
                              ? "border-accent bg-accent/10 text-accent"
                              : "border-border hover:border-accent/50 hover:bg-accent/5"
                          }`}
                          whileHover={{ x: -4 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() =>
                            handleSelect(questions[currentStep].id, option.value)
                          }
                        >
                          {option.label}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center space-y-6"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 border-2 border-accent rounded-full">
                      <span className="text-3xl font-bold text-accent">
                        {matchResult.match}٪
                      </span>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-accent uppercase tracking-wider mb-1">
                        تطابقك
                      </p>
                      <h3 className="text-3xl font-bold">
                        {matchResult.name}
                      </h3>
                      <p className="text-muted-foreground font-mono text-sm mt-1">
                        {matchResult.breed}
                      </p>
                    </div>
                    <p className="text-muted-foreground italic">
                      "{matchResult.personality}"
                    </p>
                    <div className="flex gap-3 justify-center pt-2">
                      <motion.button
                        className="px-6 py-3 bg-accent text-accent-foreground font-mono text-sm uppercase tracking-wider shadow-sm hover:shadow-md transition-shadow"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        قابل {matchResult.name}
                      </motion.button>
                      <motion.button
                        className="px-6 py-3 border-2 border-border font-mono text-sm uppercase tracking-wider hover:border-accent/50 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleReset}
                      >
                        جرّب مرة ثانية
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}