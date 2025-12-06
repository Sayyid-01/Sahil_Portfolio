import React, { useMemo, useState, useEffect, useRef } from "react";
import Stars from "./Stars";


const SKILLS = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61DAFB" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", color: "#F7DF1E" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", color: "#3178C6" },
  { name: "Next.js", src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg", color: "#000000" },
  { name: "Tailwind", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", color: "#06B6D4" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", color: "#339933" },
  { name: "Express", src: "https://cdn.simpleicons.org/express", color: "#000000" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg", color: "#F05032" },
  { name: "GitHub", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", color: "#181717" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg", color: "#4169E1" },
  { name: "HTML5", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", color: "#E34F26" },
  { name: "CSS3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", color: "#1572B6" },
  { name: "MongoDB", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-plain.svg", color: "#47A248" },
  { name: "NPM", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg", color: "#CB3837" },
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "#3776AB" },
  { name: "SQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", color: "#4479A1" },
  { name: "redux toolkit", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg", color: "#764ABC" },
  { name: "Rest API", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-plain.svg", color: "#FF6C37" },
  { name: "Bootstrap", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-plain.svg", color: "#7952B3" },
  { name: "Shadcn UI", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg", color: "#007FFF" },
];

export default function SkillsFloating() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const animationRef = useRef(null);
  const inactivityTimerRef = useRef(null);



  // Distribute skills in a sphere using proper spherical coordinates
  const items = useMemo(() => {
    const radius = 220; // sphere radius

    return SKILLS.map((skill, i) => {
      // Use golden angle for better distribution
      const phi = Math.acos(1 - 2 * (i + 0.5) / SKILLS.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      return {
        ...skill,
        x,
        y,
        z,
      };
    });
  }, []);

  // Auto-rotation animation
  useEffect(() => {
    if (!autoRotate || isDragging) return;

    let startTime = Date.now();
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      setRotation(prev => ({
        x: Math.sin(elapsed * 0.3) * 15,
        y: prev.y + 0.5, // Continuous rotation
      }));
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [autoRotate, isDragging]);

  // Project 3D coordinates to 2D
  const project3D = (x, y, z, rotX, rotY) => {
    // Rotate around Y axis
    const cosY = Math.cos((rotY * Math.PI) / 180);
    const sinY = Math.sin((rotY * Math.PI) / 180);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    // Rotate around X axis
    const cosX = Math.cos((rotX * Math.PI) / 180);
    const sinX = Math.sin((rotX * Math.PI) / 180);
    const y1 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    // Perspective projection with stronger depth effect
    const perspective = 800;
    const scale = perspective / (perspective + z2);

    return {
      x: x1 * scale,
      y: y1 * scale,
      z: z2,
      scale: scale * 1.1, // Amplify size difference
    };
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setAutoRotate(false);
    setLastMousePos({ x: e.clientX, y: e.clientY });

    // Clear any existing timer
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const deltaX = e.clientX - lastMousePos.x;
      const deltaY = e.clientY - lastMousePos.y;

      setRotation(prev => ({
        x: prev.x - deltaY * 0.5,
        y: prev.y + deltaX * 0.5,
      }));

      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);

    // Start a 3-second timer to resume auto-rotation
    inactivityTimerRef.current = setTimeout(() => {
      setAutoRotate(true);
    }, 3000);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, lastMousePos]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, []);

  return (
    <>

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-950 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden" id="skills">
        {/* Animated stars background */}
        <Stars />

        <div className="w-full max-w-4xl relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 `}>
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

          <div
            className="relative mx-auto cursor-grab active:cursor-grabbing select-none"
            style={{
              width: "min(90vw, 600px)",
              height: "min(90vw, 600px)",
              maxWidth: "600px",
              maxHeight: "600px",
              perspective: "1000px",
            }}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseUp}
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-radial from-blue-500/20 to-transparent rounded-full blur-3xl" />

            {/* 3D sphere container */}
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              {items.map((skill, idx) => {
                const projected = project3D(skill.x, skill.y, skill.z, rotation.x, rotation.y);
                const isHovered = hoveredSkill === skill.name;
                const isFront = projected.z < 0;

                // Calculate opacity and size based on z-position (depth)
                const depthFactor = 1 - (projected.z + 220) / 440; // normalized 0 to 1
                const opacity = 0.2 + depthFactor * 0.8;
                const baseSize = 40 + depthFactor * 20; // 40px to 60px based on depth

                return (
                  <div
                    key={skill.name + idx}
                    className="absolute transition-all duration-200 cursor-pointer"
                    style={{
                      transform: `translate(-50%, -50%) translate(${projected.x}px, ${projected.y}px)`,
                      zIndex: Math.round(projected.z + 300),
                      opacity: isHovered ? 1 : opacity,
                      pointerEvents: isFront ? 'auto' : 'none',
                    }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div
                      className="relative group"
                      style={{
                        transform: `scale(${projected.scale * (isHovered ? 1.15 : 1)})`,
                        filter: isHovered
                          ? 'drop-shadow(0 10px 25px rgba(0,0,0,0.3))'
                          : 'drop-shadow(0 4px 10px rgba(0,0,0,0.15))',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {/* Glow effect on hover */}
                      {isHovered && (
                        <div
                          className="absolute inset-0 rounded-full blur-xl animate-pulse"
                          style={{
                            background: skill.color,
                            opacity: 0.4,
                            transform: `scale(${1.6 + projected.scale * 0.4})`,
                          }}
                        />
                      )}

                      {/* Skill bubble */}
                      <div
                        className="relative flex items-center justify-center bg-white rounded-full border-2 transition-all duration-300"
                        style={{
                          width: baseSize * (isHovered ? 1.2 : 1),
                          height: baseSize * (isHovered ? 1.2 : 1),
                          borderColor: isHovered ? skill.color : 'rgba(255, 255, 255, 0.3)',
                          boxShadow: isHovered ? `0 0 30px ${skill.color}80` : 'none',
                        }}
                      >
                        <img
                          src={skill.src}
                          alt={skill.name}
                          className="transition-all duration-300"
                          style={{
                            width: baseSize * (isHovered ? 0.7 : 0.55),
                            height: baseSize * (isHovered ? 0.7 : 0.55),
                            objectFit: "contain",
                          }}
                          draggable="false"
                        />
                      </div>

                      {/* Tooltip */}
                      {isHovered && (
                        <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap z-50">
                          <div
                            className="px-3 py-1.5 rounded-lg text-white text-sm font-semibold shadow-2xl"
                            style={{ backgroundColor: skill.color }}
                          >
                            {skill.name}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


