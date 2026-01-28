import React, { useEffect, useState } from 'react';

export const MouseTrail: React.FC = () => {
  const [trails, setTrails] = useState<Array<{ id: number; x: number; y: number; life: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setTrails(prev => [
        ...prev,
        { id: Date.now(), x: e.clientX, y: e.clientY, life: 1 }
      ]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTrails(prev => 
        prev
          .map(t => ({ ...t, life: t.life - 0.02 }))
          .filter(t => t.life > 0)
      );
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {trails.map(trail => (
        <div
          key={trail.id}
          className="absolute rounded-full bg-green-500 blur-sm"
          style={{
            left: trail.x,
            top: trail.y,
            width: '10px',
            height: '10px',
            transform: 'translate(-50%, -50%)',
            opacity: trail.life,
            transition: 'opacity 0.1s linear',
          }}
        />
      ))}
    </div>
  );
};
