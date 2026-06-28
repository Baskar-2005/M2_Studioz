import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Calendar, Lightbulb, Camera, Wand2, BookOpen, Gift } from "lucide-react";

const steps = [
  { icon: Calendar, step: "01", title: "Book Consultation", desc: "Reach out and let's talk about your vision, preferred date, and the story you want us to tell." },
  { icon: Lightbulb, step: "02", title: "Planning", desc: "We plan every detail together — locations, outfits, lighting, and the perfect moments to capture." },
  { icon: Camera, step: "03", title: "Photography", desc: "On the day, we blend into your moment — capturing genuine emotion, laughter, and love." },
  { icon: Wand2, step: "04", title: "Editing", desc: "Our editors craft each frame with cinematic colour grading and careful retouching." },
  { icon: BookOpen, step: "05", title: "Album Design", desc: "Your story is laid out in a beautiful heirloom album designed to last generations." },
  { icon: Gift, step: "06", title: "Delivery", desc: "Receive your gallery, prints, and films — memories ready to be relived forever." },
];

export function Journey() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="journey" className="py-24 px-4 bg-card">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Our Process</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Your Client Journey</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Six thoughtful steps from first hello to final delivery — designed with you in mind.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 relative">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center text-center group"
                  data-testid={`journey-step-${i + 1}`}
                >
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:border-primary/60 group-hover:shadow-[0_0_30px_rgba(212,180,131,0.2)] transition-all duration-500"
                      style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)" }}
                    >
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-xs font-bold">{step.step}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-foreground text-base mb-2">{step.title}</h3>
                  <p className="text-muted text-xs leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <button
            data-testid="button-start-journey"
            className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-semibold text-base hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(212,180,131,0.4)] transition-all hover:scale-105 active:scale-95"
          >
            Start Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  );
}
