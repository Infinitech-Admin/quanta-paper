"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{
        backgroundColor: "#ffffff",
        borderColor: "#e5e7eb",
      }}
    >
      <nav className="mx-auto max-w-7xl px-4 py-3 md:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold" style={{ color: "#16a34a" }}>
              Quanta Paper
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <Link
              href="/about"
              className="text-gray-700 hover:text-green-600 font-medium text-sm tracking-wide transition"
            >
              About Us
            </Link>
            <Link
              href="/features"
              className="text-gray-700 hover:text-green-600 font-medium text-sm tracking-wide transition"
            >
              Features
            </Link>
            <Link
              href="/brands"
              className="text-gray-700 hover:text-green-600 font-medium text-sm tracking-wide transition"
            >
              Our Brands
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-green-600 font-medium text-sm tracking-wide transition"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" style={{ color: "#16a34a" }} />
            ) : (
              <Menu className="w-6 h-6" style={{ color: "#16a34a" }} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className="md:hidden mt-4 pb-4 border-t"
            style={{ borderColor: "#e5e7eb" }}
          >
            <div className="flex flex-col gap-4 pt-4">
              <Link
                href="/about"
                className="text-gray-700 hover:text-gray-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/features"
                className="text-gray-700 hover:text-gray-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/brands"
                className="text-gray-700 hover:text-gray-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Brands
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-gray-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
