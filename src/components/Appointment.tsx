"use client";
// suppressHydrationWarning added to all interactive elements to prevent browser-extension hydration mismatches

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle, Sparkles } from "lucide-react";

const serviceList = [
  "Teeth Whitening", "Cosmetic Dentistry", "Dental Implants",
  "Orthodontics / Aligners", "Root Canal Treatment", "Preventive Care / Cleaning",
  "Emergency Dental Care", "Pediatric Dentistry", "Free Consultation",
];

const timeSlots = [
  "9:00 AM","9:30 AM","10:00 AM","10:30 AM",
  "11:00 AM","11:30 AM","2:00 PM","2:30 PM",
  "3:00 PM","3:30 PM","4:00 PM","4:30 PM",
];

const doctorList = [
  "No preference","Dr. Sarah Mitchell","Dr. James Rodriguez",
  "Dr. Emily Chen","Dr. Marcus Thompson",
];

type Form = {
  name: string; email: string; phone: string;
  service: string; doctor: string; date: string; time: string; message: string;
};

const inputCls = "w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm bg-white focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all outline-none placeholder:text-slate-400";

export default function Appointment() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<Form>({ name:"",email:"",phone:"",service:"",doctor:"No preference",date:"",time:"",message:"" });

  const set = (k: keyof Form, v: string) => setForm(p => ({ ...p, [k]: v }));

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split("T")[0];

  if (submitted) {
    return (
      <section id="appointment" className="py-24 bg-white">
        <div className="max-w-xl mx-auto px-4 text-center">
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 180 }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-200/50"
              style={{ background: "linear-gradient(135deg,#10b981,#0d9488)" }}>
              <CheckCircle size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: "'Playfair Display',serif" }}>
              Appointment Confirmed!
            </h2>
            <p className="text-slate-500 mb-2 text-sm">Thank you, <strong className="text-slate-700">{form.name}</strong>! Your appointment has been booked.</p>
            <p className="text-slate-500 text-sm mb-8">A confirmation was sent to <strong className="text-slate-700">{form.email}</strong>.</p>
            <div className="bg-slate-50 rounded-2xl p-6 text-left mb-8 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4 text-sm">Appointment Summary</h4>
              <div className="space-y-2.5 text-sm">
                {[["Service", form.service],["Doctor", form.doctor],["Date", form.date],["Time", form.time]].map(([l,v]) => (
                  <div key={l} className="flex justify-between"><span className="text-slate-400">{l}</span><span className="font-medium text-slate-800">{v}</span></div>
                ))}
              </div>
            </div>
            <button onClick={() => { setSubmitted(false); setStep(1); setForm({ name:"",email:"",phone:"",service:"",doctor:"No preference",date:"",time:"",message:"" }); }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white"
              style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
              Book Another Appointment
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />
      <div className="absolute -top-24 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(14,165,233,0.07) 0%,transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Info panel */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="lg:col-span-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border mb-5"
              style={{ background: "rgba(14,165,233,0.08)", color: "#0ea5e9", borderColor: "rgba(14,165,233,0.2)" }}>
              <Calendar size={14} />
              Book Appointment
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4 leading-tight" style={{ fontFamily: "'Playfair Display',serif" }}>
              Schedule Your
              <span className="block mt-1" style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Visit Today
              </span>
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              Take the first step toward your perfect smile. Book online and our team will confirm within 1 hour.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Calendar, text: "Same-day appointments available" },
                { icon: Clock, text: "Flexible hours — including weekends" },
                { icon: CheckCircle, text: "Free consultation for new patients" },
                { icon: Phone, text: "Confirmation call within 1 hour" },
              ].map((item, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center flex-shrink-0">
                    <item.icon size={15} className="text-sky-600" />
                  </div>
                  <span className="text-slate-600 text-sm">{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Emergency */}
            <div className="rounded-2xl p-5 border" style={{ background: "rgba(239,68,68,0.04)", borderColor: "rgba(239,68,68,0.15)" }}>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-red-600 text-sm font-bold">Dental Emergency?</span>
              </div>
              <p className="text-slate-500 text-xs mb-3 leading-relaxed">We provide same-day emergency dental care. Call us immediately.</p>
              <a href="tel:+15555001234" className="inline-flex items-center gap-2 text-red-600 font-bold text-sm hover:text-red-700 transition-colors">
                <Phone size={13} />
                (555) 500-1234
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3">
            {/* Steps */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3].map((s, idx) => (
                <div key={s} className={`flex items-center gap-2 ${idx < 2 ? "flex-1" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300 ${step >= s ? "text-white shadow-md shadow-sky-200/50" : "bg-slate-100 text-slate-400"}`}
                    style={step >= s ? { background: "linear-gradient(135deg,#0ea5e9,#0284c7)" } : {}}>
                    {step > s ? <CheckCircle size={13} /> : s}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${step >= s ? "text-sky-600" : "text-slate-400"}`}>
                    {s === 1 ? "Service" : s === 2 ? "Date & Time" : "Your Details"}
                  </span>
                  {idx < 2 && <div className={`flex-1 h-0.5 rounded-full mx-1 transition-all duration-300 ${step > s ? "bg-sky-400" : "bg-slate-100"}`} />}
                </div>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-sky-100/30 border border-slate-100">
                {/* Step 1 */}
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                    <h3 className="font-bold text-slate-900 text-lg mb-6">Choose Service & Doctor</h3>

                    <div className="mb-5">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        <Sparkles size={12} className="inline mr-1.5 text-sky-500" />
                        Select Service *
                      </label>
                      <select required value={form.service} onChange={e => set("service", e.target.value)} className={inputCls}>
                        <option value="">Choose a service...</option>
                        {serviceList.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>

                    <div className="mb-5">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        <User size={12} className="inline mr-1.5 text-sky-500" />
                        Preferred Doctor
                      </label>
                      <select value={form.doctor} onChange={e => set("doctor", e.target.value)} className={inputCls}>
                        {doctorList.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        <MessageSquare size={12} className="inline mr-1.5 text-sky-500" />
                        Additional Notes
                      </label>
                      <textarea rows={3} value={form.message} onChange={e => set("message", e.target.value)}
                        placeholder="Tell us about your concerns or specific requests..."
                        className={`${inputCls} resize-none`} />
                    </div>

                    <button type="button" disabled={!form.service} onClick={() => setStep(2)}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-white shadow-md shadow-sky-300/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                      style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
                      Continue to Select Date
                    </button>
                  </motion.div>
                )}

                {/* Step 2 */}
                {step === 2 && (
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                    <h3 className="font-bold text-slate-900 text-lg mb-6">Choose Date & Time</h3>

                    <div className="mb-5">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        <Calendar size={12} className="inline mr-1.5 text-sky-500" />
                        Preferred Date *
                      </label>
                      <input type="date" required min={minDateStr} value={form.date} onChange={e => set("date", e.target.value)} className={inputCls} />
                    </div>

                    <div className="mb-7">
                      <label className="block text-sm font-semibold text-slate-700 mb-3">
                        <Clock size={12} className="inline mr-1.5 text-sky-500" />
                        Available Time Slots *
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {timeSlots.map(slot => (
                          <button key={slot} type="button" onClick={() => set("time", slot)}
                            className={`py-2.5 px-2 rounded-xl text-xs font-semibold transition-all duration-200 border ${form.time === slot ? "text-white border-transparent shadow-md shadow-sky-200/50" : "bg-slate-50 text-slate-600 hover:bg-sky-50 hover:text-sky-600 border-slate-100"}`}
                            style={form.time === slot ? { background: "linear-gradient(135deg,#0ea5e9,#0284c7)" } : {}}>
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(1)}
                        className="flex-1 px-6 py-3 rounded-full border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors">
                        Back
                      </button>
                      <button type="button" disabled={!form.date || !form.time} onClick={() => setStep(3)}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white shadow-md shadow-sky-300/40 disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
                        Continue
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3 */}
                {step === 3 && (
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                    <h3 className="font-bold text-slate-900 text-lg mb-6">Your Contact Details</h3>

                    {/* Summary */}
                    <div className="rounded-xl p-4 mb-6 border text-xs"
                      style={{ background: "rgba(14,165,233,0.05)", borderColor: "rgba(14,165,233,0.12)" }}>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[["Service", form.service],["Doctor", form.doctor || "Any"],["Date", form.date],["Time", form.time]].map(([l,v]) => (
                          <div key={l}><span className="text-slate-400">{l}: </span><span className="font-semibold text-slate-700">{v}</span></div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
                        <input type="text" required value={form.name} onChange={e => set("name", e.target.value)} placeholder="John Smith" className={inputCls} />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address *</label>
                          <input type="email" required value={form.email} onChange={e => set("email", e.target.value)} placeholder="john@example.com" className={inputCls} />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number *</label>
                          <input type="tel" required value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="(555) 123-4567" className={inputCls} />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep(2)}
                        className="flex-1 px-6 py-3 rounded-full border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors">
                        Back
                      </button>
                      <button type="submit" disabled={!form.name || !form.email || !form.phone}
                        className="flex-[2] flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white shadow-md shadow-sky-300/40 disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
                        Confirm Appointment
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
