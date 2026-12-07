'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface VideoPlaceholderProps {
  title: string;
  description: string;
  index?: number;
}

export default function VideoPlaceholder({ title, description, index = 0 }: VideoPlaceholderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseEnter = () => {
      gsap.to(playRef.current, {
        scale: 1.1,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(playRef.current, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    containerRef.current?.addEventListener('mouseenter', handleMouseEnter);
    containerRef.current?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      containerRef.current?.removeEventListener('mouseenter', handleMouseEnter);
      containerRef.current?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video bg-gradient-to-br from-panel to-dark border border-line rounded overflow-hidden group cursor-pointer"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-50">
        <div
          className="absolute inset-0 bg-gradient-to-r from-accent/20 via-transparent to-accent/20"
          style={{
            animation: `shimmer 3s infinite`,
          }}
        ></div>
      </div>

      {/* Play button */}
      <div
        ref={playRef}
        className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform"
      >
        <div className="w-16 h-16 bg-accent/20 border-2 border-accent rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-accent/30 transition">
          <div className="w-0 h-0 border-l-8 border-t-5 border-b-5 border-l-accent border-t-transparent border-b-transparent ml-1"></div>
        </div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Info overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
        <h4 className="text-accent-bright font-display font-bold mb-2">{title}</h4>
        <p className="text-muted text-sm">{description}</p>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
