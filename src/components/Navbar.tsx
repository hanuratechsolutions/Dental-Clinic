"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "home" },
  { label: "Services", href: "services" },
  { label: "About", href: "about" },
  { label: "Team", href: "team" },
  { label: "Testimonials", href: "testimonials" },
  { label: "Contact", href: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = [...navLinks].reverse();
      for (const link of sections) {
        const el = document.getElementById(link.href);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(link.href);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-lg shadow-sky-100/40 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button onClick={() => scrollTo("home")} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-sky-300/40"
                style={{ background: "linear-gradient(135deg, #38bdf8, #0ea5e9)" }}>
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                  <path d="M12 2C10.5 2 9.5 2.5 9 3C8.5 3.5 8 4.5 8 6C8 7 8.3 8.5 8.5 9.5C7 9 6 9 5 9.5C4 10 3 11 3 12.5C3 14.5 4.5 16 6 16.5C7 16.8 8.5 17 9.5 17.5C10 20 10.5 22 12 22C13.5 22 14 20 14.5 17.5C15.5 17 17 16.8 18 16.5C19.5 16 21 14.5 21 12.5C21 11 20 10 19 9.5C18 9 17 9 15.5 9.5C15.7 8.5 16 7 16 6C16 4.5 15.5 3.5 15 3C14.5 2.5 13.5 2 12 2Z" />
                </svg>
              </div>
              <div>
                <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? "text-slate-900" : "text-white"}`}
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  SmileCraft
                </span>
                <p className={`text-xs font-semibold tracking-widest uppercase transition-colors duration-300 ${scrolled ? "text-sky-500" : "text-sky-300"}`}>
                  Dental Clinic
                </p>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    active === link.href
                      ? scrolled ? "text-sky-600 bg-sky-50" : "text-white bg-white/10"
                      : scrolled ? "text-slate-600 hover:text-sky-600 hover:bg-sky-50" : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="flex items-center gap-3">
              <a href="tel:+15555001234"
                className={`hidden md:flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${scrolled ? "text-slate-600 hover:text-sky-600" : "text-white/80 hover:text-white"}`}>
                <Phone size={14} />
                <span>(555) 500-1234</span>
              </a>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollTo("appointment")}
                className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white shadow-lg shadow-sky-400/30 transition-all"
                style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)" }}
              >
                Book Appointment
              </motion.button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 rounded-xl transition-colors ${scrolled ? "text-slate-700 hover:bg-sky-50" : "text-white hover:bg-white/10"}`}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-80 z-40 bg-white shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                  <span className="font-bold text-slate-900 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                    SmileCraft
                  </span>
                  <button onClick={() => setIsOpen(false)} className="p-2 rounded-xl text-slate-500 hover:bg-slate-100">
                    <X size={20} />
                  </button>
                </div>
                <nav className="flex-1 px-4 py-6 space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.button
                      key={link.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => scrollTo(link.href)}
                      className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                        active === link.href ? "bg-sky-50 text-sky-600" : "text-slate-700 hover:bg-slate-50 hover:text-sky-600"
                      }`}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </nav>
                <div className="p-5 border-t border-slate-100 space-y-3">
                  <a href="tel:+15555001234"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-colors text-sm font-medium">
                    <Phone size={15} className="text-sky-500" />
                    (555) 500-1234
                  </a>
                  <button
                    onClick={() => scrollTo("appointment")}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white shadow-lg shadow-sky-300/40"
                    style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)" }}
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
