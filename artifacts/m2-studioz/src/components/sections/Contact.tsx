import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Calendar } from "lucide-react";

const contactInfo = [
  { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210", color: "text-green-600" },
  { icon: Phone, label: "Call Us", value: "+91 98765 43210", href: "tel:+919876543210", color: "text-primary" },
  { icon: Mail, label: "Email", value: "hello@m2studioz.com", href: "mailto:hello@m2studioz.com", color: "text-primary" },
  { icon: MapPin, label: "Studio", value: "M2 STUDIOZ, Mumbai, Maharashtra", href: "#", color: "text-primary" },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-24 px-4 bg-card">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Get In Touch</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Let's Connect</h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Ready to create something unforgettable? We'd love to hear about your story.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-5"
          >
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-5 p-5 rounded-2xl border border-border group cursor-pointer no-underline"
                  style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)" }}
                  data-testid={`contact-${info.label.toLowerCase()}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className={`w-6 h-6 ${info.color}`} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-muted uppercase tracking-widest mb-1">{info.label}</div>
                    <div className="text-foreground font-medium">{info.value}</div>
                  </div>
                </motion.a>
              );
            })}

            <motion.a
              href="https://wa.me/919876543210"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-semibold no-underline transition-all shadow-[0_0_30px_rgba(34,197,94,0.2)] hover:shadow-[0_0_40px_rgba(34,197,94,0.3)]"
              style={{ background: "linear-gradient(135deg, #25d366, #128c7e)", color: "white" }}
              data-testid="button-whatsapp"
            >
              <MessageCircle className="w-5 h-5" />
              Book via WhatsApp
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl overflow-hidden border border-border"
            style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)" }}
          >
            <div className="aspect-video relative flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, hsl(36 48% 90%) 0%, hsl(40 60% 97%) 100%)" }}
            >
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Visit Our Studio</h3>
                <p className="text-muted text-sm mb-1">M2 STUDIOZ Photography Studio</p>
                <p className="text-muted text-sm">Mumbai, Maharashtra, India</p>
              </div>
            </div>

            <div className="p-6">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Studio Hours
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-foreground/80">
                  <span>Monday – Saturday</span>
                  <span className="font-medium">9:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between text-foreground/80">
                  <span>Sunday</span>
                  <span className="font-medium">10:00 AM – 5:00 PM</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="https://wa.me/919876543210"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg no-underline"
        style={{ background: "linear-gradient(135deg, #25d366, #128c7e)" }}
        data-testid="button-whatsapp-float"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </motion.a>
    </section>
  );
}
