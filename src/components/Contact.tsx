"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";

export default function Contact() {
  const contactInfo = [
    { icon: FaMapMarkerAlt, title: "Address", desc: "Aurangabad, Maharashtra, India" },
    { icon: FaPhone, title: "Phone", desc: "+91 7977 030 698" },
    { icon: FaEnvelope, title: "Email", desc: "info@itcotransport.com" },
    { icon: FaClock, title: "Working Hours", desc: "Mon - Sat: 7:00 AM - 9:00 PM" },
  ];

  return (
    <section id="contact" className="py-20 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] font-semibold text-sm tracking-wider uppercase mb-4 block">Contact Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Get In{" "}
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb923c] bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Have a question or need a quote? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all group border border-white/5 hover:border-[#f97316]/30 text-center"
            >
              <info.icon className="text-[#f97316] text-3xl mx-auto mb-5 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
              <p className="text-gray-400 text-sm">{info.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
