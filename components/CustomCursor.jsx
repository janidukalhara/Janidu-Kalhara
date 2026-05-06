'use client';
import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    let rafId;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 20}px, ${ringY - 20}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    const onOver = (e) => {
      const t = e.target;
      if (t.closest('a, button, [data-hover], input, textarea')) setHovering(true);
      else setHovering(false);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', onOver);
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{ boxShadow: '0 0 10px #00f5ff' }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border border-cyan-400/60 transition-[width,height,opacity] duration-200 hidden md:block ${
          hovering ? 'w-16 h-16 -ml-4 -mt-4 opacity-100' : 'w-10 h-10 opacity-70'
        }`}
        style={{
          boxShadow: '0 0 20px rgba(0,245,255,0.4), inset 0 0 10px rgba(0,245,255,0.2)',
        }}
      />
    </>
  );
}
