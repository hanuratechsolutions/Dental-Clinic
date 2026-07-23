"use client";

import { motion } from "framer-motion";
import { CheckCircle, Award, Users, TrendingUp, Heart, Zap } from "lucide-react";

const milestones = [
  { year: "2004", title: "Founded", desc: "SmileCraft opened its doors with a vision for premium dental care" },
  { year: "2010", title: "Expanded", desc: "Added 3 new specialists and cutting-edge technology" },
  { year: "2018", title: "Awarded", desc: "Recognized as City's Best Dental Clinic for 3 consecutive years" },
  { year: "2024", title: "Innovation", desc: "Launched AI-assisted diagnostics and same-day crowns" },
];

const values = [
  { icon: Heart, title: "Patient-First Care", desc: "Every decision prioritizes your comfort and wellbeing", iconBg: "bg-rose-100", iconColor: "text-rose-500" },
  { icon: Zap, title: "Cutting-Edge Tech", desc: "Laser dentistry, 3D imaging, and digital smile design", iconBg: "bg-amber-100", iconColor: "text-amber-500" },
  { icon: Users, title: "Expert Team", desc: "Board-certified specialists with 15+ years average experience", iconBg: "bg-sky-100", iconColor: "text-sky-500" },
  { icon: TrendingUp, title: "Proven Results", desc: "98% patient satisfaction with long-lasting outcomes", iconBg: "bg-emerald-100", iconColor: "text-emerald-500" },
];

const achievements = [
  "American Dental Association Member",
  "ISO 9001:2015 Certified Clinic",
  "Best Dental Practice Award 2023",
  "Advanced Implant Center Certified",
  "Invisalign Platinum Provider",
  "Pain-Free Dentistry Specialist",
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border mb-4"
              style={{ background: "rgba(14,165,233,0.08)", color: "#0ea5e9", borderColor: "rgba(14,165,233,0.2)" }}>
              <Award size={14} />
              About SmileCraft
            </span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            Where Art Meets
            <span className="block mt-1" style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Dental Science
            </span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed">
            For over 20 years, SmileCraft has been transforming smiles and changing lives with precision, artistry, and genuine care.
          </motion.p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/60">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&q=90"
                alt="SmileCraft dental clinic" className="w-full h-[480px] object-cover" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top,rgba(15,23,42,0.5) 0%,transparent 55%)" }} />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white text-lg font-bold" style={{ fontFamily: "'Playfair Display',serif" }}>
                  State-of-the-art facility
                </p>
                <p className="text-slate-300 text-sm mt-1">Fully equipped with the latest dental technology</p>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-5 top-10 bg-white rounded-2xl p-5 shadow-xl border border-slate-100 max-w-[190px]">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 shadow-md"
                style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)" }}>
                <Award size={18} className="text-white" />
              </div>
              <p className="text-slate-900 font-bold text-sm">Award Winning</p>
              <p className="text-slate-400 text-xs mt-0.5">Best Dental Clinic 2023</p>
            </motion.div>

            {/* Years badge */}
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-5 bottom-16 bg-white rounded-2xl p-4 shadow-xl border border-slate-100">
              <div className="text-3xl font-bold mb-0.5"
                style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                20+
              </div>
              <p className="text-slate-500 text-xs font-medium">Years of excellence</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
            <h3 className="text-3xl font-bold text-slate-900 mb-5 leading-tight"
              style={{ fontFamily: "'Playfair Display',serif" }}>
              Your smile deserves the{" "}
              <span style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                best care possible
              </span>
            </h3>
            <p className="text-slate-500 leading-relaxed mb-4">
              At SmileCraft, we believe every patient deserves a personalized experience. Our team of world-class specialists combines decades of expertise with the latest innovations to deliver results that exceed expectations.
            </p>
            <p className="text-slate-500 leading-relaxed mb-8">
              From your very first consultation to your final treatment, you'll be guided by compassionate professionals who genuinely care about your health and happiness.
            </p>

            {/* Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {achievements.map((item, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center gap-2.5">
                  <CheckCircle size={15} className="text-sky-500 flex-shrink-0" />
                  <span className="text-slate-600 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 16px 40px rgba(14,165,233,0.4)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white shadow-lg shadow-sky-300/40"
              style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
              Book a Consultation
            </motion.button>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {values.map((v, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100 hover:shadow-lg hover:shadow-sky-50/60 transition-all duration-300">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${v.iconBg} ${v.iconColor} mb-4`}>
                <v.icon size={22} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2 text-sm">{v.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div>
          <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center text-2xl md:text-3xl font-bold text-slate-900 mb-12"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            Our Journey of Excellence
          </motion.h3>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-200 via-sky-400 to-sky-200 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.1 }}
                  className={`flex items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="flex-1 hidden md:block" />
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-sky-400 shadow-lg shadow-sky-200/40 flex-shrink-0 z-10">
                    <span className="text-sky-600 font-bold text-xs">{m.year}</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-sky-100 transition-all duration-300">
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="md:hidden text-sky-500 font-bold text-xs bg-sky-50 px-2 py-0.5 rounded-full">{m.year}</span>
                        <span className="font-bold text-slate-900 text-sm">{m.title}</span>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
