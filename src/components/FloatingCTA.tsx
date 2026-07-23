"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, X, Calendar } from "lucide-react";

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
        >
          {/* Actions */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-2"
              >
                <a
                  href="tel:+15555001234"
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-white text-sm font-semibold shadow-lg"
                  style={{ background: "linear-gradient(135deg, #10b981, #0d9488)" }}
                  onClick={() => setOpen(false)}
                >
                  <Phone size={16} />
                  Call Us Now
                </a>
                <button
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-white text-sm font-semibold shadow-lg"
                  style={{ background: "linear-gradient(135deg, #8b5cf6, #7c3aed)" }}
                  onClick={() => {
                    setOpen(false);
                    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Calendar size={16} />
                  Book Appointment
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main button */}
          <motion.button
            onClick={() => setOpen(!open)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl shadow-sky-400/40"
            style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)" }}
          >
            {/* Pulse ring */}
            {!open && (
              <motion.div
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-sky-400"
              />
            )}
            {open ? <X size={20} /> : <MessageCircle size={22} />}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
