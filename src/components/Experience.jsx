import React, { useState, useEffect, useRef, useMemo } from 'react';
import Stars from "./Stars";

// Mock experience data - replace with your actual import
const experiences = [
  {
    title: "Bachelor of Arts in English Literature",
    board: "University of Technology",
    percentage: "6.1 SGPA",
    year: "2021-2024"
  },
  {
    title: "Higher Secondary Education, COMMERCE",
    board: "State Board of Education",
    percentage: "61.9%",
    year: "2019-2021"
  },
  {
    title: "Secondary Education",
    board: "Central Board of Secondary Education",
    percentage: "83%",
    year: "2018-2019"
  }
];

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const sectionRef = useRef(null);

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
          // Animate cards one by one
          experiences.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, index]);
            }, index * 200);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
    id='education'
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-950 py-20"
    >
      <Stars />


      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 blur-3xl top-1/4 right-1/4"></div>
        <div className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-blue-500/8 to-purple-500/8 blur-3xl bottom-1/4 left-1/4"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-4xl">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500/10 to-blue-500/10 backdrop-blur-sm border border-emerald-500/20 rounded-full mb-6">
            <span className="text-blue-300 text-sm font-medium tracking-wide uppercase">Academic Journey</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">My </span>
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">Education</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-cyan-500 to-blue-500 transform md:-translate-x-0.5"></div>
          
          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full border-4 border-slate-900 transform md:-translate-x-2 z-10 transition-all duration-500 ${
                  visibleCards.includes(index) ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full animate-ping opacity-20"></div>
                </div>

                {/* Card */}
                <div className={`ml-20 md:ml-0 md:w-5/12 transition-all duration-700 ${
                  visibleCards.includes(index) 
                    ? 'opacity-100 translate-x-0 translate-y-0' 
                    : `opacity-0 ${index % 2 === 0 ? '-translate-x-10' : 'translate-x-10'} translate-y-4`
                } ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  
                  <div className="group relative bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:bg-blue-700/20 hover:border-slate-600/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:shadow-emerald-500/10">
                    
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                          {exp.title}
                        </h3>
                        <div className="inline-block px-3 py-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 backdrop-blur-sm border border-emerald-500/30 rounded-full">
                          <span className="text-emerald-300 text-sm font-medium">{exp.year}</span>
                        </div>
                      </div>
                      
                      {/* Grade Badge */}
                      <div className="flex-shrink-0 ml-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 backdrop-blur-sm border border-emerald-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <span className="text-emerald-400 font-bold text-lg">{exp.percentage}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full"></div>
                        <div>
                          <span className="text-slate-400 text-sm font-medium">Board/University:</span>
                          <p className="text-slate-300 font-medium">{exp.board}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                        <div>
                          <span className="text-slate-400 text-sm font-medium">Achievement:</span>
                          <p className="text-slate-300 font-medium">{exp.percentage} Grade</p>
                        </div>
                      </div>
                    </div>

                    {/* Hover Glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                    
                    {/* Arrow for desktop */}
                    <div className={`hidden md:block absolute top-8 ${
                      index % 2 === 0 ? '-right-3' : '-left-3'
                    } w-6 h-6 bg-slate-800 border-l border-t border-slate-700/50 transform rotate-45 ${
                      index % 2 === 0 ? '' : 'border-r border-b border-l-0 border-t-0'
                    }`}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent mb-2">
              {experiences.length}+
            </div>
            <div className="text-slate-400 text-sm uppercase tracking-wide">Qualifications</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              80%+
            </div>
            <div className="text-slate-400 text-sm uppercase tracking-wide">Average Grade</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
              2024
            </div>
            <div className="text-slate-400 text-sm uppercase tracking-wide">Latest Graduation</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;