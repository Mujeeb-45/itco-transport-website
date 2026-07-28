"use client";

import { motion } from "framer-motion";
import { FaCheckCircle, FaLightbulb, FaHandshake, FaChartLine } from "react-icons/fa";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: FaCheckCircle,
      title: "Reliability You Can Trust",
      desc: "We have a proven track record of safe and timely deliveries. Your goods are in safe hands."
    },
    {
      icon: FaLightbulb,
      title: "Smart Logistics",
      desc: "Modern route planning and tracking systems ensure efficient and optimized delivery routes."
    },
    {
      icon: FaHandshake,
      title: "Customer First Approach",
      desc: "Your satisfaction is our priority. We go the extra mile to ensure you're happy with our service."
    },
    {
      icon: FaChartLine,
      title: "Competitive Pricing",
      desc: "Get the best value for your money with our transparent and competitive pricing structure."
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] font-semibold text-sm tracking-wider uppercase mb-4 block">Why Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            What Sets{" "}
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb923c] bg-clip-text text-transparent">Us Apart</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            We don't just deliver packages — we deliver peace of mind.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all group border border-white/5 hover:border-[#f97316]/30 flex gap-6"
            >
              <div className="w-16 h-16 bg-[#f97316]/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#f97316]/20 transition-all">
                <reason.icon className="text-[#f97316] text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#f97316] transition-colors">{reason.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
