import React, { useState, useEffect, useRef } from 'react';

// Enhanced projects data with more details
const projects = [
  {
    title: "Health Connect",
    description: "A comprehensive platform connecting patients with healthcare providers, featuring seamless appointment scheduling, telemedicine services, and real-time health monitoring.",
    image: "../assets/healthcare.jpeg",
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
    setTimeout(() => setIsTransitioning(false), 100);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setTimeout(() => setIsTransitioning(false), 100);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 100);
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
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/15 to-purple-500/15 blur-3xl top-1/4 right-1/4 animate-pulse"></div>
        <div className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/12 to-emerald-500/12 blur-3xl bottom-1/4 left-1/4 animate-pulse delay-1000"></div>
        <div className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-pink-500/10 to-orange-500/10 blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse delay-2000"></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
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
          <button onClick={prevSlide} disabled={isTransitioning}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:from-blue-500/40 hover:to-purple-500/40 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed group">
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button onClick={nextSlide} disabled={isTransitioning}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:from-blue-500/40 hover:to-purple-500/40 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed group">
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards Container with animation */}
          <div className="relative flex items-center justify-center h-[450px]">
            {visibleProjects.map((project) => {
              const isCenter = project.position === 'center';
              const isLeft = project.position === 'left';
              const isRight = project.position === 'right';

              return (
                <div
                  key={`${project.index}-${currentIndex}`}
                  className={`absolute transition-all duration-1500 ease-in-out cursor-pointer
                      ${isCenter ? 'z-20 scale-110 opacity-100 translate-x-0' : 'z-10 scale-90 opacity-70'}
                      ${isLeft ? '-translate-x-96 -rotate-6' : ''}
                      ${isRight ? 'translate-x-96 rotate-6' : ''}
                      `}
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
                    {/* Card Content */}
                    <div className={`relative bg-slate-800/40 backdrop-blur-lg border border-slate-700/40 rounded-3xl overflow-hidden transition-all duration-700 w-80 h-96 ${isCenter
                      ? 'hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 hover:border-slate-600/60'
                      : 'hover:scale-95'
                      }`}>
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 flex items-center justify-center">
                          <img src={project.image} alt={project.title} />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/30 to-transparent"></div>
                      </div>
                      {/* Content */}
                      <div className="relative p-6">
                        <h3 className="text-white text-xl font-bold mb-3">{project.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                          {project.description}
                        </p>
                      </div>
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
                className={`w-3 h-3 rounded-full transition-all duration-300 disabled:cursor-not-allowed ${index === currentIndex
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 scale-125 shadow-lg shadow-blue-500/50'
                  : 'bg-slate-600 hover:bg-slate-500 hover:scale-110'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
