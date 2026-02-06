
import React, { useEffect, useRef } from 'react';

interface DividerProps {
  vertical?: boolean;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({ vertical = false, className = "" }) => {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );

    if (lineRef.current) {
      observer.observe(lineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (vertical) {
    return (
      <div 
        ref={lineRef}
        className={`draw-line-v w-[2px] bg-brandCyan mx-auto ${className}`}
      />
    );
  }

  return (
    <div className={`flex justify-center w-full ${className}`}>
      <div 
        ref={lineRef}
        className="draw-line h-[2px] bg-brandCyan"
      />
    </div>
  );
};
