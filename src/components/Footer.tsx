"use client";

import { FaTruck, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#060e1a] py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <FaTruck className="text-[#f97316] text-2xl" />
              <span className="text-xl font-bold text-white">ITCO <span className="text-[#f97316]">Transport</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted transport partner in Aurangabad. We provide reliable,
              safe, and timely transport services across Maharashtra.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {["Home","About","Services","Service Areas","Why Us","Contact"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g,'-')}`} className="text-gray-400 hover:text-[#f97316] transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-5">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 text-sm"><FaMapMarkerAlt className="text-[#f97316] flex-shrink-0" /> Aurangabad, Maharashtra</li>
              <li className="flex items-center gap-3 text-gray-400 text-sm"><FaPhone className="text-[#f97316] flex-shrink-0" /> +91 7977 030 698</li>
              <li className="flex items-center gap-3 text-gray-400 text-sm"><FaEnvelope className="text-[#f97316] flex-shrink-0" /> info@itcotransport.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 mt-10 pt-8 text-center">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} ITCO Transport. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
