import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";

export function BeforeAfter() {
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const raw = useMotionValue(50);
  const sliderPos = useSpring(raw, { stiffness: 200, damping: 30 });

  const [displayPos, setDisplayPos] = useState(50);
  useEffect(() => sliderPos.on("change", v => setDisplayPos(Math.round(v))), [sliderPos]);

  const getPos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(4, Math.min(clientX - rect.left, rect.width - 4));
    raw.set((x / rect.width) * 100);
    setHasInteracted(true);
  }, [raw]);

  const onMouseDown = (e: React.MouseEvent) => { setIsDragging(true); getPos(e.clientX); };
  const onMouseMove = useCallback((e: React.MouseEvent) => { if (isDragging) getPos(e.clientX); }, [isDragging, getPos]);
  const onMouseUp = () => setIsDragging(false);
  const onTouchStart = (e: React.TouchEvent) => { setIsDragging(true); getPos(e.touches[0].clientX); };
  const onTouchMove = useCallback((e: React.TouchEvent) => { getPos(e.touches[0].clientX); }, [getPos]);
  const onTouchEnd = () => setIsDragging(false);

  useEffect(() => {
    if (isInView && !hasInteracted) {
      let t = 50;
      const interval = setInterval(() => {
        t = t > 25 ? t - 0.8 : t < 25 ? 25 : t;
        raw.set(t);
        if (t <= 25) clearInterval(interval);
      }, 16);
      return () => clearInterval(interval);
    }
  }, [isInView, hasInteracted, raw]);

  return (
    <section id="editing" className="py-24 px-4 bg-background" ref={sectionRef}>
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">The M2 Touch</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-5">Before &amp; After</h2>
          <p className="text-muted text-base max-w-xl mx-auto">
            From a raw capture to a cinematic masterpiece — drag to reveal the M2 STUDIOZ edit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative"
        >
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-3xl shadow-2xl cursor-col-resize select-none"
            style={{ aspectRatio: "16/9" }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            data-testid="before-after-slider"
          >
            {/* After image (full, behind) */}
            <img
              src="/images/after.png"
              alt="After — M2 STUDIOZ edited"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />

            {/* Before image (clipped) */}
            <motion.div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: sliderPos.get ? undefined : `inset(0 ${100 - displayPos}% 0 0)` }}
            >
              <motion.div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - displayPos}% 0 0)` }}
              >
                <img
                  src="/images/before.png"
                  alt="Before — raw photo"
                  className="absolute inset-0 w-full h-full object-cover"
                  draggable={false}
                  style={{ filter: "saturate(0.7) brightness(0.95)" }}
                />
                <div className="absolute inset-0 bg-black/20" />
              </motion.div>
            </motion.div>

            {/* Slider line */}
            <motion.div
              className="absolute top-0 bottom-0 z-20 flex flex-col items-center pointer-events-none"
              style={{ left: `${displayPos}%`, x: "-50%" }}
            >
              <div className="w-[2px] h-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
              <div className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-2xl flex items-center justify-center"
                style={{ boxShadow: "0 0 0 3px rgba(212,180,131,0.4), 0 8px 30px rgba(0,0,0,0.3)" }}>
                <div className="flex items-center gap-[3px]">
                  <svg width="6" height="12" viewBox="0 0 6 12" fill="none">
                    <path d="M5 1L1 6L5 11" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg width="6" height="12" viewBox="0 0 6 12" fill="none">
                    <path d="M1 1L5 6L1 11" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Labels */}
            <div className="absolute top-4 left-4 z-10">
              <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-widest border border-white/10">
                Before
              </span>
            </div>
            <div className="absolute top-4 right-4 z-10">
              <span className="text-primary-foreground text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-widest"
                style={{ background: "linear-gradient(135deg, hsl(36 48% 67%), hsl(32 56% 58%))" }}>
                After
              </span>
            </div>

            {/* Percentage badge */}
            <div className="absolute bottom-4 right-4 z-10">
              <span className="bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/10">
                {100 - displayPos}% revealed
              </span>
            </div>

            {/* Hint */}
            <AnimateHint show={!hasInteracted && isInView} />
          </div>

          <p className="text-center text-muted text-xs mt-5 flex items-center justify-center gap-2">
            <svg className="w-4 h-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l4-4 4 4m0 6l-4 4-4-4" /></svg>
            Drag to compare raw vs edited
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function AnimateHint({ show }: { show: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
    >
      <motion.div
        animate={show ? { x: [-20, 20, -20] } : {}}
        transition={{ duration: 2, repeat: 2, ease: "easeInOut" }}
        className="bg-black/50 backdrop-blur-md text-white text-xs font-medium px-4 py-2 rounded-full border border-white/20 flex items-center gap-2"
      >
        <span>←</span> Drag to compare <span>→</span>
      </motion.div>
    </motion.div>
  );
}
