import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactInfo = [
  { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210", color: "text-green-500" },
  { icon: Phone, label: "Call Us", value: "+91 98765 43210", href: "tel:+919876543210", color: "text-primary" },
  { icon: Mail, label: "Email", value: "hello@m2studioz.com", href: "mailto:hello@m2studioz.com", color: "text-primary" },
  { icon: MapPin, label: "Studio", value: "Mumbai, Maharashtra, India", href: "#", color: "text-primary" },
];

const contactSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone required"),
  subject: z.string().min(2, "Subject required"),
  message: z.string().min(10, "Please write at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactForm) => {
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
    reset();
  };

  return (
    <section id="contact" className="bg-card">
      {/* Google Maps */}
      <div className="w-full h-72 md:h-96 overflow-hidden relative">
        <iframe
          title="M2 STUDIOZ Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995488682!3d19.08219783955723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1748000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "sepia(20%) saturate(80%) hue-rotate(10deg)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="absolute inset-0 pointer-events-none" style={{
          boxShadow: "inset 0 -80px 60px -20px hsl(36 56% 93%)"
        }} />
      </div>

      <div className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >
            <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Get In Touch</p>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-5">Let's Create Together</h2>
            <p className="text-muted text-base max-w-xl mx-auto">
              Have a date in mind? Let's talk. We're always excited to hear about new stories to tell.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left — Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-2 flex flex-col gap-4"
            >
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-border no-underline group transition-all hover:border-primary/30"
                    style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)" }}
                    data-testid={`contact-${info.label.toLowerCase().replace(" ", "-")}`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className={`w-5 h-5 ${info.color}`} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-muted uppercase tracking-widest">{info.label}</div>
                      <div className="text-foreground font-semibold text-sm mt-0.5">{info.value}</div>
                    </div>
                  </motion.a>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="p-5 rounded-2xl border border-border"
                style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)" }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-bold text-sm text-foreground">Studio Hours</span>
                </div>
                <div className="space-y-1.5 text-sm text-foreground/70">
                  <div className="flex justify-between"><span>Mon – Sat</span><span className="font-semibold text-foreground">9 AM – 7 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span className="font-semibold text-foreground">10 AM – 5 PM</span></div>
                </div>
              </motion.div>

              <motion.a
                href="https://wa.me/919876543210"
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-sm text-white no-underline transition-all"
                style={{ background: "linear-gradient(135deg, #25d366, #128c7e)", boxShadow: "0 0 30px rgba(37,211,102,0.25)" }}
                data-testid="button-whatsapp"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </motion.a>
            </motion.div>

            {/* Right — Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-3 rounded-3xl border border-border p-8 md:p-10"
              style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(30px)" }}
            >
              {sent ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 56% 58%))" }}
                  >
                    <Check className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted text-sm mb-6 max-w-xs">We'll get back to you within 24 hours. Thanks for reaching out!</p>
                  <button onClick={() => setSent(false)} className="text-primary text-sm font-semibold hover:underline">Send another message</button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-foreground mb-6">Send us a Message</h3>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-foreground/50 uppercase tracking-widest mb-2">Your Name</label>
                        <input {...register("name")} placeholder="Full name" data-testid="contact-input-name"
                          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary text-sm transition-colors" />
                        {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-foreground/50 uppercase tracking-widest mb-2">Phone</label>
                        <input {...register("phone")} placeholder="+91 98765 43210" type="tel" data-testid="contact-input-phone"
                          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary text-sm transition-colors" />
                        {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-foreground/50 uppercase tracking-widest mb-2">Email</label>
                      <input {...register("email")} placeholder="you@email.com" type="email" data-testid="contact-input-email"
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary text-sm transition-colors" />
                      {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-foreground/50 uppercase tracking-widest mb-2">Subject</label>
                      <input {...register("subject")} placeholder="e.g. Wedding enquiry for Dec 2025" data-testid="contact-input-subject"
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary text-sm transition-colors" />
                      {errors.subject && <p className="text-destructive text-xs mt-1">{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-foreground/50 uppercase tracking-widest mb-2">Message</label>
                      <textarea {...register("message")} placeholder="Tell us about your event, vision, and any questions you have..." rows={4}
                        data-testid="contact-input-message"
                        className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary text-sm transition-colors resize-none" />
                      {errors.message && <p className="text-destructive text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-testid="contact-submit"
                      className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-sm text-foreground transition-all disabled:opacity-70"
                      style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 56% 58%))", boxShadow: "0 0 30px rgba(212,180,131,0.25)" }}
                    >
                      {isSubmitting ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float */}
      <motion.a
        href="https://wa.me/919876543210"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 300 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl no-underline"
        style={{ background: "linear-gradient(135deg, #25d366, #128c7e)", boxShadow: "0 4px 20px rgba(37,211,102,0.4)" }}
        data-testid="button-whatsapp-float"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </motion.a>
    </section>
  );
}
