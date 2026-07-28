"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaTruck, FaWeightHanging, FaMapMarkerAlt, FaCalendarAlt, FaUser, FaPhone, FaEnvelope, FaPaperPlane } from "react-icons/fa";

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", pickup: "", dropoff: "",
    weight: "", date: "", description: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="py-20 bg-[#0d1f3c]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] font-semibold text-sm tracking-wider uppercase mb-4 block">Get Started</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Request a{" "}
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb923c] bg-clip-text text-transparent">Quote</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Fill in your details and we'll get back to you with a personalized quote within 24 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {submitted ? (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-12 text-center">
              <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
              <p className="text-gray-400">We'll get back to you soon with a personalized quote.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaUser className="text-[#f97316]" /> Name</label><input type="text" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all" /></div>
              <div className="space-y-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaPhone className="text-[#f97316]" /> Phone</label><input type="tel" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all" /></div>
              <div className="space-y-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaEnvelope className="text-[#f97316]" /> Email</label><input type="email" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all" /></div>
              <div className="space-y-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaMapMarkerAlt className="text-[#f97316]" /> Pickup Location</label><input type="text" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all" /></div>
              <div className="space-y-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaMapMarkerAlt className="text-[#f97316]" /> Drop-off Location</label><input type="text" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all" /></div>
              <div className="space-y-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaWeightHanging className="text-[#f97316]" /> Approx. Weight</label><input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all" /></div>
              <div className="space-y-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaCalendarAlt className="text-[#f97316]" /> Preferred Date</label><input type="date" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all" /></div>
              <div className="space-y-2 md:col-span-2"><label className="text-gray-300 text-sm font-medium flex items-center gap-2"><FaTruck className="text-[#f97316]" /> Description</label><textarea rows={3} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f97316] transition-all"></textarea></div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full px-8 py-4 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#f97316]/30 hover:shadow-[#f97316]/50 flex items-center justify-center gap-2 text-base">
                  <FaPaperPlane /> Submit Quote Request
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

import { FaCheckCircle } from "react-icons/fa";