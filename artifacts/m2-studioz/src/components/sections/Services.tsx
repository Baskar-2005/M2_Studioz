import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Camera, Film, Heart, Star, Baby, Users, Cake, Briefcase, Plane, BookOpen, Sparkles } from "lucide-react";

const services = [
  { icon: Camera, title: "Wedding Photography", desc: "Timeless frames of your most sacred day, told through golden light and genuine emotion.", featured: true, size: "lg" },
  { icon: Film, title: "Wedding Cinematography", desc: "Cinematic films that make you relive every laugh, tear, and stolen glance.", featured: true, size: "lg" },
  { icon: Heart, title: "Pre Wedding", desc: "Intimate sessions that capture the love story before the big day.", size: "md" },
  { icon: Star, title: "Post Wedding", desc: "Celebratory shoots that extend your wedding experience.", size: "sm" },
  { icon: Baby, title: "Maternity", desc: "Celebrating the beautiful journey of new life.", size: "md" },
  { icon: Baby, title: "Baby Shoot", desc: "Capturing every tiny yawn and giggle of your newborn.", size: "sm" },
  { icon: Cake, title: "Birthday", desc: "Joyful memories of celebrations big and small.", size: "sm" },
  { icon: Briefcase, title: "Corporate Events", desc: "Professional coverage that elevates your brand story.", size: "md" },
  { icon: Plane, title: "Drone Photography", desc: "Sweeping aerial perspectives of your most important moments.", size: "md" },
  { icon: BookOpen, title: "Luxury Albums", desc: "Heirloom-quality albums handcrafted to last generations.", size: "sm" },
  { icon: Sparkles, title: "Photo Restoration", desc: "Breathe new life into precious old photographs.", size: "sm" },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="services" className="py-24 px-4 bg-card">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">What We Offer</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Our Services</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            From intimate moments to grand celebrations, we craft visual stories that stand the test of time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-auto">
          {services.map((service, i) => {
            const Icon = service.icon;
            const colSpan = service.featured ? "md:col-span-2" : "";
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`${colSpan} relative group rounded-2xl p-6 md:p-8 border border-border overflow-hidden cursor-default`}
                style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)" }}
                data-testid={`service-card-${i}`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "linear-gradient(135deg, rgba(212,180,131,0.12) 0%, rgba(240,228,210,0.08) 100%)" }}
                />
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-all duration-500 blur-2xl" />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className={`font-bold text-foreground mb-2 ${service.featured ? "text-2xl" : "text-lg"}`}>
                    {service.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{service.desc}</p>

                  {service.featured && (
                    <div className="mt-6">
                      <button className="text-primary font-medium text-sm hover:underline flex items-center gap-1 group/btn">
                        Learn More 
                        <span className="inline-block transition-transform group-hover/btn:translate-x-1">→</span>
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: services.length * 0.07 }}
            whileHover={{ y: -6 }}
            className="md:col-span-2 rounded-2xl p-8 relative overflow-hidden cursor-pointer"
            style={{ background: "linear-gradient(135deg, hsl(36 48% 67%) 0%, hsl(32 56% 60%) 100%)" }}
            data-testid="service-cta-card"
          >
            <div className="absolute inset-0 opacity-20"
              style={{ backgroundImage: "radial-gradient(circle at 80% 50%, white 0%, transparent 60%)" }}
            />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <p className="text-primary-foreground/80 font-medium tracking-widest uppercase text-xs mb-3">Ready to Begin?</p>
                <h3 className="text-2xl font-bold text-primary-foreground mb-3">Book Your Session Today</h3>
                <p className="text-primary-foreground/80 text-sm">Let's create something extraordinary together.</p>
              </div>
              <button
                className="mt-8 self-start bg-primary-foreground text-primary px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary-foreground/90 transition-all hover:shadow-lg hover:scale-105 active:scale-95"
                data-testid="button-book-now"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
