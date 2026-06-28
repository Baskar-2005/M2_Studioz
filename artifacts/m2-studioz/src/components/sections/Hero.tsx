import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const headline = "Every Moment Deserves To Be Remembered.";
  const words = headline.split(" ");

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Background Image with Parallax & Zoom */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="/images/hero-bg.png" 
          alt="Cinematic Wedding Photography" 
          className="w-full h-full object-cover opacity-80"
        />
      </motion.div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              y: Math.random() * 1000, 
              x: Math.random() * window.innerWidth 
            }}
            animate={{ 
              opacity: [0, 0.8, 0],
              y: -100,
              x: `calc(${Math.random() * 100}vw - 50vw)`
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
            className="absolute w-1 h-1 bg-primary rounded-full blur-[1px]"
          />
        ))}
      </div>

      {/* Lens Flare Effect following cursor */}
      <motion.div
        animate={{
          x: mousePos.x - 150,
          y: mousePos.y - 150,
        }}
        transition={{ type: "spring", damping: 50, stiffness: 200, mass: 0.5 }}
        className="absolute z-10 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen"
      />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 flex flex-col items-center text-center mt-20">
        <div className="overflow-hidden mb-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white flex flex-wrap justify-center gap-x-4 max-w-6xl leading-tight">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-lg md:text-xl text-white/80 max-w-3xl mb-12 font-light"
        >
          Capturing weddings, engagements, maternity, newborns, family portraits, and life's most precious memories with creativity, emotion, and timeless storytelling.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg w-full sm:w-auto shadow-[0_0_30px_rgba(212,180,131,0.3)] hover:shadow-[0_0_40px_rgba(212,180,131,0.5)] transition-shadow"
          >
            Book Your Shoot
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-medium text-lg w-full sm:w-auto hover:bg-white/20 transition-colors"
          >
            View Portfolio
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 text-white font-medium text-lg px-6 py-4 group"
          >
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
              <Play className="w-5 h-5 ml-1" />
            </div>
            Watch Showreel
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-10 left-0 right-0 z-20 px-4"
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Rating", value: "4.7" },
              { label: "Happy Clients", value: "330+" },
              { label: "Wedding Films", value: "Cinematic" },
              { label: "Memories", value: "Timeless" }
            ].map((stat, i) => (
              <div key={i} className="glass-card glass-card-hover rounded-2xl p-4 md:p-6 text-center text-white border-white/10 bg-white/10 backdrop-blur-xl">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm md:text-base opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
