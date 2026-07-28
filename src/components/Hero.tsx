"use client";

import { motion } from "framer-motion";
import { FaTruck, FaArrowRight } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: "url('/images/transport-office.jpg')" }}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f97316]/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#f97316]/5 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 mb-6"
          >
            <FaTruck className="text-[#f97316] text-sm" />
            <span className="text-gray-300 text-xs sm:text-sm font-medium">Premium Transport Services in Aurangabad</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Your Trusted{" "}
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb923c] bg-clip-text text-transparent">
              Transport Partner
            </span>
            <br />
            <span className="text-3xl sm:text-4xl md:text-5xl">for Safe &amp; Timely Deliveries</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience reliable and professional transport services across Maharashtra.
            We handle your goods with care, ensuring they reach their destination safely and on time.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="px-8 py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#f97316]/30 hover:shadow-[#f97316]/50 flex items-center gap-2 group text-sm sm:text-base"
            >
              Get a Quote
              <FaArrowRight className="group-hover:translate-x-1 transition-transform text-sm" />
            </a>
            <a
              href="#services"
              className="px-8 py-3.5 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300 text-sm sm:text-base"
            >
              Our Services
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
