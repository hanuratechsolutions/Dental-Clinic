"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";

const testimonials = [
  {
    name: "Jennifer Adams",
    role: "Marketing Director",
    location: "New York, NY",
    rating: 5,
    text: "SmileCraft completely transformed my smile! After years of being self-conscious about my teeth, Dr. Mitchell created veneers that look so natural — my friends couldn't believe they weren't real. The whole experience was luxurious and stress-free.",
    treatment: "Porcelain Veneers",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&q=80",
    before: "Chipped, discolored teeth",
    after: "Perfect, radiant smile",
  },
  {
    name: "Robert Chen",
    role: "Software Engineer",
    location: "San Francisco, CA",
    rating: 5,
    text: "I was terrified of dentists for 10 years. SmileCraft changed everything. The team was incredibly patient, explained every step, and the painless treatment was a game changer. I actually look forward to my appointments now!",
    treatment: "Dental Implants",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    before: "Missing 3 teeth",
    after: "Full, confident smile",
  },
  {
    name: "Maria Santos",
    role: "School Teacher",
    location: "Chicago, IL",
    rating: 5,
    text: "The Invisalign treatment at SmileCraft was seamless. Dr. Chen mapped out my entire treatment in 3D before we even started. My teeth are perfectly straight now and nobody knew I was wearing aligners!",
    treatment: "Invisalign Clear Aligners",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    before: "Crowded, crooked teeth",
    after: "Straight, aligned smile",
  },
  {
    name: "David Park",
    role: "Business Owner",
    location: "Los Angeles, CA",
    rating: 5,
    text: "As a business owner, first impressions matter. SmileCraft gave me the smile that matches my confidence. The teeth whitening combined with composite bonding delivered results beyond what I imagined. Worth every penny!",
    treatment: "Whitening + Bonding",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    before: "Stained, uneven teeth",
    after: "Bright, even smile",
  },
  {
    name: "Sophie Williams",
    role: "Nurse Practitioner",
    location: "Boston, MA",
    rating: 5,
    text: "Being a healthcare professional, I have high standards. SmileCraft exceeded them all. The clinic is immaculate, the technology is cutting-edge, and the entire team demonstrates exceptional skill and genuine care.",
    treatment: "Full Smile Makeover",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    before: "Multiple dental issues",
    after: "Complete transformation",
  },
];

const statsRow = [
  { value: "15,000+", label: "Patients Treated" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "2,400+", label: "5-Star Reviews" },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg,#0f172a 0%,#0c1a35 50%,#0a2040 100%)" }}>
      {/* BG grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(14,165,233,1) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border mb-4"
              style={{ background: "rgba(14,165,233,0.1)", color: "#7dd3fc", borderColor: "rgba(14,165,233,0.25)" }}>
              <MessageSquare size={14} />
              Patient Stories
            </span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            Real Smiles,{" "}
            <span style={{ background: "linear-gradient(135deg,#38bdf8,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Real Stories
            </span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-lg leading-relaxed">
            Thousands of patients have trusted SmileCraft to transform their smiles.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {statsRow.map((s, i) => (
            <div key={i} className="text-center p-5 rounded-2xl border"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div className="text-2xl md:text-3xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#38bdf8,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {s.value}
              </div>
              <div className="text-slate-400 text-sm">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Carousel */}
        <div className="mb-6">
          <AnimatePresence mode="wait">
            <motion.div key={active}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}
              className="rounded-3xl p-7 md:p-10 relative overflow-hidden border"
              style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}>
              {/* Big quote */}
              <Quote size={56} className="absolute top-6 right-6 text-sky-400 opacity-10" />

              <div className="grid md:grid-cols-3 gap-8 items-start">
                {/* Patient info */}
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-shrink-0">
                      <img src={testimonials[active].image} alt={testimonials[active].name}
                        className="w-14 h-14 rounded-2xl object-cover" />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-900" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{testimonials[active].name}</h4>
                      <p className="text-slate-400 text-xs">{testimonials[active].role}</p>
                      <p className="text-sky-400 text-xs">{testimonials[active].location}</p>
                    </div>
                  </div>

                  <div className="flex gap-0.5 mb-5">
                    {[...Array(testimonials[active].rating)].map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <div className="rounded-xl p-4 mb-4 border"
                    style={{ background: "rgba(14,165,233,0.08)", borderColor: "rgba(14,165,233,0.15)" }}>
                    <p className="text-sky-400 text-xs font-semibold mb-1.5 uppercase tracking-wide">Treatment</p>
                    <p className="text-white text-sm font-semibold">{testimonials[active].treatment}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-rose-400 text-xs font-bold mt-0.5 flex-shrink-0">BEFORE</span>
                      <span className="text-slate-400 text-xs">{testimonials[active].before}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-400 text-xs font-bold mt-0.5 flex-shrink-0">AFTER</span>
                      <span className="text-slate-300 text-xs">{testimonials[active].after}</span>
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="md:col-span-2 flex flex-col justify-between h-full">
                  <blockquote className="text-slate-200 text-lg md:text-xl leading-relaxed italic"
                    style={{ fontFamily: "'Playfair Display',serif" }}>
                    <Quote size={18} className="text-sky-400 inline mr-2 -mt-1 flex-shrink-0" />
                    {testimonials[active].text}
                  </blockquote>

                  {/* Nav */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                    <div className="flex gap-2">
                      {testimonials.map((_, i) => (
                        <button key={i} onClick={() => setActive(i)}
                          className={`rounded-full transition-all duration-300 ${i === active ? "w-7 h-2 bg-sky-400" : "w-2 h-2 bg-slate-600 hover:bg-slate-400"}`} />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={prev}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white border"
                        style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)" }}>
                        <ChevronLeft size={16} />
                      </motion.button>
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={next}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                        style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
                        <ChevronRight size={16} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnail strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {testimonials.map((t, i) => (
            <motion.button key={i} onClick={() => setActive(i)} whileHover={{ scale: 1.02 }}
              className={`flex items-center gap-2.5 p-3 rounded-2xl text-left transition-all duration-300 border ${i === active ? "border-sky-400" : "border-transparent"}`}
              style={{ background: i === active ? "rgba(14,165,233,0.1)" : "rgba(255,255,255,0.03)" }}>
              <img src={t.image} alt={t.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-white text-xs font-semibold truncate">{t.name.split(" ")[0]}</p>
                <div className="flex gap-0.5 mt-0.5">
                  {[...Array(5)].map((_, j) => <Star key={j} size={7} className="fill-amber-400 text-amber-400" />)}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
