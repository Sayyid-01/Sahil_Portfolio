import React from 'react'
import { useMemo } from 'react'

const Stars = () => {

    // Generate random stars for background
    const stars = useMemo(() => {
      return Array.from({ length:40 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.5 + 0.3,
      }));
    }, []);

  return (
    <div>
      <>
        <style>
          {`
          @keyframes twinkle {
            0%, 100% {
              opacity: 0.3;
            }
            50% {
              opacity: 0.6;
            }
          }

          @keyframes shooting-star-1 {
            0%, 100% {
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
          }

          @keyframes shooting-star-2 {
            0%, 100% {
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
          }`}
        </style>

        <div>
          {/* Animated stars background */}
          <div className="absolute inset-0 overflow-hidden">
            {stars.map((star) => (
              <div
                key={star.id}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
                  boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.5)`,
                }}
              />
            ))}
          </div>

          {/* Shooting stars */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: '20%',
                left: '-5%',
                boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.8)',
                animation: 'shooting-star-1 3s ease-in-out 2s infinite',
              }}
            />
            <div
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: '60%',
                left: '-5%',
                boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.8)',
                animation: 'shooting-star-2 4s ease-in-out 5s infinite',
              }}
            />
          </div>
        </div>
      </>
    </div>
  )
}

export default Stars