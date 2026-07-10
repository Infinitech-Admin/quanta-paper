"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message. We will get back to you soon!");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <main className="w-full">
      <Navigation />

      <section className="py-12 md:py-16 px-4 md:px-8 lg:px-12 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <p className="text-green-600 font-semibold text-sm tracking-widest uppercase mb-4">
              Get In Touch
            </p>
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              We&apos;d love to hear from you. Send us a message and we&apos;ll
              respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-8 lg:px-12 bg-gradient-to-br from-white via-white to-green-50">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition">
              <div className="w-16 h-16 rounded-lg bg-green-100 flex items-center justify-center mb-6">
                <Phone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Phone</h3>
              <p className="text-gray-600 mb-2">+63 (2) 123-4567</p>
              <p className="text-gray-600">Available 9AM - 6PM, Mon-Fri</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition">
              <div className="w-16 h-16 rounded-lg bg-green-100 flex items-center justify-center mb-6">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Email</h3>
              <p className="text-gray-600 mb-2">info@quantapaper.ph</p>
              <p className="text-gray-600">We reply within 24 hours</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition">
              <div className="w-16 h-16 rounded-lg bg-green-100 flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Address</h3>
              <p className="text-gray-600 mb-2">Manila, Philippines</p>
              <p className="text-gray-600">Headquarters & Distribution</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Have a question about our products or services? Fill out the
                form and we&apos;ll get back to you shortly.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                    placeholder="+63 (2) XXX-XXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                  >
                    <option value="">Select a subject</option>
                    <option value="products">Product Inquiry</option>
                    <option value="wholesale">Wholesale Partnership</option>
                    <option value="employment">Employment Opportunity</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-lg text-white font-bold text-lg transition-all hover:shadow-lg hover:scale-105"
                  style={{ backgroundColor: "#16a34a" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#15803d")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#16a34a")
                  }
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-8">Why Contact Us?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Quick Response</h4>
                    <p className="text-green-100">
                      We typically respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Expert Support</h4>
                    <p className="text-green-100">
                      Our team is ready to assist with any inquiry
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">
                      Multiple Channels
                    </h4>
                    <p className="text-green-100">
                      Reach us by phone, email, or contact form
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
