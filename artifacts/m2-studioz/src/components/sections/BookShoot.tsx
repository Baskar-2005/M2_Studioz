import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";

const eventTypes = ["Wedding", "Pre-Wedding", "Maternity", "Baby Shoot", "Birthday", "Corporate", "Family", "Other"];
const packages = [
  { name: "Basic", price: "₹15,000", desc: "4 hours, 100+ edited photos, online gallery" },
  { name: "Standard", price: "₹25,000", desc: "8 hours, 200+ edited photos, online gallery + prints" },
  { name: "Premium", price: "₹45,000", desc: "Full day, 400+ edited photos, album + prints + drone" },
  { name: "Luxury", price: "₹75,000", desc: "2-day coverage, 600+ photos, cinematic film + luxury album" },
];

const formSchema = z.object({
  eventType: z.string().min(1, "Please select an event type"),
  date: z.string().min(1, "Please select a date"),
  location: z.string().min(2, "Please enter a location"),
  package: z.string().min(1, "Please select a package"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const STEPS = ["Event", "Date & Location", "Package", "Details", "Confirm"];

export function BookShoot() {
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const selectedEvent = watch("eventType");
  const selectedPackage = watch("package");

  const onSubmit = (_data: FormData) => {
    setIsSubmitted(true);
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  return (
    <section id="book" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Reserve Your Date</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Book a Shoot</h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Let's begin your story. Fill in a few details and we'll be in touch within 24 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-3xl border border-border overflow-hidden shadow-xl"
          style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)" }}
        >
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Enquiry Sent!</h3>
              <p className="text-muted mb-6">Thank you! We'll get back to you within 24 hours to confirm your booking.</p>
              <button
                onClick={() => { setIsSubmitted(false); setStep(0); }}
                className="text-primary font-medium hover:underline"
              >
                Submit another enquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="px-8 pt-8">
                <div className="flex items-center justify-between mb-8">
                  {STEPS.map((label, i) => (
                    <div key={label} className="flex items-center gap-1">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all duration-300 ${
                        i < step ? "bg-primary text-primary-foreground" :
                        i === step ? "bg-primary text-primary-foreground ring-4 ring-primary/20" :
                        "bg-border text-muted"
                      }`}>
                        {i < step ? <Check className="w-4 h-4" /> : i + 1}
                      </div>
                      <span className={`hidden sm:block text-xs font-medium transition-colors ${i === step ? "text-foreground" : "text-muted"}`}>
                        {label}
                      </span>
                      {i < STEPS.length - 1 && (
                        <div className={`hidden sm:block h-[1px] w-8 mx-2 transition-colors ${i < step ? "bg-primary" : "bg-border"}`} />
                      )}
                    </div>
                  ))}
                </div>

                <div className="h-1 w-full bg-border rounded-full mb-8">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    animate={{ width: `${((step) / (STEPS.length - 1)) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>

              <div className="px-8 pb-8">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step0"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-xl font-bold text-foreground mb-6">What are we celebrating?</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {eventTypes.map((type) => (
                          <button
                            type="button"
                            key={type}
                            onClick={() => setValue("eventType", type)}
                            data-testid={`event-type-${type}`}
                            className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all duration-200 ${
                              selectedEvent === type
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border bg-background text-foreground hover:border-primary/50"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                      {errors.eventType && <p className="text-destructive text-xs mt-2">{errors.eventType.message}</p>}
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-5"
                    >
                      <h3 className="text-xl font-bold text-foreground mb-6">When and where?</h3>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Preferred Date</label>
                        <input
                          type="date"
                          {...register("date")}
                          data-testid="input-date"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                        />
                        {errors.date && <p className="text-destructive text-xs mt-1">{errors.date.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Location / Venue</label>
                        <input
                          type="text"
                          {...register("location")}
                          placeholder="e.g. Mumbai, Goa, Studio"
                          data-testid="input-location"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                        />
                        {errors.location && <p className="text-destructive text-xs mt-1">{errors.location.message}</p>}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-xl font-bold text-foreground mb-6">Choose your package</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {packages.map((pkg) => (
                          <button
                            type="button"
                            key={pkg.name}
                            onClick={() => setValue("package", pkg.name)}
                            data-testid={`package-${pkg.name}`}
                            className={`p-5 rounded-xl border text-left transition-all duration-200 ${
                              selectedPackage === pkg.name
                                ? "border-primary bg-primary/10"
                                : "border-border bg-background hover:border-primary/50"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className="font-bold text-foreground">{pkg.name}</span>
                              <span className="font-bold text-primary">{pkg.price}</span>
                            </div>
                            <p className="text-xs text-muted">{pkg.desc}</p>
                          </button>
                        ))}
                      </div>
                      {errors.package && <p className="text-destructive text-xs mt-2">{errors.package.message}</p>}
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <h3 className="text-xl font-bold text-foreground mb-6">Your contact details</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                          <input
                            type="text"
                            {...register("name")}
                            data-testid="input-name"
                            placeholder="Your name"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                          />
                          {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                          <input
                            type="tel"
                            {...register("phone")}
                            data-testid="input-phone"
                            placeholder="+91 98765 43210"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                          />
                          {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                        <input
                          type="email"
                          {...register("email")}
                          data-testid="input-email"
                          placeholder="you@email.com"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                        />
                        {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Message (optional)</label>
                        <textarea
                          {...register("message")}
                          data-testid="input-message"
                          placeholder="Tell us more about your vision..."
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-xl font-bold text-foreground mb-6">Review your enquiry</h3>
                      <div className="rounded-2xl bg-card border border-border p-6 space-y-3 text-sm mb-6">
                        <div className="flex justify-between"><span className="text-muted">Event</span><span className="font-medium text-foreground">{watch("eventType") || "—"}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Date</span><span className="font-medium text-foreground">{watch("date") || "—"}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Location</span><span className="font-medium text-foreground">{watch("location") || "—"}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Package</span><span className="font-medium text-foreground">{watch("package") || "—"}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Name</span><span className="font-medium text-foreground">{watch("name") || "—"}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Contact</span><span className="font-medium text-foreground">{watch("phone") || "—"}</span></div>
                      </div>
                      <p className="text-muted text-xs">By submitting, you agree to be contacted by M2 STUDIOZ to confirm your booking.</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between mt-8 pt-6 border-t border-border">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      data-testid="button-prev-step"
                      className="px-6 py-3 rounded-full border border-border text-foreground font-medium text-sm hover:border-primary hover:text-primary transition-all"
                    >
                      Back
                    </button>
                  ) : <div />}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      data-testid="button-next-step"
                      className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(212,180,131,0.4)] transition-all hover:scale-105 active:scale-95"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      data-testid="button-submit"
                      className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(212,180,131,0.4)] transition-all hover:scale-105 active:scale-95"
                    >
                      Send Enquiry
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
