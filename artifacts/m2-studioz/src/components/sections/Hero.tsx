import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Play, ArrowDown } from "lucide-react";

const TICKER = [
  "Wedding Photography", "·", "Pre-Wedding", "·", "Maternity", "·",
  "Newborn", "·", "Family", "·", "Drone", "·", "Cinematic Films", "·",
];

function CharReveal({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.65, delay: delay + i * 0.025, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseNorm, setMouseNorm] = useState({ x: 0.5, y: 0.5 });
  const [showReel, setShowReel] = useState(false);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 150]);
  const bgScale = useTransform(scrollY, [0, 700], [1, 1.08]);
  const contentY = useTransform(scrollY, [0, 500], [0, -80]);
  const contentOpacity = useTransform(scrollY, [0, 350], [1, 0]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouseNorm({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-black"
      style={{ height: "100dvh", minHeight: 600 }}
    >
      {/* Parallax BG */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 z-0 origin-center">
        <img
          src="/images/hero-bg.png"
          alt="M2 STUDIOZ"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.5) saturate(1.1)" }}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(105deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.1) 100%)"
      }} />
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 45%)"
      }} />

      {/* Cursor spotlight */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none transition-all"
        style={{
          background: `radial-gradient(ellipse 500px 400px at ${mouseNorm.x * 100}% ${mouseNorm.y * 100}%, rgba(212,180,131,0.07) 0%, transparent 70%)`
        }}
      />

      {/* Letterbox accent lines */}
      <div className="absolute top-0 inset-x-0 h-[2px] z-[3]"
        style={{ background: "linear-gradient(90deg, transparent 0%, hsl(36 48% 67% / 0.5) 50%, transparent 100%)" }} />
      <div className="absolute bottom-8 inset-x-0 h-[1px] z-[3] opacity-30"
        style={{ background: "linear-gradient(90deg, transparent 0%, hsl(36 48% 67% / 0.4) 50%, transparent 100%)" }} />

      {/* Main content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="absolute inset-0 z-10 flex flex-col justify-center px-6 md:px-16 lg:px-24"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-[1.5px] w-10" style={{ background: "hsl(36 48% 67%)" }} />
          <span className="text-xs font-semibold tracking-[0.35em] uppercase" style={{ color: "hsl(36 48% 75%)" }}>
            M2 STUDIOZ — Est. 2015
          </span>
        </motion.div>

        {/* Headline — 3 lines */}
        <div className="mb-8" style={{ fontSize: "clamp(2.6rem, 7vw, 6.5rem)" }}>
          <div className="overflow-hidden leading-[0.92]">
            <CharReveal text="Crafting" delay={0.5} className="text-white font-black" />
          </div>
          <div className="overflow-hidden leading-[0.92]" style={{ color: "hsl(36 48% 72%)" }}>
            <CharReveal text="Cinematic" delay={0.65} className="font-black italic" />
          </div>
          <div className="overflow-hidden leading-[0.92]">
            <CharReveal text="Stories." delay={0.8} className="text-white font-black" />
          </div>
        </div>

        {/* Sub-row: tagline + CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-end gap-8 lg:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="text-white/55 text-sm leading-relaxed font-light max-w-[240px]"
          >
            Weddings · Maternity · Newborns<br />Family · Corporate — told with cinema-grade artistry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.6 }}
            className="flex flex-wrap gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => { document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-7 py-3.5 rounded-xl font-bold text-sm text-[hsl(0_0%_18%)]"
              style={{
                background: "linear-gradient(135deg, hsl(36 48% 72%) 0%, hsl(32 52% 58%) 100%)",
                boxShadow: "0 0 40px rgba(212,180,131,0.35)"
              }}
            >
              Book Your Session
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowReel(true)}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all"
            >
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 52% 58%))" }}>
                <Play className="w-3 h-3 text-foreground ml-0.5" />
              </div>
              Watch Showreel
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.8 }}
            className="hidden xl:flex items-center gap-8 ml-auto"
          >
            {[
              { value: "330+", label: "Clients" },
              { value: "4.7★", label: "Rating" },
              { value: "10+", label: "Years" },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-6">
                {i > 0 && <div className="w-[1px] h-10 bg-white/20" />}
                <div>
                  <div className="text-3xl font-black" style={{ color: "hsl(36 48% 72%)" }}>{s.value}</div>
                  <div className="text-white/40 text-[10px] uppercase tracking-widest font-medium">{s.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/25 text-[9px] font-semibold tracking-[0.4em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="w-4 h-4 text-white/30" />
        </motion.div>
      </motion.div>

      {/* Service ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0 }}
        className="absolute bottom-0 inset-x-0 z-10 overflow-hidden border-t border-white/8"
        style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(10px)", paddingTop: 10, paddingBottom: 10 }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {[...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className={`text-[10px] font-semibold tracking-[0.25em] uppercase ${item === "·" ? "" : "text-white/40"}`}
              style={item === "·" ? { color: "hsl(36 48% 67%)" } : {}}>
              {item}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Showreel modal */}
      <AnimatePresence>
        {showReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowReel(false)}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-xl flex items-center justify-center cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-3xl px-4"
              onClick={e => e.stopPropagation()}
            >
              <div className="aspect-video bg-black/60 rounded-2xl flex items-center justify-center border border-white/10">
                <div className="text-center text-white/30 p-8">
                  <Play className="w-14 h-14 mx-auto mb-3 opacity-25" />
                  <p className="text-sm">Showreel coming soon</p>
                </div>
              </div>
              <button onClick={() => setShowReel(false)} className="mt-4 text-white/30 text-sm mx-auto block hover:text-white transition-colors">
                Close ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
