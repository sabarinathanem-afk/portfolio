import React, { useEffect, useRef, useState } from 'react';

export const OrbitSphere = () => {
  const canvasRef = useRef(null);
  const isDragging = useRef(false);
  const startMouse = useRef({ x: 0, y: 0 });
  const speed = useRef({ x: 0.005, y: 0.005 });
  const rotation = useRef({ x: 0, y: 0 });

  const skills = [
    "React", "FastAPI", "Python", "MongoDB", "MySQL", 
    "TypeScript", "Tailwind", "JavaScript", "Node.js", 
    "Express", "Git", "GitHub", "Postman", "CSS", 
    "HTML", "Render", "VS Code", "UI/UX"
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frameId;

    const size = Math.min(canvas.parentElement.clientWidth, 400);
    canvas.width = size;
    canvas.height = size;
    const radius = size * 0.4;
    const cx = size / 2;
    const cy = size / 2;

    // Distribute tags evenly on sphere using Fibonacci spiral
    const tags = skills.map((text, index) => {
      const phi = Math.acos(-1 + (2 * index) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      return {
        text,
        x3d: radius * Math.sin(phi) * Math.cos(theta),
        y3d: radius * Math.sin(phi) * Math.sin(theta),
        z3d: radius * Math.cos(phi)
      };
    });

    const rotateX = (tag, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = tag.y3d * cos - tag.z3d * sin;
      const z1 = tag.z3d * cos + tag.y3d * sin;
      tag.y3d = y1;
      tag.z3d = z1;
    };

    const rotateY = (tag, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = tag.x3d * cos - tag.z3d * sin;
      const z1 = tag.z3d * cos + tag.x3d * sin;
      tag.x3d = x1;
      tag.z3d = z1;
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Slower automatic spin
      if (!isDragging.current) {
        speed.current.x *= 0.95;
        speed.current.y *= 0.95;
        if (Math.abs(speed.current.x) < 0.002) speed.current.x = 0.002;
        if (Math.abs(speed.current.y) < 0.002) speed.current.y = 0.002;
      }

      tags.forEach(tag => {
        rotateX(tag, speed.current.x);
        rotateY(tag, speed.current.y);

        // Perspective projection
        const focalLength = size * 0.8;
        const scale = focalLength / (focalLength + tag.z3d);
        const x2d = cx + tag.x3d * scale;
        const y2d = cy + tag.y3d * scale;

        // Depth configurations
        const alpha = (tag.z3d + radius) / (2 * radius) * 0.75 + 0.25;
        const fontSize = Math.floor(11 + scale * 5);

        ctx.save();
        ctx.font = `bold ${fontSize}px 'Outfit', sans-serif`;
        
        // Depth coloring - back is dark gray, front is cyan/purple
        if (tag.z3d > 0) {
          ctx.fillStyle = `rgba(156, 163, 175, ${alpha * 0.5})`; // tailwind gray-400
        } else {
          // Front tags are colorful and glowy
          const grad = ctx.createLinearGradient(x2d - 20, y2d, x2d + 20, y2d);
          grad.addColorStop(0, '#06B6D4'); // cyan
          grad.addColorStop(1, '#8B5CF6'); // purple
          ctx.fillStyle = grad;
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(6, 182, 212, 0.4)';
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tag.text, x2d, y2d);
        ctx.restore();
      });

      frameId = requestAnimationFrame(render);
    };
    render();

    // Mouse Drag events to spin sphere
    const handleMouseDown = (e) => {
      isDragging.current = true;
      const rect = canvas.getBoundingClientRect();
      startMouse.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      const rect = canvas.getBoundingClientRect();
      const currentMouse = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };

      const dx = currentMouse.x - startMouse.current.x;
      const dy = currentMouse.y - startMouse.current.y;

      speed.current = {
        x: -dy * 0.0005,
        y: dx * 0.0005
      };

      startMouse.current = currentMouse;
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    // Mobile touch events
    const handleTouchStart = (e) => {
      if (e.touches.length === 0) return;
      isDragging.current = true;
      const rect = canvas.getBoundingClientRect();
      startMouse.current = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    };

    const handleTouchMove = (e) => {
      if (!isDragging.current || e.touches.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const currentMouse = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };

      const dx = currentMouse.x - startMouse.current.x;
      const dy = currentMouse.y - startMouse.current.y;

      speed.current = {
        x: -dy * 0.0005,
        y: dx * 0.0005
      };

      startMouse.current = currentMouse;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    
    canvas.addEventListener('touchstart', handleTouchStart);
    canvas.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleMouseUp);

    const handleResize = () => {
      const newSize = Math.min(canvas.parentElement.clientWidth, 400);
      canvas.width = newSize;
      canvas.height = newSize;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="flex items-center justify-center w-full h-full relative cursor-grab active:cursor-grabbing">
      <canvas ref={canvasRef} className="mx-auto" />
      {/* Visual Instruction Overlay */}
      <div className="absolute bottom-2 text-center text-[10px] text-gray-500 uppercase tracking-widest font-outfit select-none pointer-events-none">
        Drag to Orbit Skills
      </div>
    </div>
  );
};
