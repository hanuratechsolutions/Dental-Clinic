"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Heart, ArrowUp, Star } from "lucide-react";

const footerLinks: Record<string, string[]> = {
  Services: ["Teeth Whitening", "Dental Implants", "Orthodontics", "Cosmetic Dentistry", "Root Canal", "Preventive Care"],
  Company: ["About Us", "Our Team", "Testimonials", "Blog", "Careers", "Press"],
  Support: ["Book Appointment", "Emergency Care", "Insurance Plans", "Patient Portal", "FAQ", "Contact Us"],
};

const navMap: Record<string, string> = {
  "Book Appointment": "appointment",
  "Contact Us": "contact",
  "Our Team": "team",
  "About Us": "about",
  "Testimonials": "testimonials",
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0f172a 0%,#0c1a35 50%,#0a2040 100%)" }}>
      {/* Top wave */}
      <div className="relative -mb-1">
        <svg viewBox="0 0 1440 55" fill="none" className="w-full block">
          <path d="M0 0L60 7C120 14 240 28 360 33C480 38 600 33 720 28C840 24 960 24 1080 29C1200 35 1320 46 1380 51L1440 55V0H0Z" fill="#f8fafc" />
        </svg>
      </div>

      {/* BG grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(rgba(14,165,233,1) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <button onClick={scrollToTop} className="flex items-center gap-3 mb-5 group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg,#38bdf8,#0ea5e9)" }}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                    <path d="M12 2C10.5 2 9.5 2.5 9 3C8.5 3.5 8 4.5 8 6C8 7 8.3 8.5 8.5 9.5C7 9 6 9 5 9.5C4 10 3 11 3 12.5C3 14.5 4.5 16 6 16.5C7 16.8 8.5 17 9.5 17.5C10 20 10.5 22 12 22C13.5 22 14 20 14.5 17.5C15.5 17 17 16.8 18 16.5C19.5 16 21 14.5 21 12.5C21 11 20 10 19 9.5C18 9 17 9 15.5 9.5C15.7 8.5 16 7 16 6C16 4.5 15.5 3.5 15 3C14.5 2.5 13.5 2 12 2Z" />
                  </svg>
                </div>
                <div>
                  <span className="text-white font-bold text-xl group-hover:text-sky-300 transition-colors" style={{ fontFamily: "'Playfair Display',serif" }}>
                    SmileCraft
                  </span>
                  <p className="text-sky-400 text-xs font-semibold tracking-widest uppercase">Dental Clinic</p>
                </div>
              </button>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
                Transforming smiles and changing lives for over 20 years. Premium dental care with a compassionate, expert team dedicated to your perfect smile.
              </p>

              {/* Rating */}
              <div className="flex items-center gap-3 p-4 rounded-2xl mb-6 border"
                style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}
                </div>
                <div>
                  <span className="text-white font-bold text-sm">4.9/5</span>
                  <span className="text-slate-400 text-sm ml-1">from 2,400+ reviews</span>
                </div>
              </div>

              {/* Contact info */}
              <div className="space-y-2.5">
                <a href="tel:+15555001234" className="flex items-center gap-2.5 text-slate-400 hover:text-sky-400 transition-colors text-sm">
                  <Phone size={13} className="text-sky-500 flex-shrink-0" /> (555) 500-1234
                </a>
                <a href="mailto:hello@smilecraft.com" className="flex items-center gap-2.5 text-slate-400 hover:text-sky-400 transition-colors text-sm">
                  <Mail size={13} className="text-sky-500 flex-shrink-0" /> hello@smilecraft.com
                </a>
                <div className="flex items-start gap-2.5 text-slate-400 text-sm">
                  <MapPin size={13} className="text-sky-500 flex-shrink-0 mt-0.5" /> 123 Smile Boulevard, New York, NY 10001
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links], i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i + 1) * 0.08 }}>
              <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-widest">{title}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <button
                      onClick={() => navMap[link] ? scrollTo(navMap[link]) : undefined}
                      className="text-slate-400 hover:text-sky-400 text-sm transition-colors text-left leading-relaxed">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="rounded-2xl p-6 mb-10 border"
          style={{ background: "rgba(14,165,233,0.07)", borderColor: "rgba(14,165,233,0.15)" }}>
          <div className="flex flex-col md:flex-row items-center gap-5">
            <div className="flex-1 md:text-left text-center">
              <h4 className="text-white font-bold mb-1 text-sm">Get Dental Tips & Exclusive Offers</h4>
              <p className="text-slate-400 text-xs leading-relaxed">Subscribe for dental care tips and promotional offers.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input type="email" placeholder="Enter your email"
                className="flex-1 md:w-60 px-4 py-3 rounded-xl text-sm text-white outline-none"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }} />
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="px-5 py-3 rounded-xl font-semibold text-white text-sm flex-shrink-0"
                style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
          <p className="text-slate-500 text-xs text-center md:text-left">
            © {new Date().getFullYear()} SmileCraft Dental Clinic. All rights reserved. Made with{" "}
            <Heart size={11} className="inline text-red-400 fill-red-400 mx-0.5" /> for brighter smiles.
          </p>

          {/* Socials + scroll up */}
          <div className="flex items-center gap-2">
            {["FB", "IG", "X", "YT"].map(s => (
              <button key={s}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all text-xs font-bold"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                {s}
              </button>
            ))}
            <motion.button onClick={scrollToTop} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.9 }}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white ml-2"
              style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}
              aria-label="Scroll to top">
              <ArrowUp size={13} />
            </motion.button>
          </div>

          <div className="flex gap-4 text-xs text-slate-500">
            {["Privacy Policy", "Terms of Service", "HIPAA Notice"].map(l => (
              <a key={l} href="#" className="hover:text-slate-300 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
