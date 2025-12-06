import React, { useState, useEffect, useRef, useMemo } from 'react';
import Stars from './Stars';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  //generate random starts
  const stars = useMemo(() => {
      return Array.from({ length: 150 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.5 + 0.3,
      }));
    }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateMousePosition = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', updateMousePosition);
      return () => section.removeEventListener('mousemove', updateMousePosition);
    }




  }, []);
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Resume.pdf";     // File inside public/
    link.download = "Resume.pdf";  // Name of the file when saved
    link.click();
  };

  const skills = [
    { name: 'Frontend Development', level: 90 },
    { name: 'Backend Development', level: 85 },
    { name: 'UI/UX Design', level: 80 },
    { name: 'Database Management', level: 88 }
  ];3

  return (
    <section
      id='about'
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-950 py-20 overflow-hidden"
    >
      <Stars />

      {/* Animated Background */}
      <div className="absolute inset-0">
        <div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-gradient-to-r from-emerald-500/8 to-cyan-500/8 blur-3xl transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.015}px)`,
          }}
        />
      </div>

      

      <div className="relative z-10 container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">

          {/* Image Section */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm border border-slate-600/50 shadow-2xl">
            <div className="aspect-[4/5] relative">
              <img
                src="./profile.jpeg"
                alt="Profile"
                className="w-full h-full object-cover shadow-[0_0_50px_2px_rgba(59,130,246,0.7)] transition-all duration-500 group-hover:scale-105"
              />




              {/* Decorative Corner Elements */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400/60 rounded-full animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-purple-400/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>

          {/* Content Section */}
          <div className={`space-y-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>

            {/* Header */}
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 rounded-full">
                <span className="text-blue-300 text-sm font-medium tracking-wide">Get to know me</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">About </span>
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Me</span>
              </h2>

              <p className="text-xl text-slate-400 font-light">Full Stack Web Developer</p>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <p className="text-slate-300 text-lg leading-relaxed">
                As a passionate <span className="text-cyan-400 font-semibold">Full Stack Developer</span>, I specialize in creating seamless digital experiences that bridge the gap between stunning design and powerful functionality.
              </p>

              <p className="text-slate-400 leading-relaxed">
                With expertise spanning from intuitive frontend interfaces to robust backend architectures, I transform complex ideas into elegant, scalable solutions. My journey involves collaborating with diverse teams, conducting thorough user research, and delivering products that not only meet technical requirements but exceed user expectations.
              </p>
            </div>



            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-6">Core Expertise</h3>
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className={`transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                    }`}
                  style={{ transitionDelay: `${1000 + index * 150}ms` }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="text-cyan-400 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className="h-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${1200 + index * 150}ms`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className={`transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`} style={{ transitionDelay: '1500ms' }}>
              <button onClick={handleDownload} className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105 active:scale-95">
                <span className="relative z-10">Download Resume</span>
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">↓</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

