import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Paintbrush2, Wand2, Plane, BookOpen, Users, Smile, Clock, Camera } from "lucide-react";

const reasons = [
  { icon: Paintbrush2, title: "Creative Storytelling", desc: "Every session is a narrative — we don't just take photos, we craft visual stories that move you." },
  { icon: Wand2, title: "Professional Editing", desc: "Cinema-grade colour grading and retouching applied to every single frame." },
  { icon: Plane, title: "Drone Coverage", desc: "Stunning aerial perspectives that add cinematic grandeur to your memories." },
  { icon: BookOpen, title: "Luxury Albums", desc: "Handcrafted heirloom albums printed on museum-quality paper, designed to last a lifetime." },
  { icon: Users, title: "Experienced Team", desc: "A passionate team with 10+ years capturing life's most precious moments." },
  { icon: Smile, title: "Friendly Service", desc: "We make every session relaxed, fun, and natural — so your personality shines through." },
  { icon: Clock, title: "Timely Delivery", desc: "Your gallery delivered on time, every time. We respect your schedule." },
  { icon: Camera, title: "Modern Equipment", desc: "Latest professional cameras, lenses, and lighting for the sharpest, most beautiful results." },
];

export function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Why M2 STUDIOZ</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Where Artistry Meets
              <span className="block text-primary">Craftsmanship</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-8">
              We don't just photograph moments — we understand the weight of what we're capturing. 
              These are the days you'll look back on when you're old, the faces you'll want to remember 
              in perfect detail.
            </p>
            <div className="flex gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-1">10+</div>
                <div className="text-sm text-muted">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-1">330+</div>
                <div className="text-sm text-muted">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-1">4.7</div>
                <div className="text-sm text-muted">Average Rating</div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="relative rounded-2xl p-5 border border-border overflow-hidden group cursor-default"
                  style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)" }}
                  data-testid={`reason-card-${i}`}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "linear-gradient(135deg, rgba(212,180,131,0.08) 0%, transparent 100%)" }}
                  />
                  <div className="relative z-10 flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm mb-1">{reason.title}</h3>
                      <p className="text-muted text-xs leading-relaxed">{reason.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
