import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Services", href: "#services" },
  { name: "Journey", href: "#journey" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

function ApertureLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" stroke="hsl(36 48% 67%)" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="5" fill="hsl(36 48% 67%)" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 18 + 7 * Math.cos(rad);
        const y1 = 18 + 7 * Math.sin(rad);
        const x2 = 18 + 14 * Math.cos(rad + 0.5);
        const y2 = 18 + 14 * Math.sin(rad + 0.5);
        const x3 = 18 + 14 * Math.cos(rad - 0.5);
        const y3 = 18 + 14 * Math.sin(rad - 0.5);
        return (
          <path
            key={i}
            d={`M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} Z`}
            fill="hsl(36 48% 67%)"
            opacity="0.7"
          />
        );
      })}
    </svg>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      setLocation(href);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-5"
      >
        <motion.div
          animate={isScrolled
            ? { paddingLeft: 24, paddingRight: 24, paddingTop: 10, paddingBottom: 10 }
            : { paddingLeft: 0, paddingRight: 0, paddingTop: 0, paddingBottom: 0 }
          }
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`flex items-center justify-between w-full max-w-6xl transition-all duration-500 ${
            isScrolled
              ? "rounded-2xl border shadow-[0_8px_32px_rgba(0,0,0,0.10)]"
              : ""
          }`}
          style={isScrolled
            ? { paddingLeft: 24, paddingRight: 24, paddingTop: 12, paddingBottom: 12, background: "rgba(253,248,240,0.92)", backdropFilter: "blur(20px)", borderColor: "rgba(212,180,131,0.2)" }
            : {}}
        >
          <button
            onClick={() => handleNavClick("/")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <motion.div whileHover={{ rotate: 30 }} transition={{ duration: 0.4, ease: "easeOut" }}>
              <ApertureLogo />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span
                className="font-black text-lg tracking-[0.12em] leading-none transition-colors duration-500"
                style={{ color: isScrolled ? "hsl(0 0% 18%)" : "white", textShadow: isScrolled ? "none" : "0 2px 12px rgba(0,0,0,0.3)" }}
              >
                M2 <span style={{ color: "hsl(36 48% 57%)" }}>STUDIOZ</span>
              </span>
              <span
                className="text-[9px] tracking-[0.4em] uppercase font-light mt-0.5 transition-colors duration-500"
                style={{ color: isScrolled ? "hsl(26 18% 55%)" : "rgba(255,255,255,0.45)" }}
              >
                Photography · Cinema
              </span>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => { setActiveSection(link.name); handleNavClick(link.href); }}
                className="relative text-sm font-medium transition-colors duration-300 group"
                style={{ color: isScrolled ? "hsl(0 0% 28%)" : "rgba(255,255,255,0.8)" }}
              >
                {link.name}
                <motion.span
                  className="absolute -bottom-1 left-0 h-[1.5px] rounded-full"
                  style={{ background: "hsl(36 48% 57%)" }}
                  animate={{ width: activeSection === link.name ? "100%" : "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleNavClick("#book")}
              className="relative overflow-hidden px-5 py-2.5 rounded-xl text-sm font-semibold text-foreground transition-all"
              style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 56% 60%))" }}
            >
              <span className="relative z-10">Book a Shoot</span>
            </motion.button>
          </div>

          <button
            className="md:hidden p-2 transition-colors duration-300"
            style={{ color: isScrolled ? "hsl(0 0% 18%)" : "white" }}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </motion.div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center"
            style={{
              background: "rgba(253, 248, 240, 0.75)",
              backdropFilter: "blur(28px) saturate(1.6)",
              WebkitBackdropFilter: "blur(28px) saturate(1.6)",
            }}
          >
            {/* Subtle inner border glow */}
            <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 120px rgba(212,180,131,0.08)" }} />

            {/* Decorative gold lines top & bottom */}
            <div className="absolute top-0 inset-x-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, rgba(212,180,131,0.5), transparent)" }} />
            <div className="absolute bottom-0 inset-x-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, rgba(212,180,131,0.5), transparent)" }} />

            {/* Close button */}
            <button
              className="absolute top-7 right-7 p-2 rounded-full transition-colors"
              style={{ color: "hsl(0 0% 28%)" }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-7 h-7" />
            </button>

            {/* Logo mark in background */}
            <div className="absolute opacity-[0.04] pointer-events-none select-none">
              <svg width="220" height="220" viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="24" fill="none" stroke="hsl(36 48% 57%)" strokeWidth="1.5" />
                <circle cx="26" cy="26" r="7" fill="hsl(36 48% 57%)" />
                {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 26 + 10 * Math.cos(rad), y1 = 26 + 10 * Math.sin(rad);
                  const x2 = 26 + 20 * Math.cos(rad + 0.5), y2 = 26 + 20 * Math.sin(rad + 0.5);
                  const x3 = 26 + 20 * Math.cos(rad - 0.5), y3 = 26 + 20 * Math.sin(rad - 0.5);
                  return <path key={i} d={`M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}Z`} fill="hsl(36 48% 57%)" />;
                })}
              </svg>
            </div>

            <div className="flex flex-col items-center gap-5 relative z-10">
              {/* Studio name */}
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 0.45, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-[10px] tracking-[0.5em] uppercase font-light mb-2"
                style={{ color: "hsl(26 18% 55%)" }}
              >
                M2 Studioz
              </motion.p>

              {navLinks.map((link, i) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNavClick(link.href)}
                  className="relative text-3xl font-bold transition-colors group"
                  style={{ color: "hsl(0 0% 20%)" }}
                >
                  <span className="group-hover:opacity-0 transition-opacity duration-200">{link.name}</span>
                  <span
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-bold"
                    style={{ color: "hsl(36 48% 57%)" }}
                  >
                    {link.name}
                  </span>
                </motion.button>
              ))}

              {/* Thin gold divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="w-12 h-[1px] my-1"
                style={{ background: "hsl(36 48% 67%)" }}
              />

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + navLinks.length * 0.07 }}
                onClick={() => handleNavClick("#book")}
                className="px-10 py-3.5 rounded-xl font-bold text-foreground text-base shadow-lg"
                style={{ background: "linear-gradient(135deg, hsl(36 48% 72%), hsl(32 56% 60%))", boxShadow: "0 4px 24px rgba(212,180,131,0.35)" }}
              >
                Book a Shoot
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
