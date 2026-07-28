"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CountUp() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  const stats = [
    { label: "Deliveries", target: 5000, suffix: "+" },
    { label: "Happy Clients", target: 1000, suffix: "+" },
    { label: "Cities Covered", target: 50, suffix: "+" },
    { label: "Years Experience", target: 10, suffix: "+" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          stats.forEach((stat, index) => {
            const duration = 2000;
            const steps = 60;
            const increment = stat.target / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.target) {
                setCounts(prev => {
                  const next = [...prev];
                  next[index] = stat.target;
                  return next;
                });
                clearInterval(timer);
              } else {
                setCounts(prev => {
                  const next = [...prev];
                  next[index] = Math.floor(current);
                  return next;
                });
              }
            }, duration / steps);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-gradient-to-r from-[#f97316]/10 to-[#fb923c]/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                {counts[index].toLocaleString()}{stat.suffix}
              </div>
              <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
