"use client";

import { motion } from "framer-motion";
import { FaShieldAlt, FaClock, FaHeadset, FaBox } from "react-icons/fa";

export default function About() {
  const features = [
    { icon: FaShieldAlt, title: "Safe & Secure", desc: "Your goods are handled with utmost care and security" },
    { icon: FaClock, title: "On-Time Delivery", desc: "We value your time and ensure timely deliveries" },
    { icon: FaHeadset, title: "24/7 Support", desc: "Round-the-clock customer support for your queries" },
    { icon: FaBox, title: "Track Your Shipment", desc: "Real-time tracking and updates on your shipments" },
  ];

  return (
    <section id="about" className="py-20 bg-[#0d1f3c]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] font-semibold text-sm tracking-wider uppercase mb-4 block">About Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb923c] bg-clip-text text-transparent">ITCO Transport</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            With years of experience in the transport industry, we have built a reputation for reliability,
            professionalism, and customer satisfaction across Aurangabad and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all group border border-white/5 hover:border-[#f97316]/30"
            >
              <feature.icon className="text-[#f97316] text-4xl mb-5 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
