import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

type Phase = "dark" | "lens" | "aperture" | "shutter" | "logo" | "welcome" | "exit";

const TEXTS = [
  "Preparing Beautiful Memories...",
  "Adjusting Focus...",
  "Loading Your Story...",
  "Developing Timeless Moments...",
  "Almost Ready...",
];

const GOLD = "hsl(36 48% 67%)";
const GOLD_LIGHT = "hsl(36 60% 80%)";

/* ─── Floating Particle ─── */
function Particle({ i }: { i: number }) {
  const angle = (i / 30) * 360;
  const r = 60 + Math.sin(i * 2.3) * 120;
  const x = Math.cos((angle * Math.PI) / 180) * r;
  const y = Math.sin((angle * Math.PI) / 180) * r;
  const size = 1 + Math.sin(i * 1.7) * 2;
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, background: GOLD, left: "50%", top: "50%", x: x - size / 2, y: y - size / 2 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 0.7, 0.4, 0.8, 0], scale: [0, 1, 0.8, 1.2, 0], x: [x - size / 2, x - size / 2 + Math.sin(i) * 20], y: [y - size / 2, y - size / 2 + Math.cos(i) * 20] }}
      transition={{ duration: 3 + Math.sin(i) * 2, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
    />
  );
}

/* ─── Camera Lens SVG ─── */
function CameraLens({ phase }: { phase: Phase }) {
  const isActive = ["lens", "aperture", "shutter", "logo"].includes(phase);
  return (
    <motion.div
      className="absolute"
      initial={{ opacity: 0, scale: 0.3 }}
      animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <svg width="260" height="260" viewBox="0 0 260 260">
        <defs>
          <radialGradient id="lensGrad" cx="40%" cy="35%">
            <stop offset="0%" stopColor="rgba(212,180,131,0.25)" />
            <stop offset="40%" stopColor="rgba(30,20,10,0.9)" />
            <stop offset="100%" stopColor="rgba(10,8,5,1)" />
          </radialGradient>
          <radialGradient id="glassShine" cx="35%" cy="30%">
            <stop offset="0%" stopColor="rgba(255,245,220,0.35)" />
            <stop offset="60%" stopColor="rgba(255,245,220,0)" />
          </radialGradient>
          <filter id="lensGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer body rings */}
        {[130, 118, 108, 98].map((r, i) => (
          <motion.circle
            key={r}
            cx="130" cy="130" r={r}
            fill="none"
            stroke={`rgba(212,180,131,${0.5 - i * 0.1})`}
            strokeWidth={i === 0 ? 3 : 1.5}
            animate={{ rotate: i % 2 === 0 ? [0, 360] : [360, 0] }}
            transition={{ duration: 12 + i * 4, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "130px 130px" }}
          />
        ))}

        {/* Main lens glass */}
        <circle cx="130" cy="130" r="90" fill="url(#lensGrad)" />
        <circle cx="130" cy="130" r="90" fill="url(#glassShine)" />

        {/* Aperture blades (iris) */}
        <ApertureIris phase={phase} />

        {/* Glass shine spots */}
        <ellipse cx="102" cy="100" rx="14" ry="8" fill="rgba(255,245,220,0.18)" transform="rotate(-30,102,100)" />
        <ellipse cx="155" cy="158" rx="7" ry="4" fill="rgba(255,245,220,0.1)" transform="rotate(-30,155,158)" />

        {/* Outer ring text (decorative) */}
        <motion.circle cx="130" cy="130" r="122" fill="none" stroke="rgba(212,180,131,0.3)" strokeWidth="1" strokeDasharray="4 6"
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "130px 130px" }}
        />
      </svg>
    </motion.div>
  );
}

function ApertureIris({ phase }: { phase: Phase }) {
  const isOpen = ["aperture", "shutter", "logo"].includes(phase);
  // 6 aperture blade triangles that rotate to open
  const blades = Array.from({ length: 6 }, (_, i) => i);
  return (
    <g style={{ transformOrigin: "130px 130px" }}>
      {blades.map((i) => {
        const baseAngle = (i / 6) * 360;
        return (
          <motion.path
            key={i}
            d="M 130 130 L 130 50 A 80 80 0 0 1 199 100 Z"
            fill="rgba(8,6,4,0.92)"
            stroke="rgba(212,180,131,0.15)"
            strokeWidth="0.5"
            style={{ transformOrigin: "130px 130px" }}
            animate={{ rotate: isOpen ? baseAngle + 50 : baseAngle, scale: isOpen ? 0.4 : 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        );
      })}
    </g>
  );
}

/* ─── Focus Square ─── */
function FocusSquare({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute border-2 rounded-sm pointer-events-none"
          style={{ width: 60, height: 60, borderColor: GOLD, left: "50%", top: "50%", marginLeft: -30, marginTop: -30 }}
          initial={{ opacity: 0, scale: 1.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Corner accents */}
          {[["top-0 left-0", "-rotate-0"], ["top-0 right-0", "rotate-90"], ["bottom-0 right-0", "rotate-180"], ["bottom-0 left-0", "-rotate-90"]].map(([pos, rot], i) => (
            <div key={i} className={`absolute ${pos} w-3 h-3 border-t-2 border-l-2 ${rot}`} style={{ borderColor: GOLD }} />
          ))}
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.6, repeat: 2 }}
            style={{ background: `rgba(212,180,131,0.15)` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Film Strip Progress Bar ─── */
function FilmStrip({ progress }: { progress: number }) {
  const holes = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div className="relative w-72 h-6 rounded-sm overflow-hidden" style={{ background: "rgba(20,15,8,0.8)", border: "1px solid rgba(212,180,131,0.3)" }}>
      {/* Film perforations top row */}
      <div className="absolute top-0 left-0 right-0 flex justify-around items-center" style={{ height: 6, paddingTop: 1 }}>
        {holes.map(i => <div key={i} className="rounded-sm" style={{ width: 6, height: 4, background: "rgba(0,0,0,0.6)", border: "1px solid rgba(212,180,131,0.2)" }} />)}
      </div>

      {/* Gold fill */}
      <motion.div
        className="absolute inset-0 top-0"
        style={{ background: `linear-gradient(90deg, hsl(36 48% 55%) 0%, hsl(36 60% 75%) 50%, hsl(36 48% 55%) 100%)`, transformOrigin: "left", width: `${progress}%`, boxShadow: "4px 0 12px rgba(212,180,131,0.6)" }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      {/* Film perforations bottom row */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-around items-center" style={{ height: 6, paddingBottom: 1 }}>
        {holes.map(i => <div key={i} className="rounded-sm" style={{ width: 6, height: 4, background: "rgba(0,0,0,0.6)", border: "1px solid rgba(212,180,131,0.2)" }} />)}
      </div>
    </div>
  );
}

/* ─── Rotating Loading Text ─── */
function RotatingText() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % TEXTS.length), 1100);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative h-5 overflow-hidden w-64 text-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-0 text-xs font-light tracking-widest"
          style={{ color: "rgba(212,180,131,0.65)" }}
        >
          {TEXTS[idx]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

/* ─── Light Sweep Logo Reveal ─── */
function LogoReveal({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="flex flex-col items-center gap-3 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Aperture mark */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg width="52" height="52" viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="24" fill="none" stroke={GOLD} strokeWidth="1.5" />
              <circle cx="26" cy="26" r="7" fill={GOLD} />
              {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 26 + 10 * Math.cos(rad), y1 = 26 + 10 * Math.sin(rad);
                const x2 = 26 + 20 * Math.cos(rad + 0.5), y2 = 26 + 20 * Math.sin(rad + 0.5);
                const x3 = 26 + 20 * Math.cos(rad - 0.5), y3 = 26 + 20 * Math.sin(rad - 0.5);
                return <path key={i} d={`M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}Z`} fill={GOLD} opacity="0.75" />;
              })}
            </svg>
          </motion.div>

          {/* Logo text with sweep */}
          <div className="relative overflow-hidden">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-black text-4xl tracking-[0.2em] text-white"
            >
              M2 <span style={{ color: GOLD }}>STUDIOZ</span>
            </motion.h1>
            {/* Light sweep overlay */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ duration: 1.0, delay: 0.5, ease: "easeInOut" }}
              style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,245,220,0.6) 50%, transparent 100%)", width: "60%" }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-[10px] tracking-[0.5em] uppercase font-light"
            style={{ color: GOLD_LIGHT }}
          >
            Photography · Cinema
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main Loading Screen ─── */
export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("dark");
  const [progress, setProgress] = useState(0);
  const [showFocus, setShowFocus] = useState(false);
  const [blurLevel, setBlurLevel] = useState(0);
  const [shutterFlash, setShutterFlash] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const lensX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const lensY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 18);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 12);
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  useEffect(() => {
    // Phase timeline
    const t1 = setTimeout(() => setPhase("lens"), 600);
    const t2 = setTimeout(() => { setPhase("aperture"); setBlurLevel(8); setShowFocus(true); }, 1600);
    const t3 = setTimeout(() => { setBlurLevel(0); }, 2200);
    const t4 = setTimeout(() => { setShowFocus(false); setShutterFlash(true); }, 2700);
    const t5 = setTimeout(() => { setShutterFlash(false); setPhase("logo"); }, 3050);
    const t6 = setTimeout(() => setPhase("welcome"), 3900);

    // Progress bar
    const progressTimer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(progressTimer); return 100; }
        const increment = p < 70 ? 2.5 : p < 90 ? 1.2 : 0.6;
        return Math.min(p + increment, 100);
      });
    }, 50);

    const t7 = setTimeout(() => {
      setPhase("exit");
      setTimeout(onDone, 700);
    }, 5200);

    return () => { [t1, t2, t3, t4, t5, t6, t7].forEach(clearTimeout); clearInterval(progressTimer); };
  }, [onDone, mouseX, mouseY]);

  return (
    <AnimatePresence>
      <motion.div
        key="loading"
        className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
        style={{ background: "#0A0806" }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.08 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        animate={phase === "exit" ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }}
      >
        {/* Film grain overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "128px" }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)" }} />

        {/* Ambient sunlight rays */}
        <AnimatePresence>
          {["lens", "aperture", "logo", "welcome"].includes(phase) && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ background: "radial-gradient(ellipse 500px 400px at 45% 45%, rgba(212,180,131,0.07) 0%, transparent 70%)" }}
            />
          )}
        </AnimatePresence>

        {/* Floating particles */}
        <AnimatePresence>
          {["lens", "aperture", "logo", "welcome"].includes(phase) && (
            <motion.div className="absolute inset-0 pointer-events-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {Array.from({ length: 28 }, (_, i) => <Particle key={i} i={i} />)}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scene 1: Dark pulse dot */}
        <AnimatePresence>
          {phase === "dark" && (
            <motion.div
              className="absolute rounded-full"
              style={{ background: GOLD }}
              initial={{ width: 4, height: 4, opacity: 0 }}
              animate={{ width: [4, 8, 4], height: [4, 8, 4], opacity: [0, 0.9, 0.5] }}
              exit={{ width: 0, height: 0, opacity: 0 }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>

        {/* Scene 2-3: Camera Lens + blur */}
        <motion.div
          className="absolute flex items-center justify-center"
          style={{ x: lensX, y: lensY, filter: `blur(${blurLevel}px)`, transition: "filter 0.6s ease" }}
        >
          <CameraLens phase={phase} />
        </motion.div>

        {/* Focus square */}
        <FocusSquare show={showFocus} />

        {/* Focus lock ring */}
        <AnimatePresence>
          {showFocus && (
            <motion.div
              className="absolute rounded-full border pointer-events-none"
              style={{ width: 180, height: 180, borderColor: `rgba(212,180,131,0.4)`, left: "50%", top: "50%", marginLeft: -90, marginTop: -90 }}
              initial={{ scale: 1.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </AnimatePresence>

        {/* Shutter flash */}
        <AnimatePresence>
          {shutterFlash && (
            <motion.div
              className="absolute inset-0 bg-black z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.95, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, times: [0, 0.15, 0.3, 1] }}
            />
          )}
        </AnimatePresence>

        {/* Scene 4: Logo Reveal */}
        <AnimatePresence>
          {(phase === "logo" || phase === "welcome") && (
            <motion.div
              className="absolute flex flex-col items-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <LogoReveal show={true} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scene 5: Welcome + progress */}
        <AnimatePresence>
          {phase === "welcome" && (
            <motion.div
              className="absolute flex flex-col items-center gap-5"
              style={{ top: "calc(50% + 130px)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2
                className="font-light text-base tracking-[0.25em] text-center"
                style={{ color: "rgba(255,245,220,0.7)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Capturing Moments That Last Forever
              </motion.h2>

              <RotatingText />

              <div className="flex flex-col items-center gap-2">
                <FilmStrip progress={progress} />
                <div className="flex justify-between w-72">
                  <span className="text-[9px] tracking-widest" style={{ color: "rgba(212,180,131,0.35)" }}>▶ M2 STUDIOZ</span>
                  <span className="text-[9px] tracking-widest font-mono" style={{ color: "rgba(212,180,131,0.35)" }}>{Math.round(progress)}%</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom letterbox line */}
        <div className="absolute bottom-0 inset-x-0 h-[1px] opacity-20" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
        <div className="absolute top-0 inset-x-0 h-[1px] opacity-20" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />

        {/* Skip button */}
        <motion.button
          onClick={onDone}
          className="absolute bottom-8 right-8 text-[10px] tracking-[0.3em] uppercase font-light opacity-30 hover:opacity-60 transition-opacity"
          style={{ color: GOLD }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1.5 }}
        >
          Skip →
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}
