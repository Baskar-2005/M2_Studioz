import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Calendar, Lightbulb, Camera, Wand2, BookOpen, Gift } from "lucide-react";

const steps = [
  {
    icon: Calendar,
    step: "01",
    title: "Reach Out",
    desc: "Tell us about your vision — event type, preferred date, and the story you want told. We respond within 24 hours.",
    side: "left",
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    icon: Lightbulb,
    step: "02",
    title: "Creative Planning",
    desc: "Together we map out every detail — locations, lighting, outfits, and shot lists. Your story, perfectly planned.",
    side: "right",
    accent: "from-yellow-500/20 to-amber-500/10",
  },
  {
    icon: Camera,
    step: "03",
    title: "Shoot Day",
    desc: "We blend seamlessly into your moment — no forced poses. Just genuine emotion, laughter, and love on camera.",
    side: "left",
    accent: "from-orange-500/20 to-red-500/10",
  },
  {
    icon: Wand2,
    step: "04",
    title: "Cinematic Editing",
    desc: "Every frame receives cinema-grade colour grading and careful retouching by our expert editing team.",
    side: "right",
    accent: "from-amber-400/20 to-yellow-500/10",
  },
  {
    icon: BookOpen,
    step: "05",
    title: "Album Design",
    desc: "Your story is beautifully laid out in a heirloom-quality album, designed to last generations.",
    side: "left",
    accent: "from-yellow-600/20 to-amber-600/10",
  },
  {
    icon: Gift,
    step: "06",
    title: "Delivery",
    desc: "Your gallery, prints, and films are delivered. Memories ready to relive, share, and cherish forever.",
    side: "right",
    accent: "from-primary/20 to-primary/5",
  },
];

function TimelineStep({ step, index, isLast }: { step: typeof steps[0]; index: number; isLast: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = step.icon;
  const isLeft = step.side === "left";

  return (
    <div ref={ref} className={`relative flex items-center gap-0 ${isLeft ? "flex-row" : "flex-row-reverse"} w-full`}>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="w-5/12 group"
        data-testid={`journey-step-${index + 1}`}
      >
        <div className={`relative overflow-hidden rounded-2xl border border-border p-6 md:p-8 transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-[0_8px_40px_rgba(212,180,131,0.12)]`}
          style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(20px)" }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${step.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          <div className="relative z-10">
            <div className="flex items-start gap-4 mb-3">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="text-xs font-bold text-primary/60 tracking-widest uppercase">{step.step}</span>
                <h3 className="text-lg font-bold text-foreground mt-0.5">{step.title}</h3>
              </div>
            </div>
            <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
          </div>
        </div>
      </motion.div>

      {/* Center spine */}
      <div className="w-2/12 flex flex-col items-center relative">
        {/* Circle */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 300 }}
          className="w-12 h-12 rounded-full bg-primary flex items-center justify-center z-10 relative shadow-[0_0_20px_rgba(212,180,131,0.4)]"
        >
          <span className="text-primary-foreground font-black text-xs">{step.step}</span>
        </motion.div>

        {/* Line below */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="origin-top"
            style={{ width: 2, height: 80, background: "linear-gradient(to bottom, hsl(36 48% 67%), hsl(36 48% 67% / 0.2))", marginTop: 8 }}
          />
        )}
      </div>

      {/* Spacer */}
      <div className="w-5/12" />
    </div>
  );
}

export function Journey() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="journey" className="py-24 px-4 bg-card overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Our Process</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-5">Your Client Journey</h2>
          <p className="text-muted text-base max-w-xl mx-auto">
            Six thoughtful steps from first hello to final delivery — designed entirely with you in mind.
          </p>
        </motion.div>

        <div className="flex flex-col gap-0">
          {steps.map((step, i) => (
            <TimelineStep key={step.step} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { const el = document.querySelector("#book"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}
            data-testid="button-start-journey"
            className="px-10 py-4 rounded-xl font-bold text-foreground shadow-[0_0_30px_rgba(212,180,131,0.3)] hover:shadow-[0_0_50px_rgba(212,180,131,0.5)] transition-all"
            style={{ background: "linear-gradient(135deg, hsl(36 48% 72%) 0%, hsl(32 56% 58%) 100%)" }}
          >
            Begin Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
