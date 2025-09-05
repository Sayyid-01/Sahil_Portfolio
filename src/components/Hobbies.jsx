import React, { useState, useEffect, useRef } from 'react';

const hobbies = [
  { name: "Traveling", icon: "/assets/hobbies/travelling.jpg", color: "from-orange-500/20 to-red-500/20", border: "border-orange-500/30" },
  { name: "Photography", icon: "/assets/hobbies/photography.jpeg", color: "from-purple-500/20 to-pink-500/20", border: "border-purple-500/30" },
  { name: "Biking", icon: "/assets/hobbies/biking.avif", color: "from-green-500/20 to-emerald-500/20", border: "border-green-500/30" },
  { name: "Music", icon: "/assets/hobbies/music.jpg", color: "from-blue-500/20 to-cyan-500/20", border: "border-blue-500/30" },
  { name: "Reading", icon: "/assets/hobbies/reading.jpeg", color: "from-amber-500/20 to-yellow-500/20", border: "border-amber-500/30" },
  { name: "Coding", icon: "/assets/hobbies/coding.jpg", color: "from-cyan-500/20 to-blue-500/20", border: "border-cyan-500/30" }
];

const Hobbies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate cards one by one
          hobbies.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, index]);
            }, index * 100);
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
      id='hobbies'
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl top-1/4 left-1/4"></div>
        <div className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/8 to-blue-500/8 blur-3xl bottom-1/4 right-1/4"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full mb-6">
            <span className="text-purple-300 text-sm font-medium tracking-wide uppercase">What I Love</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">My </span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">Hobbies</span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Beyond coding, I'm passionate about exploring life through various creative and adventurous pursuits.
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {hobbies.map((hobby, index) => (
            <div 
              key={hobby.name}
              className={`group relative transition-all duration-700 ${
                visibleCards.includes(index) 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`relative bg-gradient-to-br ${hobby.color} backdrop-blur-sm border ${hobby.border} rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10 group-hover:-translate-y-2`}>
                
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={hobby.icon} 
                    alt={hobby.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                    onError={(e) => {
                      // Fallback for missing images
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 items-center justify-center text-slate-400 text-4xl font-bold hidden">
                    {hobby.name.charAt(0)}
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                  
                  {/* Floating Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <h3 className="text-white text-xl font-bold mb-3 group-hover:text-purple-300 transition-colors duration-300">
                    {hobby.name}
                  </h3>
                  
                  {/* Description based on hobby */}
                  <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                    {hobby.name === 'Traveling' && 'Exploring new places and cultures around the world.'}
                    {hobby.name === 'Photography' && 'Capturing moments and beauty through the lens.'}
                    {hobby.name === 'Biking' && 'Adventure rides and exploring scenic routes.'}
                    {hobby.name === 'Music' && 'Listening to various genres and discovering new artists.'}
                    {hobby.name === 'Reading' && 'Books, articles, and expanding knowledge horizons.'}
                    {hobby.name === 'Coding' && 'Building projects and exploring new technologies.'}
                  </p>
                  
                  {/* Bottom decoration */}
                  <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-red-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Quote */}
        <div className={`mt-20 text-center transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="max-w-3xl mx-auto">
            <blockquote className="text-xl md:text-2xl text-slate-300 font-light italic mb-4">
              "Life is about balance - coding fuels my career, hobbies fuel my soul."
            </blockquote>
            <div className="w-24 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hobbies;