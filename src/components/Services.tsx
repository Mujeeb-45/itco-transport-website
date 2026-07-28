"use client";

import { motion } from "framer-motion";
import { FaTruck, FaBox, FaShip, FaWarehouse, FaRoute, FaShieldAlt } from "react-icons/fa";

export default function Services() {
  const services = [
    { icon: FaTruck, title: "Freight Services", desc: "Full truckload and less-than-truckload freight services across Maharashtra." },
    { icon: FaBox, title: "Parcel Delivery", desc: "Fast and secure parcel delivery services for individuals and businesses." },
    { icon: FaRoute, title: "Door-to-Door", desc: "Complete door-to-door pickup and delivery services for maximum convenience." },
    { icon: FaWarehouse, title: "Warehousing", desc: "Secure storage solutions with easy in-and-out logistics support." },
    { icon: FaShieldAlt, title: "Secure Transport", desc: "Insured and secure transport for valuable and fragile items." },
    { icon: FaShip, title: "Bulk Shipping", desc: "Bulk shipping solutions for commercial and industrial clients." },
  ];

  return (
    <section id="services" className="py-20 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] font-semibold text-sm tracking-wider uppercase mb-4 block">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Our{" "}
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb923c] bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Comprehensive transport solutions tailored to meet your needs. From small parcels to bulk freight.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all group border border-white/5 hover:border-[#f97316]/30"
            >
              <div className="w-16 h-16 bg-[#f97316]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#f97316]/20 transition-all">
                <service.icon className="text-[#f97316] text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#f97316] transition-colors">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
