"use client";

import { Leaf, Heart, Globe, Award } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Leaf,
      title: "Ozone-Friendly",
      description:
        "All products manufactured using environmentally safe processes",
    },
    {
      icon: Heart,
      title: "Hygienic Quality",
      description: "Certified hygiene standards for family protection",
    },
    {
      icon: Globe,
      title: "Sustainable",
      description: "Committed to protecting our planet for future generations",
    },
    {
      icon: Award,
      title: "Award-Winning",
      description:
        "Recognized for excellence and innovation in tissue products",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-8 lg:px-12 bg-gradient-to-b from-white via-green-50 to-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <p className="text-green-600 font-semibold text-sm tracking-widest uppercase mb-4">
            Premium Features
          </p>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Why Choose Quanta Paper?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Excellence in every aspect of our business, from production to
            delivery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 hover:border-green-200"
              >
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: "#16a34a" }}
                >
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
