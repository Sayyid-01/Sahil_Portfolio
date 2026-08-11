


import React, { useState, useEffect, useRef, useMemo } from 'react';
import Stars from './Stars';

const hobbies = [
  { name: "Traveling", icon: "✈️",  description: "Exploring new places and cultures around the world" },
  { name: "Photography", icon: "📷",  description: "Capturing moments and beauty through the lens" },
  { name: "fitness", icon: "🚴",  description: "gymming and working out" },
  { name: "Music", icon: "🎵", description: "Discovering new artists and genres" },
  { name: "Reading", icon: "📚", description: "Books, articles, and expanding knowledge horizons" },
  { name: "Coding", icon: "💻", description: "Building projects and exploring new technologies" }
];

const Hobbies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredHobby, setHoveredHobby] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  // Generate stars for background
  const stars = useMemo(() => {
    return Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    }));
  }, []);

  // Generate shooting stars
  const shootingStars = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => ({
      id: i,
      delay: i * 6 + 2,
      duration: 2.5,
      top: 15 + i * 25,
    }));
  }, []);

  // Position hobbies in a constellation pattern
  const hobbyPositions = useMemo(() => {
    const centerX = 50;
    const centerY = 50;
    const radius = 35;
    
    return hobbies.map((hobby, index) => {
      const angle = (index / hobbies.length) * Math.PI * 2 - Math.PI / 2;
      return {
        ...hobby,
        x: centerX + Math.cos(angle) * radius - 10,
        y: centerY + Math.sin(angle) * radius - 10,
        angle: angle,
      };
    });
  }, []);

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

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    }
  };

  return (
    <>
      <style>{`
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
          }
        }

      
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-15px) scale(1.05);
          }
        }

     

        @keyframes drawLine {
          from {
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes glow {
          0%, 100% {
            filter: drop-shadow(0 0 20px rgba(99, 102, 241, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 40px rgba(99, 102, 241, 0.8));
          }
        }

        .constellation-line {
          stroke: rgba(100, 149, 237, 0.3);
          stroke-width: 1.5;
          fill: none;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawLine 2s ease-out forwards;
        }

        .hobby-card-enter {
          animation: fadeInScale 0.8s ease-out forwards;
        }
      `}</style>

      <section 
        id="hobbies" 
        ref={sectionRef}
        className="md:min-h-screen relative min-h-screen bg-slate-950 flex items-center justify-center py-20 px-4 overflow-hidden"
      >
        <Stars />

        <div className="relative z-10 w-full max-w-7xl mx-auto md:px-8 sm:px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <div 
              className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full border border-blue-500/30 mb-6"
              style={{
                animation: isVisible ? 'glow 3s ease-in-out infinite' : 'none',
              }}
            >
              <span className="text-2xl">✨</span>
              <span className="text-blue-300 font-semibold text-sm tracking-wider">WHAT I LOVE</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">My </span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Hobbies
              </span>
            </h2>
            
            <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Beyond coding, I'm passionate about exploring life through various creative and adventurous pursuits.
            </p>
          </div>

          {/* Constellation Layout */}
          <div 
            ref={containerRef}
            className="relative mx-auto"
            style={{
              width: 'min(90vw, 900px)',
              height: 'min(90vw, 700px)',
              maxHeight: '700px',
            }}
            onMouseMove={handleMouseMove}
          >
            {/* Constellation Lines */}
            {isVisible && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
                {hobbyPositions.map((hobby, index) => {
                  const nextHobby = hobbyPositions[(index + 1) % hobbyPositions.length];
                  return (
                    <line
                      key={`line-${index}`}
                      x1={`${hobby.x + 10}%`}
                      y1={`${hobby.y + 10}%`}
                      x2={`${nextHobby.x + 10}%`}
                      y2={`${nextHobby.y + 10}%`}
                      className="constellation-line"
                      style={{
                        animationDelay: `${index * 0.2}s`,
                      }}
                    />
                  );
                })}
                
                {hobbyPositions.map((hobby, index) => (
                  <line
                    key={`center-line-${index}`}
                    x1="50%"
                    y1="50%"
                    x2={`${hobby.x + 10}%`}
                    y2={`${hobby.y + 10}%`}
                    className="constellation-line"
                    style={{
                      stroke: 'rgba(100, 149, 237, 0.15)',
                      animationDelay: `${index * 0.15 + 0.5}s`,
                    }}
                  />
                ))}
              </svg>
            )}

            {/* Center Core */}
            {isVisible && (
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:-translate-y-1/2"
                style={{ zIndex: 10 }}
              >
                <div 
                  className="relative w-32 h-32 rounded-full flex items-center justify-center hobby-card-enter"
                  style={{
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(168, 85, 247, 0.3) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(147, 197, 253, 0.3)',
                    boxShadow: '0 0 60px rgba(99, 102, 241, 0.4), inset 0 0 30px rgba(99, 102, 241, 0.2)',
                    animation: 'pulse 4s ease-in-out infinite',
                  }}
                >
                  <div className="text-2xl font-sans font-bold text-white">Hobbies</div>
                </div>
              </div>
            )}

            {/* Hobby Cards in Constellation */}
            {hobbyPositions.map((hobby, index) => {
              const isHovered = hoveredHobby === hobby.name;
              const dx = mousePos.x - hobby.x;
              const dy = mousePos.y - hobby.y;
              const distance = Math.sqrt(dx * dx + dy * dy);
              const parallaxX = (mousePos.x - 50) * 0.02;
              const parallaxY = (mousePos.y - 50) * 0.02;
              
              return (
                <div
                  key={hobby.name}
                  className="absolute transition-all duration-500"
                  style={{
                    left: `${hobby.y}%`,
                    top: `${hobby.x}%`,
                    transform: `translate(-50%, -50%) translate(${parallaxX}px, ${parallaxY}px) scale(${isHovered ? 1.15 : 1})`,
                    zIndex: isHovered ? 20 : 5,
                    animation: isVisible ? `fadeInScale 0.8s ease-out ${index * 0.15}s forwards` : 'none',
                    opacity: isVisible ? 1 : 0,
                  }}
                  onMouseEnter={() => setHoveredHobby(hobby.name)}
                  onMouseLeave={() => setHoveredHobby(null)}
                >
                  {/* Hover Glow */}
                  {isHovered && (
                    <div 
                      className="absolute inset-0 rounded-3xl blur-2xl opacity-60"
                      style={{
                        background: hobby.color,
                        transform: 'scale(1.5)',
                      }}
                    />
                  )}

                  {/* Card */}
                  <div 
                    className=" relative w-24 h-24  sx430:w-32 sx430:h-32  sx650:w-40 sx650:h-40 rounded-3xl backdrop-blur-md cursor-pointer transition-all duration-300 "
                    style={{
                      background: isHovered 
                        ? 'rgba(15, 23, 42, 0.9)' 
                        : 'rgba(15, 23, 42, 0.6)',
                      border: isHovered 
                        ? '2px solid rgba(147, 197, 253, 0.5)' 
                        : '1px solid rgba(100, 116, 139, 0.3)',
                      boxShadow: isHovered 
                        ? '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(147, 197, 253, 0.3)' 
                        : '0 10px 30px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    {/* Icon */}
                    <div 
                      className="absolute top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all duration-300"
                      style={{
                        background: hobby.color,
                        boxShadow: isHovered ? '0 10px 30px rgba(0, 0, 0, 0.4)' : '0 5px 15px rgba(0, 0, 0, 0.3)',
                        animation: isHovered ? 'float 3s ease-in-out infinite' : 'none',
                      }}
                    >
                      {hobby.icon}
                    </div>

                    {/* Name */}
                    <div className="absolute bottom-6 left-0 right-0 text-center px-3">
                      <h3 className="text-white font-bold text-sm mb-1">{hobby.name}</h3>
                      {isHovered && (
                        <p className="text-slate-400 text-xs leading-tight">
                          {hobby.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hobbies;