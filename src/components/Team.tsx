"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Award, Users, ExternalLink, Share2, Mail } from "lucide-react";

const doctors = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Lead Cosmetic Dentist",
    specialty: "Smile Makeover & Veneers",
    experience: "18 yrs",
    rating: 4.9,
    reviews: 412,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=90",
    badges: ["DDS Harvard", "AACD Fellow"],
    bio: "Dr. Mitchell specializes in transformative smile makeovers, combining artistry with precision to deliver stunning, natural-looking results.",
    accentColor: "#0ea5e9",
  },
  {
    name: "Dr. James Rodriguez",
    role: "Implant Specialist",
    specialty: "Dental Implants & Surgery",
    experience: "22 yrs",
    rating: 5.0,
    reviews: 389,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=90",
    badges: ["DMD NYU", "Board Certified"],
    bio: "A pioneer in full-mouth restoration, Dr. Rodriguez has placed over 3,000 implants with a 99.8% success rate.",
    accentColor: "#10b981",
  },
  {
    name: "Dr. Emily Chen",
    role: "Orthodontist",
    specialty: "Clear Aligners & Braces",
    experience: "14 yrs",
    rating: 4.9,
    reviews: 356,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=90",
    badges: ["MS Orthodontics", "Invisalign Platinum"],
    bio: "Dr. Chen creates perfectly aligned smiles with minimal discomfort, specializing in both teen and adult orthodontic solutions.",
    accentColor: "#8b5cf6",
  },
  {
    name: "Dr. Marcus Thompson",
    role: "Pediatric Dentist",
    specialty: "Children's Dentistry",
    experience: "16 yrs",
    rating: 4.8,
    reviews: 524,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=90",
    badges: ["DDS Pediatric", "Child Friendly"],
    bio: "Dr. Thompson makes dental visits fun for kids, building healthy habits that last a lifetime through positive, gentle experiences.",
    accentColor: "#f59e0b",
  },
];

const socialIcons = [ExternalLink, Share2, Mail];

export default function Team() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="team" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border mb-4"
              style={{ background: "rgba(14,165,233,0.08)", color: "#0ea5e9", borderColor: "rgba(14,165,233,0.2)" }}
            >
              <Users size={14} />
              Our Experts
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display',serif" }}
          >
            Meet Our World-Class
            <span
              className="block mt-1"
              style={{
                background: "linear-gradient(135deg,#0ea5e9,#06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Dental Team
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed"
          >
            Our specialists bring decades of combined experience and a passion for creating beautiful, healthy smiles.
          </motion.p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-sky-100 shadow-sm hover:shadow-xl hover:shadow-sky-100/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-60">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top,rgba(15,23,42,0.65) 0%,transparent 55%)" }}
                />

                {/* Social icons - only rendered client-side to prevent hydration mismatch */}
                {mounted && (
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0">
                    {socialIcons.map((Icon, j) => (
                      <button
                        key={j}
                        suppressHydrationWarning
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:scale-110 transition-all"
                        style={{
                          background: "rgba(255,255,255,0.2)",
                          border: "1px solid rgba(255,255,255,0.3)",
                          backdropFilter: "blur(8px)",
                        }}
                      >
                        <Icon size={12} />
                      </button>
                    ))}
                  </div>
                )}

                {/* Experience badge */}
                <div
                  className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-white text-xs font-bold shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${doc.accentColor}, ${doc.accentColor}cc)` }}
                >
                  {doc.experience}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                {/* Rating */}
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={11}
                        className={j < Math.floor(doc.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}
                      />
                    ))}
                  </div>
                  <span className="text-slate-700 text-xs font-semibold">{doc.rating}</span>
                  <span className="text-slate-400 text-xs">({doc.reviews})</span>
                </div>

                <h3 className="font-bold text-slate-900 text-base mb-0.5">{doc.name}</h3>
                <p className="text-sm font-semibold mb-1" style={{ color: doc.accentColor }}>{doc.role}</p>
                <p className="text-slate-400 text-xs mb-3">{doc.specialty}</p>
                <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-3">{doc.bio}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {doc.badges.map((badge, j) => (
                    <span
                      key={j}
                      className="px-2.5 py-1 rounded-full text-xs font-medium border"
                      style={{
                        background: "rgba(14,165,233,0.07)",
                        color: "#0284c7",
                        borderColor: "rgba(14,165,233,0.18)",
                      }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg,#0f172a 0%,#0c1a35 50%,#0a2040 100%)" }}
        >
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 50%,rgba(14,165,233,0.4) 0%,transparent 55%),radial-gradient(circle at 75% 50%,rgba(6,182,212,0.3) 0%,transparent 55%)",
            }}
          />
          <div className="relative z-10">
            <Award size={36} className="text-amber-400 mx-auto mb-4" />
            <h3
              className="text-2xl md:text-3xl font-bold text-white mb-3"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              Want to Join Our Expert Team?
            </h3>
            <p className="text-slate-300 mb-6 max-w-lg mx-auto text-sm leading-relaxed">
              We're always looking for passionate dental professionals who share our commitment to excellence.
            </p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white shadow-lg shadow-sky-500/30"
              style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}
            >
              View Career Opportunities
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
