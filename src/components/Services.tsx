"use client";

import { motion } from "framer-motion";
import { Sparkles, Smile, Shield, Zap, Activity, Eye, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    description: "Achieve a dazzling, bright smile with professional whitening treatments. Up to 8 shades whiter in just one session.",
    features: ["In-office & take-home kits", "LED light technology", "Lasting 2+ years"],
    gradient: "from-amber-400 to-orange-500",
    hoverBg: "rgba(251,191,36,0.07)",
    hoverBorder: "rgba(251,191,36,0.25)",
  },
  {
    icon: Smile,
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, bonding, and complete makeovers tailored to your unique facial structure.",
    features: ["Porcelain veneers", "Dental bonding", "Full smile makeover"],
    gradient: "from-sky-400 to-blue-500",
    hoverBg: "rgba(14,165,233,0.07)",
    hoverBorder: "rgba(14,165,233,0.25)",
  },
  {
    icon: Shield,
    title: "Dental Implants",
    description: "Permanent tooth replacement that looks, feels, and functions exactly like natural teeth. Lifetime guarantee.",
    features: ["Titanium implants", "Same-day procedure", "Lifetime warranty"],
    gradient: "from-emerald-400 to-teal-500",
    hoverBg: "rgba(52,211,153,0.07)",
    hoverBorder: "rgba(52,211,153,0.25)",
  },
  {
    icon: Zap,
    title: "Orthodontics",
    description: "Straighten your teeth discreetly with clear aligners or traditional braces for a perfectly aligned smile.",
    features: ["Clear aligners", "Traditional braces", "Retainers"],
    gradient: "from-violet-400 to-purple-500",
    hoverBg: "rgba(139,92,246,0.07)",
    hoverBorder: "rgba(139,92,246,0.25)",
  },
  {
    icon: Activity,
    title: "Root Canal Treatment",
    description: "Painless, efficient root canal therapy using rotary instruments and advanced anesthetic techniques.",
    features: ["Painless procedure", "Same-day completion", "High success rate"],
    gradient: "from-rose-400 to-pink-500",
    hoverBg: "rgba(251,113,133,0.07)",
    hoverBorder: "rgba(251,113,133,0.25)",
  },
  {
    icon: Eye,
    title: "Preventive Care",
    description: "Regular check-ups, cleanings, and digital X-rays to keep your smile healthy and catch issues early.",
    features: ["Digital X-rays", "Deep cleaning", "Fluoride treatment"],
    gradient: "from-cyan-400 to-sky-500",
    hoverBg: "rgba(34,211,238,0.07)",
    hoverBorder: "rgba(34,211,238,0.25)",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(14,165,233,0.06) 0%,transparent 70%)" }} />
        <div className="absolute -bottom-32 left-0 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(6,182,212,0.05) 0%,transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border mb-4"
              style={{ background: "rgba(14,165,233,0.08)", color: "#0ea5e9", borderColor: "rgba(14,165,233,0.2)" }}>
              <Sparkles size={14} />
              Our Services
            </span>
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            Comprehensive Dental
            <span className="block mt-1"
              style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Care Solutions
            </span>
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed">
            From routine cleanings to complete smile transformations — we offer the full spectrum of dental services with the latest technology.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl p-7 bg-white border border-slate-100 overflow-hidden cursor-pointer"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "box-shadow 0.3s ease, transform 0.3s ease" }}
            >
              {/* Hover bg */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: s.hoverBg }} />
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `inset 0 0 0 1.5px ${s.hoverBorder}` }} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} shadow-lg mb-5`}>
                  <s.icon size={24} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-700 transition-colors duration-200">
                  {s.title}
                </h3>

                {/* Desc */}
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{s.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {s.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle size={14} className="text-sky-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <div className="flex items-center gap-1.5 text-sky-600 text-sm font-semibold group-hover:gap-2.5 transition-all duration-200">
                  <span>Learn more</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mt-14">
          <p className="text-slate-500 mb-5 text-sm">
            Not sure which service you need?{" "}
            <span className="text-sky-600 font-semibold">We offer free consultations.</span>
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 20px 40px rgba(14,165,233,0.35)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-white text-base shadow-lg shadow-sky-300/40"
            style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
            Schedule a Free Consultation
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
