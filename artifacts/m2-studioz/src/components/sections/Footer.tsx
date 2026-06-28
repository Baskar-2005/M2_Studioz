import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { SiInstagram, SiYoutube, SiWhatsapp } from "react-icons/si";

const footerLinks = {
  Studio: ["About M2 STUDIOZ", "Our Team", "Studio Tour", "Equipment"],
  Services: ["Wedding Photography", "Maternity", "Baby Shoot", "Corporate"],
  Portfolio: ["Wedding", "Pre-Wedding", "Family", "Birthday"],
  Connect: ["Instagram", "YouTube", "WhatsApp", "Google Reviews"],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex items-center gap-4 py-6 overflow-x-auto">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 flex-shrink-0">
              <div className="w-3 h-8 rounded-sm bg-primary/20" />
              <div className="w-1 h-8 bg-primary/10" />
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-7 h-7 text-primary" />
              <span className="font-bold text-xl tracking-wider">M2 STUDIOZ</span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
              Capturing timeless memories with creativity, emotion, and cinematic storytelling. 
              Every moment deserves to be remembered.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://instagram.com"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-foreground transition-all"
                data-testid="link-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://youtube.com"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-foreground transition-all"
                data-testid="link-youtube"
              >
                <SiYoutube className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://wa.me/919876543210"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-foreground transition-all"
                data-testid="link-whatsapp"
              >
                <SiWhatsapp className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-4 text-primary">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-primary-foreground/60 text-sm hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 mt-16 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="mb-4 md:mb-0">
              <p className="text-sm font-semibold text-foreground/80 mb-2">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  data-testid="input-newsletter"
                  className="px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary"
                />
                <button
                  data-testid="button-subscribe"
                  className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Subscribe
                </button>
              </div>
            </div>
            <p className="text-primary-foreground/40 text-xs text-center">
              © 2025 M2 STUDIOZ. All rights reserved. Made with love in Mumbai.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
