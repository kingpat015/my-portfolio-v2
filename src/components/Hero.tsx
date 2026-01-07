// src/components/Hero.tsx
// Hero section sa top ng page with carousel

import React, { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PersonalInfo } from "../types";

interface HeroProps {
  personalInfo: PersonalInfo;
  scrollToSection: (sectionId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ personalInfo, scrollToSection }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [
    {
      url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80",
      alt: "Web Development Code",
    },
    {
      url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80",
      alt: "Programming",
    },
    {
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
      alt: "Software Development",
    },
    {
      url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
      alt: "Coding Workspace",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  return (
    <section
      id="home"
      className="relative pt-20 pb-16 px-4 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Carousel Background */}
      <div className="absolute inset-0 z-0">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-30" : "opacity-0"
            }`}
          >
            <img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/70 to-slate-900"></div>
          </div>
        ))}
      </div>

      {/* Carousel Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all border border-white/20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all border border-white/20"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="text-white" />
      </button>

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-lg border border-white/20">
            <Sparkles size={14} className="text-blue-400" />
            <span className="text-xs font-medium text-white">
              Welcome to my portfolio
            </span>
          </div>

          {/* Name with gradient */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          {/* Title with animated underline */}
          <div className="inline-block">
            <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {personalInfo.title}
            </p>
            <div className="h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2 animate-pulse"></div>
          </div>

          {/* Contact info cards */}
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="group flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:border-blue-400/50 hover:-translate-y-1"
            >
              <div className="p-1.5 bg-blue-500/20 rounded-md group-hover:bg-blue-500 transition-colors">
                <Mail
                  size={14}
                  className="text-blue-400 group-hover:text-white transition-colors"
                />
              </div>
              <span className="text-xs font-medium text-white/90 group-hover:text-white transition-colors">
                {personalInfo.contact.email}
              </span>
            </a>

            <a
              href={`tel:${personalInfo.contact.phone}`}
              className="group flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:border-purple-400/50 hover:-translate-y-1"
            >
              <div className="p-1.5 bg-purple-500/20 rounded-md group-hover:bg-purple-500 transition-colors">
                <Phone
                  size={14}
                  className="text-purple-400 group-hover:text-white transition-colors"
                />
              </div>
              <span className="text-xs font-medium text-white/90 group-hover:text-white transition-colors">
                {personalInfo.contact.phone}
              </span>
            </a>

            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg shadow-lg border border-white/20">
              <div className="p-1.5 bg-slate-500/20 rounded-md">
                <MapPin size={14} className="text-slate-300" />
              </div>
              <span className="text-xs font-medium text-white/90">
                {personalInfo.contact.address}
              </span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-6">
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 overflow-hidden hover:-translate-y-1 text-sm"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Projects
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className="group px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl border border-white/20 hover:border-white/40 hover:-translate-y-1 text-sm"
            >
              <span className="flex items-center justify-center gap-2">
                Learn More
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
