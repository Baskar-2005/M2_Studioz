import { useRef, useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Arjun Sharma",
    event: "Wedding — Mumbai",
    rating: 5,
    quote: "M2 STUDIOZ didn't just photograph our wedding — they made us feel like the leads in a beautiful film. Every single frame is perfection. We cry happy tears every time we look at our album.",
    initials: "PA",
  },
  {
    name: "Sneha Mehta",
    event: "Maternity Shoot — Pune",
    rating: 5,
    quote: "I was nervous about my maternity shoot, but the M2 team made me feel so comfortable and beautiful. The photos are absolutely ethereal. I'll treasure these forever.",
    initials: "SM",
  },
  {
    name: "Rahul & Divya Kapoor",
    event: "Pre-Wedding — Goa",
    rating: 5,
    quote: "We did our pre-wedding in Goa and the golden hour shots they captured are beyond anything we imagined. The attention to detail and storytelling is extraordinary.",
    initials: "RD",
  },
  {
    name: "Ananya Reddy",
    event: "Baby Shoot — Hyderabad",
    rating: 5,
    quote: "Our newborn photos look like they belong in a magazine. The gentleness they showed with our baby, and the artistry they brought to every frame — we are so grateful.",
    initials: "AR",
  },
  {
    name: "Vikram & Meera Nair",
    event: "Family Portrait — Bangalore",
    rating: 5,
    quote: "From planning to delivery, the entire experience was seamless and joyful. Our family portraits are now proudly displayed throughout our home. Truly exceptional work.",
    initials: "VM",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section id="reviews" className="py-24 px-4 bg-card overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Client Love</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">What They Say</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Over 330 families trust us with their most precious memories. Here's what they have to say.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="flex-none w-full md:w-[calc(100%/2.2)] rounded-3xl p-8 md:p-10 border border-border"
                  style={{ background: "rgba(255,255,255,0.72)", backdropFilter: "blur(20px)" }}
                  data-testid={`testimonial-${i}`}
                >
                  <div className="text-6xl text-primary/20 font-serif leading-none mb-4">"</div>
                  <p className="text-foreground/80 text-lg leading-relaxed mb-8 font-light italic">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                        {testimonial.initials}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                        <div className="text-muted text-xs">{testimonial.event}</div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={scrollPrev}
              data-testid="button-prev-testimonial"
              className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  data-testid={`dot-${i}`}
                  className={`rounded-full transition-all duration-300 ${selectedIndex === i ? "w-6 h-2 bg-primary" : "w-2 h-2 bg-primary/30"}`}
                />
              ))}
            </div>

            <button
              onClick={scrollNext}
              data-testid="button-next-testimonial"
              className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
