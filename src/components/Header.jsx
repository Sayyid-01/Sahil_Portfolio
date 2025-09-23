import React, { useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion } from 'framer-motion';
import { scrollToSection } from "../utils/scrollToSection";
import HireMeModal from './HireMe';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  },
};

const floatingItem = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const Header = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHireMeOpen, setIsHireMeOpen] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        />
        <div
          className="absolute top-1/2 right-1/4 w-72 h-72 rounded-full bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.015}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      <header className="relative z-10">
        <div
          className="container mx-auto px-6 lg:px-8 min-h-screen flex items-center"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">

            {/* Left Side - Header Content */}
            <div className="space-y-8">
              {/* Greeting */}
              <div variants={item}>
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 rounded-full text-blue-300 text-sm font-medium tracking-wide">
                  <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
                  Available for work
                </span>
              </div>

              <div variants={item}>
                <p className="text-slate-300 text-lg md:text-xl font-light">
                  <span className="text-emerald-400 font-medium">Hello,</span> I'm
                </p>
              </div>

              {/* Main Name */}
              <div variants={item}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent leading-tight tracking-tight">
                  Sahil Ansari
                </h1>
              </div>

              {/* Title */}
              <div variants={item}>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-200 leading-tight">
                  Full Stack{" "}
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                      Web Developer
                    </span>
                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 rounded-full opacity-60"></div>
                  </span>
                </h2>
              </div>

              {/* Description */}
              <div variants={item}>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Crafting digital experiences with modern technologies and creative solutions.
                  Passionate about building scalable applications that make a difference.
                </p>
              </div>

              {/* Action Buttons */}
              <div variants={item} className="flex flex-col sm:flex-row gap-6">
                <button onClick={() => setIsHireMeOpen(true)} className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105 active:scale-95">
                  <span className="relative z-10">Let's Connect</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

                <button onClick={() => scrollToSection("Projects")} className="group px-8 py-4 border border-slate-600 rounded-xl font-semibold text-slate-300 backdrop-blur-sm transition-all duration-300 hover:border-slate-500 hover:bg-slate-800/50 hover:text-white">
                  View My Work
                  <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              </div>

              {/* Social Links */}
              <div variants={item} className="flex gap-6">
                {['GitHub', 'LinkedIn', 'Twitter'].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="text-slate-500 hover:text-white transition-colors duration-300 text-sm tracking-wide hover:underline underline-offset-4"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side - Video Section */}
            <div variants={item} className="flex justify-center lg:justify-end">
              <iframe
                src="https://lottie.host/embed/002e1e22-561c-4caf-b809-cc351ac4a234/BmmGx0i19l.lottie"
                className="w-[400px] h-[400px]"
              ></iframe>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div variants={item} className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center text-slate-500">
              <span className="text-sm mb-2 tracking-wide">Scroll</span>
              <div className="w-px h-12 bg-gradient-to-b from-slate-500 to-transparent"></div>
            </div>
          </div>
        </div>
      </header>
      {isHireMeOpen && (
        <HireMeModal isOpen={isHireMeOpen} onClose={() => setIsHireMeOpen(false)} />
      )}

    </div>
  );
};

export default Header;