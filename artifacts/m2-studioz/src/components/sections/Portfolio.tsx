import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const categories = ["All", "Wedding", "Pre Wedding", "Maternity", "Baby", "Family", "Birthday", "Corporate"];

const portfolioItems = [
  { id: 1, category: "Wedding", title: "Golden Hour Wedding", location: "Mumbai", image: "/images/portfolio-1.png", span: "row-span-2" },
  { id: 2, category: "Pre Wedding", title: "Romantic Escape", location: "Goa", image: "/images/portfolio-2.png", span: "row-span-2" },
  { id: 3, category: "Family", title: "Family Portraits", location: "Pune", image: "/images/portfolio-5.png", span: "row-span-1" },
  { id: 4, category: "Maternity", title: "Awaiting You", location: "Mumbai", image: "/images/portfolio-3.png", span: "row-span-2" },
  { id: 5, category: "Baby", title: "Hello, World", location: "Studio", image: "/images/portfolio-4.png", span: "row-span-2" },
  { id: 6, category: "Birthday", title: "Celebrate Life", location: "Mumbai", image: "/images/portfolio-6.png", span: "row-span-1" },
];

function PortfolioCard({ item, index }: { item: typeof portfolioItems[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.id === 1 || item.id === 3 || item.id === 6 ? "md:row-span-2" : ""}`}
      data-testid={`portfolio-card-${item.id}`}
    >
      <div className="relative w-full h-64 md:h-full min-h-[260px] overflow-hidden">
        <motion.img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        >
          <div className="text-center text-white">
            <p className="text-sm font-medium text-primary mb-1 tracking-widest uppercase">{item.category}</p>
            <h3 className="text-xl font-bold mb-1">{item.title}</h3>
            <p className="text-sm text-white/70 mb-4">{item.location}</p>
            <button className="bg-primary/90 backdrop-blur-sm text-primary-foreground px-5 py-2 rounded-full text-sm font-medium hover:bg-primary transition-colors">
              View Story
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const filtered = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4">Our Work</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">Stories We've Told</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Each photograph is a chapter. Each session is a story. Browse our collection of timeless memories.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-testid={`filter-${cat}`}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(212,180,131,0.3)]"
                  : "bg-card text-foreground/70 hover:bg-secondary hover:text-foreground border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:grid-rows-[300px_300px]" style={{ gridAutoRows: "300px" }}>
          <AnimatePresence>
            {filtered.map((item, i) => (
              <PortfolioCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="flex items-center justify-center gap-4 my-8">
            {[...Array(7)].map((_, i) => (
              <div key={i} className={`${i % 2 === 0 ? "w-6 h-6 rounded-sm" : "w-1 h-6"} bg-primary/30`} />
            ))}
          </div>
          <button
            data-testid="button-view-all"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(212,180,131,0.4)] transition-all hover:scale-105 active:scale-95"
          >
            View Full Portfolio
          </button>
        </motion.div>
      </div>
    </section>
  );
}
