"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactCards = [
  { icon: MapPin, title: "Visit Us", lines: ["123 Smile Boulevard", "New York, NY 10001"], gradient: "from-sky-400 to-blue-500" },
  { icon: Phone, title: "Call Us", lines: ["(555) 500-1234", "(555) 500-5678"], gradient: "from-emerald-400 to-teal-500" },
  { icon: Mail, title: "Email Us", lines: ["hello@smilecraft.com", "appointments@smilecraft.com"], gradient: "from-violet-400 to-purple-500" },
  { icon: Clock, title: "Hours", lines: ["Mon–Fri: 8:00 AM – 7:00 PM", "Sat: 9:00 AM – 5:00 PM"], gradient: "from-amber-400 to-orange-500" },
];

const inputCls = "w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm bg-white focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all outline-none placeholder:text-slate-400";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border mb-4"
              style={{ background: "rgba(14,165,233,0.08)", color: "#0ea5e9", borderColor: "rgba(14,165,233,0.2)" }}>
              <Mail size={14} />
              Get In Touch
            </span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            We're Here to
            <span className="block mt-1" style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Help You Smile
            </span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed">
            Have questions? Our team responds within 1 hour during business hours.
          </motion.p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {contactCards.map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100 hover:shadow-lg hover:shadow-sky-50/60 transition-all duration-300">
              <div className={`inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br ${c.gradient} items-center justify-center shadow-md mb-4`}>
                <c.icon size={20} className="text-white" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2 text-sm">{c.title}</h4>
              {c.lines.map((l, j) => <p key={j} className="text-slate-500 text-xs leading-relaxed">{l}</p>)}
            </motion.div>
          ))}
        </div>

        {/* Form + Map */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -36 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="bg-white rounded-3xl p-7 md:p-9 shadow-xl shadow-sky-100/30 border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>
                Send Us a Message
              </h3>

              {sent ? (
                <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-8">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200/50"
                    style={{ background: "linear-gradient(135deg,#10b981,#0d9488)" }}>
                    <CheckCircle size={28} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Message Sent!</h4>
                  <p className="text-slate-500 text-sm mb-5">Thank you, {form.name}. We'll get back to you at {form.email} within 1 hour.</p>
                  <button onClick={() => { setSent(false); setForm({ name:"",email:"",phone:"",subject:"",message:"" }); }}
                    className="text-sky-600 text-sm font-semibold hover:text-sky-700 transition-colors">
                    Send another message →
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name *</label>
                      <input required type="text" value={form.name} onChange={e => set("name", e.target.value)} placeholder="John Smith" className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address *</label>
                      <input required type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="john@example.com" className={inputCls} />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number</label>
                      <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="(555) 123-4567" className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subject</label>
                      <input type="text" value={form.subject} onChange={e => set("subject", e.target.value)} placeholder="How can we help?" className={inputCls} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={e => set("message", e.target.value)}
                      placeholder="Tell us about your dental concerns or questions..."
                      className={`${inputCls} resize-none`} />
                  </div>
                  <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-white shadow-lg shadow-sky-300/40"
                    style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
                    Send Message
                    <Send size={15} />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Map + quick contact */}
          <motion.div initial={{ opacity: 0, x: 36 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-6">
            <div className="flex-1 rounded-3xl overflow-hidden shadow-xl shadow-sky-100/30 border border-slate-100 min-h-[320px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.6175570975107!2d-73.98731452342654!3d40.74844384371372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1690000000000!5m2!1sen!2sus"
                width="100%" height="100%"
                className="absolute inset-0"
                style={{ border: 0, filter: "hue-rotate(180deg) invert(92%) brightness(0.96)" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="SmileCraft Dental Clinic Location" />
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4 text-sm">Quick Contact</h4>
              <div className="grid grid-cols-2 gap-3">
                <a href="tel:+15555001234"
                  className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-sky-50 transition-colors group">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center group-hover:bg-sky-100 transition-colors flex-shrink-0">
                    <Phone size={14} className="text-sky-600" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Call Us</p>
                    <p className="text-slate-800 text-xs font-semibold">(555) 500-1234</p>
                  </div>
                </a>
                <a href="mailto:hello@smilecraft.com"
                  className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-sky-50 transition-colors group">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center group-hover:bg-sky-100 transition-colors flex-shrink-0">
                    <Mail size={14} className="text-sky-600" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Email</p>
                    <p className="text-slate-800 text-xs font-semibold">hello@smilecraft.com</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
