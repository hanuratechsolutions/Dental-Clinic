"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Zap, Heart, Clock, Award, Users } from "lucide-react";

const stats = [
  { value: 15000, suffix: "+", label: "Happy Patients", icon: Users, gradient: "from-sky-400 to-blue-500" },
  { value: 98, suffix: "%", label: "Satisfaction Rate", icon: Heart, gradient: "from-rose-400 to-pink-500" },
  { value: 20, suffix: "+", label: "Years Experience", icon: Award, gradient: "from-amber-400 to-orange-500" },
  { value: 50, suffix: "+", label: "Expert Doctors", icon: Shield, gradient: "from-emerald-400 to-teal-500" },
];

const features = [
  { icon: Zap, title: "Cutting-Edge Technology", desc: "3D imaging, laser dentistry, same-day CAD/CAM crowns, and digital smile design for precise, comfortable treatments.", gradient: "from-amber-400 to-orange-500" },
  { icon: Shield, title: "Sterilization & Safety", desc: "Hospital-grade sterilization protocols, single-use instruments, and OSHA-certified safety standards.", gradient: "from-sky-400 to-blue-500" },
  { icon: Heart, title: "Gentle, Compassionate Care", desc: "From the moment you walk in, our calming environment and empathetic team ensure a stress-free experience.", gradient: "from-rose-400 to-pink-500" },
  { icon: Clock, title: "Convenient Scheduling", desc: "Extended hours, same-day appointments, and online booking make it easy to get care on your schedule.", gradient: "from-violet-400 to-purple-500" },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = Math.ceil(target / 80);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function WhyUs() {
  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0f172a 0%,#0c1a35 50%,#0a2040 100%)" }}>
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full block">
          <path d="M0 60L60 52C120 44 240 28 360 24C480 20 600 28 720 32C840 36 960 36 1080 30C1200 24 1320 12 1380 6L1440 0V60H0Z" fill="white" />
        </svg>
      </div>

      {/* BG */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(14,165,233,1) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border mb-4"
              style={{ background: "rgba(14,165,233,0.1)", color: "#7dd3fc", borderColor: "rgba(14,165,233,0.25)" }}>
              <Award size={14} />
              Why SmileCraft
            </span>
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            Why Thousands Choose
            <span className="block mt-1"
              style={{ background: "linear-gradient(135deg,#38bdf8,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              SmileCraft
            </span>
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-lg leading-relaxed">
            We're not just a dental clinic — we're your partner in achieving the smile you deserve.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {stats.map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative rounded-2xl p-6 text-center overflow-hidden border"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div className={`inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br ${s.gradient} items-center justify-center shadow-lg mb-4`}>
                <s.icon size={22} className="text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#38bdf8,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                <AnimatedNumber target={s.value} suffix={s.suffix} />
              </div>
              <p className="text-slate-400 text-sm font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="flex gap-5 p-6 rounded-2xl border group transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
              <div className={`flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center shadow-lg`}>
                <f.icon size={22} className="text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-2 text-base group-hover:text-sky-300 transition-colors">{f.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full block">
          <path d="M0 0L60 8C120 16 240 32 360 36C480 40 600 32 720 28C840 24 960 24 1080 30C1200 36 1320 48 1380 54L1440 60V0H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
