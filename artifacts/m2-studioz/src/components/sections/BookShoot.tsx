import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, ChevronRight, Camera, Heart, Baby, Users, Cake, Briefcase, Star, HelpCircle } from "lucide-react";

const eventTypes = [
  { label: "Wedding", icon: Heart },
  { label: "Pre-Wedding", icon: Star },
  { label: "Maternity", icon: Baby },
  { label: "Baby Shoot", icon: Baby },
  { label: "Birthday", icon: Cake },
  { label: "Corporate", icon: Briefcase },
  { label: "Family", icon: Users },
  { label: "Other", icon: HelpCircle },
];

const packages = [
  { name: "Basic", price: "₹15,000", tag: null, features: ["4 hours", "100+ edited photos", "Online gallery"] },
  { name: "Standard", price: "₹25,000", tag: "Popular", features: ["8 hours", "200+ edited photos", "Prints included"] },
  { name: "Premium", price: "₹45,000", tag: null, features: ["Full day", "400+ photos", "Album + Drone"] },
  { name: "Luxury", price: "₹75,000", tag: "Best", features: ["2 days", "600+ photos", "Film + Album"] },
];

const formSchema = z.object({
  eventType: z.string().min(1, "Select an event type"),
  date: z.string().min(1, "Select a date"),
  location: z.string().min(2, "Enter a location"),
  package: z.string().min(1, "Select a package"),
  name: z.string().min(2, "Enter your name"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const STEPS = [
  { label: "Event", hint: "What are we celebrating?" },
  { label: "Date & Package", hint: "When and which package?" },
  { label: "Your Details", hint: "How do we reach you?" },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export function BookShoot() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const { register, handleSubmit, watch, setValue, trigger, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  const selectedEvent = watch("eventType");
  const selectedPackage = watch("package");

  const goNext = async () => {
    const fieldsPerStep: (keyof FormData)[][] = [
      ["eventType"],
      ["date", "location", "package"],
      ["name", "phone", "email"],
    ];
    const valid = await trigger(fieldsPerStep[step]);
    if (valid) { setDir(1); setStep(s => Math.min(s + 1, 2)); }
  };
  const goPrev = () => { setDir(-1); setStep(s => Math.max(s - 1, 0)); };
  const onSubmit = (_data: FormData) => setIsSubmitted(true);

  return (
    <section id="book" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Reserve Your Date</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-5">Book a Shoot</h2>
          <p className="text-muted text-base max-w-xl mx-auto">
            Fill in a few details and we'll get back to you within 24 hours to confirm your booking.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-3xl border border-border overflow-hidden shadow-2xl"
          style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(30px)" }}
        >
          {isSubmitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-14 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 56% 58%))" }}
              >
                <Check className="w-10 h-10 text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Enquiry Sent!</h3>
              <p className="text-muted mb-8 max-w-xs mx-auto">
                Thank you, {watch("name")}! We'll call you at {watch("phone")} within 24 hours.
              </p>
              <button onClick={() => { setIsSubmitted(false); setStep(0); }}
                className="text-primary font-semibold text-sm hover:underline underline-offset-2">
                Submit another enquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Header */}
              <div className="px-8 pt-8 pb-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-foreground">{STEPS[step].hint}</h3>
                  <span className="text-sm text-muted font-medium">{step + 1} / {STEPS.length}</span>
                </div>
                <div className="flex gap-1.5 mb-6">
                  {STEPS.map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ flex: i === step ? 3 : 1 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-1.5 rounded-full transition-colors duration-300 ${
                        i <= step ? "bg-primary" : "bg-border"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Step content */}
              <div className="px-8 pb-8 overflow-hidden">
                <AnimatePresence mode="wait" custom={dir}>
                  {step === 0 && (
                    <motion.div
                      key="step0"
                      custom={dir}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {eventTypes.map(({ label, icon: Icon }) => (
                          <motion.button
                            type="button"
                            key={label}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setValue("eventType", label, { shouldValidate: true })}
                            data-testid={`event-type-${label}`}
                            className={`relative flex flex-col items-center gap-2.5 py-5 px-3 rounded-2xl border-2 text-sm font-semibold transition-all duration-200 ${
                              selectedEvent === label
                                ? "border-primary text-primary shadow-[0_0_20px_rgba(212,180,131,0.2)]"
                                : "border-border text-foreground/70 hover:border-primary/40 hover:bg-primary/5"
                            }`}
                            style={selectedEvent === label ? { background: "linear-gradient(135deg, hsl(36 48% 97%), hsl(36 48% 93%))" } : {}}
                          >
                            {selectedEvent === label && (
                              <motion.div
                                layoutId="event-check"
                                className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center"
                              >
                                <Check className="w-3 h-3 text-white" />
                              </motion.div>
                            )}
                            <Icon className={`w-6 h-6 ${selectedEvent === label ? "text-primary" : "text-muted"}`} />
                            {label}
                          </motion.button>
                        ))}
                      </div>
                      {errors.eventType && <p className="text-destructive text-xs mt-3">{errors.eventType.message}</p>}
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step1"
                      custom={dir}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-foreground/60 uppercase tracking-widest mb-2">Preferred Date</label>
                          <input
                            type="date"
                            {...register("date")}
                            data-testid="input-date"
                            className="w-full px-4 py-3.5 rounded-xl border-2 border-border bg-white text-foreground focus:outline-none focus:border-primary transition-colors text-sm"
                          />
                          {errors.date && <p className="text-destructive text-xs mt-1">{errors.date.message}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-foreground/60 uppercase tracking-widest mb-2">Location / Venue</label>
                          <input
                            type="text"
                            {...register("location")}
                            placeholder="e.g. Mumbai, Goa, Studio"
                            data-testid="input-location"
                            className="w-full px-4 py-3.5 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors text-sm"
                          />
                          {errors.location && <p className="text-destructive text-xs mt-1">{errors.location.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-foreground/60 uppercase tracking-widest mb-3">Choose Package</label>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                          {packages.map((pkg) => (
                            <motion.button
                              type="button"
                              key={pkg.name}
                              whileHover={{ y: -3 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setValue("package", pkg.name, { shouldValidate: true })}
                              data-testid={`package-${pkg.name}`}
                              className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 ${
                                selectedPackage === pkg.name
                                  ? "border-primary shadow-[0_0_20px_rgba(212,180,131,0.2)]"
                                  : "border-border hover:border-primary/40"
                              }`}
                              style={selectedPackage === pkg.name ? { background: "linear-gradient(135deg, hsl(36 48% 97%), hsl(36 48% 93%))" } : {}}
                            >
                              {pkg.tag && (
                                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold px-2.5 py-0.5 rounded-full text-white"
                                  style={{ background: "linear-gradient(90deg, hsl(36 48% 57%), hsl(32 56% 48%))" }}>
                                  {pkg.tag}
                                </span>
                              )}
                              <div className="font-black text-primary text-sm mb-1">{pkg.price}</div>
                              <div className="font-bold text-foreground text-sm mb-2">{pkg.name}</div>
                              <ul className="space-y-0.5">
                                {pkg.features.map(f => (
                                  <li key={f} className="text-[10px] text-muted flex items-center gap-1">
                                    <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </motion.button>
                          ))}
                        </div>
                        {errors.package && <p className="text-destructive text-xs mt-2">{errors.package.message}</p>}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      custom={dir}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-foreground/60 uppercase tracking-widest mb-2">Full Name</label>
                          <input type="text" {...register("name")} data-testid="input-name" placeholder="Your name"
                            className="w-full px-4 py-3.5 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors text-sm" />
                          {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-foreground/60 uppercase tracking-widest mb-2">Phone Number</label>
                          <input type="tel" {...register("phone")} data-testid="input-phone" placeholder="+91 98765 43210"
                            className="w-full px-4 py-3.5 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors text-sm" />
                          {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-foreground/60 uppercase tracking-widest mb-2">Email Address</label>
                        <input type="email" {...register("email")} data-testid="input-email" placeholder="you@email.com"
                          className="w-full px-4 py-3.5 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors text-sm" />
                        {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-foreground/60 uppercase tracking-widest mb-2">Message <span className="text-foreground/30 font-normal normal-case">(optional)</span></label>
                        <textarea {...register("message")} data-testid="input-message" placeholder="Tell us about your vision, theme, or any special requests..."
                          rows={3}
                          className="w-full px-4 py-3.5 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors text-sm resize-none" />
                      </div>

                      {/* Summary pill */}
                      <div className="flex flex-wrap gap-2 mt-2">
                        {[
                          { label: selectedEvent },
                          { label: watch("date") },
                          { label: watch("location") },
                          { label: selectedPackage ? `${selectedPackage} Package` : null },
                        ].filter(i => i.label).map((item, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            <Check className="w-3 h-3" /> {item.label}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer nav */}
              <div className="px-8 pb-8 flex items-center justify-between border-t border-border pt-6">
                {step > 0 ? (
                  <button type="button" onClick={goPrev} data-testid="button-prev-step"
                    className="flex items-center gap-2 text-sm font-semibold text-foreground/60 hover:text-foreground transition-colors">
                    <ChevronRight className="w-4 h-4 rotate-180" /> Back
                  </button>
                ) : <div />}

                {step < 2 ? (
                  <motion.button type="button" onClick={goNext} data-testid="button-next-step"
                    whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm text-foreground shadow-[0_0_20px_rgba(212,180,131,0.2)] hover:shadow-[0_0_30px_rgba(212,180,131,0.4)] transition-all"
                    style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 56% 58%))" }}>
                    Continue <ChevronRight className="w-4 h-4" />
                  </motion.button>
                ) : (
                  <motion.button type="submit" data-testid="button-submit"
                    whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm text-foreground shadow-[0_0_20px_rgba(212,180,131,0.2)] hover:shadow-[0_0_30px_rgba(212,180,131,0.4)] transition-all"
                    style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 56% 58%))" }}>
                    <Check className="w-4 h-4" /> Send Enquiry
                  </motion.button>
                )}
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
