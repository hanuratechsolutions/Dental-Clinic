"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronDown, Play, Shield, Award, Clock } from "lucide-react";

type Particle = { left: string; top: string; width: string; height: string; bg: string; dur: number; delay: number };

const stats = [
  { value: "15K+", label: "Happy Patients" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "20+", label: "Years Experience" },
  { value: "50+", label: "Expert Doctors" },
];

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      [...Array(18)].map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${2 + Math.random() * 3}px`,
        height: `${2 + Math.random() * 3}px`,
        bg: `rgba(14,165,233,${(0.2 + Math.random() * 0.4).toFixed(2)})`,
        dur: 4 + Math.random() * 4,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0f172a 0%,#0c1a35 40%,#0a2040 70%,#0d2347 100%)" }}
    >
      {/* BG decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(14,165,233,0.25) 0%,transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(6,182,212,0.2) 0%,transparent 70%)" }}
        />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(rgba(14,165,233,1) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -24, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
            className="absolute rounded-full"
            style={{ left: p.left, top: p.top, width: p.width, height: p.height, background: p.bg }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20 lg:pt-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            {/* Badge */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
              style={{ background: "rgba(14,165,233,0.1)", borderColor: "rgba(14,165,233,0.3)" }}>
              <div className="flex -space-x-1">
                {["#0ea5e9","#06b6d4","#0284c7"].map((c, i) => (
                  <div key={i} className="w-5 h-5 rounded-full border-2 border-slate-800" style={{ background: c }} />
                ))}
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={9} className="fill-amber-400 text-amber-400" />)}
              </div>
              <span className="text-sky-300 text-xs font-semibold">Trusted by 15,000+ patients</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6"
              style={{ fontFamily: "'Playfair Display',serif" }}>
              <span className="text-white">Your Perfect</span>
              <br />
              <span style={{ background: "linear-gradient(135deg,#38bdf8,#22d3ee,#818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Smile Starts
              </span>
              <br />
              <span className="text-white">Here</span>
            </motion.h1>

            {/* Description */}
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg">
              Experience premium dental care with cutting-edge technology and a compassionate team. From routine cleanings to complete smile makeovers.
            </motion.p>

            {/* Feature pills */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-2 mb-8">
              {[
                { icon: Shield, text: "100% Safe & Sterilized" },
                { icon: Award, text: "Award Winning Care" },
                { icon: Clock, text: "Same Day Appointments" },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium text-slate-300 border"
                  style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}>
                  <b.icon size={12} className="text-sky-400" />
                  {b.text}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 20px 40px rgba(14,165,233,0.5)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-base"
                style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)", boxShadow: "0 10px 30px rgba(14,165,233,0.35)" }}>
                Book Free Consultation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-white text-base border"
                style={{ background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)" }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
                  <Play size={12} className="text-white fill-white ml-0.5" />
                </div>
                Watch Our Story
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-4 gap-6 pt-8 border-t border-white/10">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold mb-1"
                    style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#38bdf8,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    {s.value}
                  </div>
                  <div className="text-slate-400 text-xs font-medium">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.3 }}
            className="relative hidden lg:block">
            {/* Rotating ring */}
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-24px] rounded-full opacity-20"
              style={{ background: "conic-gradient(from 0deg,#0ea5e9,#06b6d4,transparent,#0ea5e9)" }} />

            {/* Main card */}
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-3xl overflow-hidden border"
              style={{ background: "linear-gradient(135deg,rgba(14,165,233,0.12),rgba(6,182,212,0.08))", borderColor: "rgba(14,165,233,0.2)" }}>
              <div className="aspect-[4/5] relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=90"
                  alt="Premium dental care"
                  className="w-full h-full object-cover" />
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top,rgba(15,23,42,0.7) 0%,transparent 50%)" }} />
              </div>
            </motion.div>

            {/* Floating cards */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute -left-10 top-1/4 p-4 rounded-2xl shadow-xl border"
              style={{ background: "rgba(15,23,42,0.88)", backdropFilter: "blur(20px)", borderColor: "rgba(14,165,233,0.2)" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg,#10b981,#0d9488)" }}>
                  <Shield size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-white text-xs font-bold">Painless Treatment</p>
                  <p className="text-slate-400 text-xs">Advanced technology</p>
                </div>
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="absolute -right-10 top-1/2 p-4 rounded-2xl shadow-xl border"
              style={{ background: "rgba(15,23,42,0.88)", backdropFilter: "blur(20px)", borderColor: "rgba(14,165,233,0.2)" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)" }}>
                  <Award size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-white text-xs font-bold">Top Rated</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} size={9} className="fill-amber-400 text-amber-400" />)}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-5 py-3 rounded-2xl shadow-xl border"
              style={{ background: "rgba(15,23,42,0.92)", backdropFilter: "blur(20px)", borderColor: "rgba(14,165,233,0.2)" }}>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping opacity-60" />
                </div>
                <span className="text-white text-xs font-semibold">Now accepting new patients</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}>
        <span className="text-slate-400 text-xs font-medium tracking-widest uppercase">Scroll to explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={18} className="text-sky-400" />
        </motion.div>
      </motion.div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 70" fill="none" className="w-full block">
          <path d="M0 70L60 63C120 56 240 42 360 38C480 34 600 42 720 46C840 50 960 50 1080 44C1200 38 1320 26 1380 20L1440 14V70H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
