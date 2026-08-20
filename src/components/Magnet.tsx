import React, { useRef, useCallback } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isActive = useRef(false);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;

      const inZoneX = Math.abs(e.clientX - rect.left) < rect.width / 2 + padding &&
        Math.abs(e.clientX - rect.right) < rect.width / 2 + padding;
      const inZoneY = Math.abs(e.clientY - rect.top) < rect.height / 2 + padding &&
        Math.abs(e.clientY - rect.bottom) < rect.height / 2 + padding;

      const inBounds =
        e.clientX > rect.left - padding &&
        e.clientX < rect.right + padding &&
        e.clientY > rect.top - padding &&
        e.clientY < rect.bottom + padding;

      void inZoneX;
      void inZoneY;

      if (inBounds) {
        if (!isActive.current) {
          ref.current.style.transition = activeTransition;
          isActive.current = true;
        }
        ref.current.style.transform = `translate3d(${distX / strength}px, ${distY / strength}px, 0)`;
        ref.current.style.willChange = 'transform';
      } else {
        if (isActive.current) {
          ref.current.style.transition = inactiveTransition;
          ref.current.style.transform = 'translate3d(0, 0, 0)';
          isActive.current = false;
        }
      }
    },
    [padding, strength, activeTransition, inactiveTransition]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transition = inactiveTransition;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
    isActive.current = false;
  }, [inactiveTransition]);

  React.useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <div ref={ref} className={className} onMouseLeave={handleMouseLeave} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
};

export default Magnet;
