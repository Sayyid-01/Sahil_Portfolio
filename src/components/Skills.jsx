import React, { useState, useEffect, useRef } from 'react';

// Mock skill logos - replace with your actual imports
const htmlLogo = '/assets/html-logo.webp';
const cssLogo = '/assets/css-logo.png';
const jsLogo = '/assets/js-logo.png';
const reactLogo = '/assets/react-logo.png';
const reduxLogo = '/assets/redux-logo.png';
const tailwindLogo = '/assets/talwind-logo.avif';
const nodeLogo = '/assets/node.png';
const bootstrapLogo = '/assets/bootstrap.jpeg';

const skills = [
  { name: "HTML", logo: htmlLogo, color: "from-orange-500/20 to-red-500/20", border: "border-orange-500/30" },
  { name: "CSS", logo: cssLogo, color: "from-blue-500/20 to-cyan-500/20", border: "border-blue-500/30" },
  { name: "JavaScript", logo: jsLogo, color: "from-yellow-500/20 to-amber-500/20", border: "border-yellow-500/30" },
  { name: "React", logo: reactLogo, color: "from-cyan-500/20 to-blue-500/20", border: "border-cyan-500/30" },
  { name: "Redux", logo: reduxLogo, color: "from-purple-500/20 to-indigo-500/20", border: "border-purple-500/30" },
  { name: "Tailwind CSS", logo: tailwindLogo, color: "from-teal-500/20 to-cyan-500/20", border: "border-teal-500/30" },
  { name: "Node.js", logo: nodeLogo, color: "from-green-500/20 to-emerald-500/20", border: "border-green-500/30" },
  { name: "Bootstrap", logo: bootstrapLogo, color: "from-violet-500/20 to-purple-500/20", border: "border-violet-500/30" }
];

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const scrollingSkills = skills.concat(skills).concat(skills); // Triple for seamless loop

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

  return (
    <section 
      id='skills'
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 py-20 ]"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/15 to-blue-500/15 blur-3xl transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div 
          className="absolute top-1/4 right-1/3 w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 blur-3xl transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -0.015}px, ${mousePosition.y * -0.015}px)`,
          }}
        />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 container mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 rounded-full mb-6">
            <span className="text-blue-300 text-sm font-medium tracking-wide uppercase">Technologies I Master</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">My </span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Expertise in modern web technologies and frameworks, constantly evolving with the latest industry trends.
          </p>
        </div>

        {/* Skills Marquee */}
        <div className={`relative transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          
          {/* Gradient Masks for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900 via-slate-900/50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900 via-slate-900/50 to-transparent z-10 pointer-events-none"></div>
          
          {/* Main Skills Track */}
          <div className="overflow-hidden">
            <div 
              className="flex animate-scroll"
              style={{
                width: `${scrollingSkills.length * 280}px`,
                animationDuration: '60s',
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite'
              }}
            >
              {scrollingSkills.map((skill, index) => (
                <div 
                  key={`${skill.name}-${index}`}
                  className="group flex-shrink-0 w-64 mx-4 relative"
                >
                  <div className={`relative bg-gradient-to-br ${skill.color} backdrop-blur-sm border ${skill.border} rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/10 group-hover:-translate-y-2`}>
                    
                    {/* Skill Logo */}
                    <div className="relative mb-6 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
                        <img 
                          src={skill.logo} 
                          alt={skill.name}
                          className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            // Fallback for missing images
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                        <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg items-center justify-center text-slate-400 text-xs hidden">
                          {skill.name.charAt(0)}
                        </div>
                      </div>
                      
                      {/* Floating Dots */}
                      <div className="absolute -top-2 -right-2 w-3 h-3 bg-cyan-400/60 rounded-full animate-pulse"></div>
                      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-400/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                    </div>

                    {/* Skill Name */}
                    <h3 className="text-white text-xl font-semibold text-center mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                      {skill.name}
                    </h3>
                    
                    {/* Skill Level Indicator */}
                    <div className="flex justify-center space-x-1">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <div 
                          key={dot}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            dot <= 4 
                              ? 'bg-gradient-to-r from-cyan-400 to-blue-500' 
                              : 'bg-slate-600 group-hover:bg-slate-500'
                          }`}
                        ></div>
                      ))}
                    </div>

                    {/* Hover Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {[
            { number: '8+', label: 'Technologies' },
            { number: '1+', label: 'Years Experience' },
            { number: '10+', label: 'Projects Built' },
            { number: '∞', label: 'Learning Mindset' }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-slate-400 text-sm uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS for smooth infinite scroll */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-${skills.length * 280}px);
          }
        }
        .animate-scroll {
          animation: scroll 60s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Skills;