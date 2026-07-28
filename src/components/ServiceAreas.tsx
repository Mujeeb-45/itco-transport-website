"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function ServiceAreas() {
  const areas = [
    "Aurangabad", "Mumbai", "Pune", "Nashik", "Nagpur", "Thane",
    "Shirdi", "Jalna", "Beed", "Ahmednagar", "Dhule", "Nanded",
    "Latur", "Osmanabad", "Solapur", "Kolhapur", "Satara", "Ratnagiri",
    "Sangli", "Jalgaon", "Amravati", "Akola", "Wardha", "Chandrapur",
    "Parbhani", "Hingoli", "Washim", "Buldhana", "Gondia", "Bhandara",
    "Gadchiroli", "Sindhudurg", "Raigad", "Palghar"
  ];

  return (
    <section id="areas" className="py-20 bg-[#0d1f3c]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] font-semibold text-sm tracking-wider uppercase mb-4 block">Service Areas</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Cities We{" "}
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb923c] bg-clip-text text-transparent">Serve</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            We provide reliable transport services across major cities in Maharashtra and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {areas.map((city, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 rounded-xl px-4 py-3 transition-all border border-white/5 hover:border-[#f97316]/30 group"
            >
              <FaMapMarkerAlt className="text-[#f97316] text-xs flex-shrink-0" />
              <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">{city}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
