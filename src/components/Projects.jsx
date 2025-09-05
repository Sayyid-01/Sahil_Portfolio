import React, { useState, useEffect, useRef } from 'react';

// Enhanced projects data with more details
const projects = [
  {
    title: "Health Connect",
    description: "A comprehensive platform connecting patients with healthcare providers, featuring seamless appointment scheduling, telemedicine services, and real-time health monitoring.",
    image: "../assets/health-connect.png",
    link: "https://health-connect-gamma.vercel.app/",
    tech: ["React", "CSS", "JavaScript", "API"],
    year: "2024"
  },
  {
    title: "Pokemon Explorer",
    description: "An immersive Pokémon database featuring the original 150 Pokémon with detailed statistics, evolutionary chains, and stunning visual galleries for enthusiasts.",
    image: "../assets/pokemon.jpeg",
    link: "https://pokemon150.netlify.app/",
    tech: ["JavaScript", "HTML", "CSS", "API"],
    year: "2024"
  },
  {
    title: "StreamFlix",
    description: "A Netflix-inspired streaming platform with personalized recommendations, advanced search, user profiles, and high-quality content delivery.",
    image: "./assets/netflix.webp",
    link: "https://famous-snickerdoodle-79a91a.netlify.app/",
    tech: ["React", "API", "CSS"],
    year: "2024"
  },
  {
    title: "SkyScape",
    description: "A modern travel agency platform offering seamless booking experiences for flights, hotels, and vacation packages with intelligent recommendations.",
    image: "./assets/travel aggency.png",
    link: "https://sky-scraper-pi.vercel.app/",
    tech: ["React", "Vercel", "CSS"],
    year: "2024"
  },
  {
    title: "To-Do Pro",
    description: "An intelligent task management system with smart prioritization, progress tracking, reminder systems, and collaborative features for enhanced productivity.",
    image: "./assets/todo.webp",
    link: "https://sahil-todo-app-app.netlify.app/",
    tech: ["JavaScript", "Local Storage", "CSS"],
    year: "2023"
  },
  {
    title: "PulsePost",
    description: "A dynamic blogging platform empowering creators with rich text editing, community engagement, analytics dashboard, and monetization tools.",
    image: "./assets/blog.webp",
    link: "https://iblog-app-01.netlify.app/",
    tech: ["React", "Node.js", "Database"],
    year: "2024"
  },
];

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % projects.length);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  // Get the three visible cards
  const getVisibleProjects = () => {
    const leftIndex = (currentIndex - 1 + projects.length) % projects.length;
    const centerIndex = currentIndex;
    const rightIndex = (currentIndex + 1) % projects.length;
    
    return [
      { ...projects[leftIndex], position: 'left', index: leftIndex },
      { ...projects[centerIndex], position: 'center', index: centerIndex },
      { ...projects[rightIndex], position: 'right', index: rightIndex }
    ];
  };

  const visibleProjects = getVisibleProjects();

  return (
    <section
      id='projects'
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 py-24 overflow-hidden"
    >
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/15 to-purple-500/15 blur-3xl top-1/4 right-1/4 animate-pulse"></div>
        <div className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/12 to-emerald-500/12 blur-3xl bottom-1/4 left-1/4 animate-pulse delay-1000"></div>
        <div className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-pink-500/10 to-orange-500/10 blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse delay-2000"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-7xl">
        {/* Enhanced Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
          <div className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500/15 to-purple-500/15 backdrop-blur-sm border border-blue-500/30 rounded-full mb-8 shadow-lg shadow-blue-500/10">
            <span className="text-blue-300 text-sm font-semibold tracking-wider uppercase flex items-center gap-2 justify-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
              Featured Portfolio
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">Creative </span>
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">Projects</span>
          </h2>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed mb-12">
            Discover my latest work showcasing modern web applications, innovative solutions, and cutting-edge technologies that bring ideas to life.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative mb-20">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            disabled={isTransitioning}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:from-blue-500/40 hover:to-purple-500/40 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            disabled={isTransitioning}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:from-blue-500/40 hover:to-purple-500/40 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards Container */}
          <div className="flex items-center justify-center gap-8 px-20 py-12">
            {visibleProjects.map((project, index) => {
              const isCenter = project.position === 'center';
              const isLeft = project.position === 'left';
              const isRight = project.position === 'right';
              
              return (
                <div
                  key={`${project.index}-${currentIndex}`}
                  className={`transition-all duration-700 ease-out cursor-pointer ${
                    isCenter 
                      ? 'scale-110 z-10 transform-none' 
                      : 'scale-90 opacity-75 hover:opacity-90'
                  } ${
                    isLeft ? 'transform -rotate-12 hover:-rotate-6' : ''
                  } ${
                    isRight ? 'transform rotate-12 hover:rotate-6' : ''
                  }`}
                  onClick={() => !isCenter && goToSlide(project.index)}
                >
                  <a
                    href={isCenter ? project.link : '#'}
                    target={isCenter ? "_blank" : "_self"}
                    rel={isCenter ? "noopener noreferrer" : ""}
                    className="group block"
                    onClick={(e) => {
                      if (!isCenter) {
                        e.preventDefault();
                        goToSlide(project.index);
                      }
                    }}
                  >
                    <div className={`relative bg-slate-800/40 backdrop-blur-lg border border-slate-700/40 rounded-3xl overflow-hidden transition-all duration-500 w-80 h-96 ${
                      isCenter 
                        ? 'hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 hover:border-slate-600/60' 
                        : 'hover:scale-95'
                    }`}>
                      {/* Image Container */}
                      <div className="relative h-48 overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 flex items-center justify-center">
                          <div className="text-slate-400 text-4xl font-bold">
                            {project.title.charAt(0)}
                          </div>
                        </div>

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/30 to-transparent"></div>

                        {/* Hover Overlay for center card */}
                        {isCenter && (
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/25 via-purple-500/25 to-cyan-500/25 opacity-0 group-hover:opacity-100 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10"></div>
                          </div>
                        )}

                        {/* External Link Icon for center card */}
                        {isCenter && (
                          <div className="absolute bottom-4 right-4 w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 border border-white/20 opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-75 group-hover:bg-gradient-to-r group-hover:from-blue-500/40 group-hover:to-purple-500/40">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="relative p-6">
                        {/* Title */}
                        <h3 className={`text-white text-xl font-bold mb-3 transition-all duration-300 ${
                          isCenter 
                            ? 'group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text' 
                            : ''
                        }`}>
                          {project.title}
                        </h3>

                        {/* Description */}
                        <p className={`text-slate-400 text-sm leading-relaxed mb-4 transition-colors duration-300 line-clamp-3 ${
                          isCenter ? 'group-hover:text-slate-300' : ''
                        }`}>
                          {project.description}
                        </p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 3).map((tech, techIndex) => (
                            <span
                              key={tech}
                              className={`px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs font-medium rounded-lg border border-slate-600/40 transition-all duration-300 ${
                                isCenter 
                                  ? 'group-hover:bg-gradient-to-r group-hover:from-slate-600/60 group-hover:to-slate-700/60 group-hover:border-slate-500/50 group-hover:text-white' 
                                  : ''
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                          {project.tech.length > 3 && (
                            <span className="px-2.5 py-1 bg-slate-700/50 text-slate-400 text-xs font-medium rounded-lg border border-slate-600/40">
                              +{project.tech.length - 3}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bottom Effects for center card */}
                      {isCenter && (
                        <>
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-500"></div>
                          <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/15 via-purple-500/15 to-cyan-500/15 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10"></div>
                        </>
                      )}
                    </div>
                  </a>
                </div>
              );
            })}
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                disabled={isTransitioning}
                className={`w-3 h-3 rounded-full transition-all duration-300 disabled:cursor-not-allowed ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 scale-125 shadow-lg shadow-blue-500/50'
                    : 'bg-slate-600 hover:bg-slate-500 hover:scale-110'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <div className={`text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-6">
            <a
              href="https://github.com/Sayyid-01"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-10 py-5 border-2 border-slate-600 rounded-2xl font-bold text-slate-300 text-lg backdrop-blur-sm transition-all duration-300 hover:border-slate-500 hover:bg-slate-800/50 hover:text-white hover:shadow-lg hover:shadow-slate-500/20 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub Profile
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-800/50 to-slate-700/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>

          <p className="text-slate-500 text-sm mt-8 max-w-md mx-auto">
            Interested in collaborating? Let's create something amazing together.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;