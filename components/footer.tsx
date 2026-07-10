"use client";

import { Mail, Phone, MapPin, Heart, Star, Zap, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="py-20 md:py-24 px-4 md:px-8 lg:px-12 text-white"
      style={{ backgroundColor: "#0f172a" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-2xl mb-4">Quanta Paper</h3>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Quality products for over 20 years, committed to sustainability,
              excellence, and your family&apos;s comfort.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition transform hover:scale-110"
                aria-label="Facebook"
              >
                <Heart className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition transform hover:scale-110"
                aria-label="Twitter"
              >
                <Star className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition transform hover:scale-110"
                aria-label="Instagram"
              >
                <Zap className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a
                  href="#about"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#brands"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  Our Brands
                </a>
              </li>
              <li>
                <a
                  href="#group"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  Our Group
                </a>
              </li>
              <li>
                <a
                  href="#careers"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-lg mb-6">Products</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  Tissue Papers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  Baby Care
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  Kitchen Products
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-green-500 rounded-full" />
                  Household Items
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 text-green-500 mt-0.5" />
                <span>Manila, Philippines</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-green-500 mt-0.5" />
                <span>+63 (2) 123-4567</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-green-500 mt-0.5" />
                <span>info@quantapaper.ph</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t mb-8"
          style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
        />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-4">
          <p>&copy; 2026 Quanta Paper Corporation. All rights reserved.</p>
          <p className="text-green-500 font-semibold">
            Committed to Sustainability &amp; Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
