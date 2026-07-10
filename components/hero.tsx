"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title:
        "Over 20 Years of providing high-quality, affordable, hygienic, and environment-friendly products.",
      image: "/hero-forest.png",
    },
    {
      title: "Eco-Friendly Tissue Solutions for Every Home",
      image: "/hero-forest.png",
    },
    {
      title: "Sustainable Products, Better Tomorrow",
      image: "/hero-forest.png",
    },
    {
      title: "Certified Ozone-Friendly Manufacturing",
      image: "/hero-forest.png",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Carousel */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="w-full h-full flex items-center justify-center bg-cover bg-center"
              style={{
                backgroundImage: `url('${slide.image}')`,
                backgroundAttachment: "fixed",
              }}
            >
              <div className="absolute inset-0 bg-black/25" />
              <div className="relative z-10 text-center px-6 max-w-4xl">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
                  {slide.title}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 hover:bg-white transition"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-gray-800" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 hover:bg-white transition"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-gray-800" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition ${
              index === currentSlide ? "bg-white w-8" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Play Button & Video Text */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <button className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center hover:border-green-200 hover:bg-white/10 transition shadow-lg">
          <Play className="w-6 h-6 fill-white text-white ml-1" />
        </button>
        <p className="text-white text-sm font-medium tracking-wide">
          Play Video
        </p>
      </div>
    </section>
  );
}
