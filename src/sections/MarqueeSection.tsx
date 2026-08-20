import React, { useEffect, useRef, useState } from 'react';

const images = [
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMnQ3am45dnA3eGtwZ2NhNmloOTRibzNqMHUzMmhmcnpxcXYxbHc2cSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/coxQHKASG60HrHtvkt/giphy.gif',
  'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExeGtrZmxkbjNwbW5wbTRsM2R6djBpcXNtZWQyejA4bXh0cDBvdDFuOSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oKIPEqDGUULpEU0aQ/giphy.gif',
  'https://auxin.io/wp-content/uploads/2023/10/powerbi-1.png',
  'https://i.pinimg.com/originals/f9/85/78/f98578a4f210b726dfea429f68c0c05b.gif',
  'https://i.pinimg.com/originals/9c/8c/db/9c8cdbb2bd7b637edd5b3a767b74153a.gif',
  'https://www.pedroalonso.net/blog/ollama_part_1_intro/embedding-models.png',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3VqNnlsbTQzdHhlcDIzOTU2OHAwdDZlaTlienlrdHZyMXRuZG4wOSZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/vISmwpBJUNYzukTnVx/giphy.gif',
  'https://logowik.com/content/uploads/images/731_java.jpg',
  'https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/246063576/original/e8e22668f142a18b59f8973d7f47583b8aa982cf/edit-html-and-css-to-your-webpage.png',
];

const row1 = images.slice(0, 3);
const row2 = images.slice(3, 6);
const row3 = images.slice(6, 9);

const row1Images = [...row1, ...row1];
const row2Images = [...row2, ...row2];
const row3Images = [...row3, ...row3];

const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;

      animationFrameId = requestAnimationFrame(() => {
        // Gentler scroll speed so it doesn't fly off screen
        const scrollOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.15;
        setOffset(scrollOffset);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const imageClass = "rounded-xl md:rounded-2xl object-cover flex-shrink-0 w-[28vw] sm:w-[45vw] md:w-[31vw] aspect-[3/2] shadow-lg opacity-85 hover:opacity-100 transition-opacity duration-300";

  return (
    <section
      ref={sectionRef}
      id="marquee"
      className="pt-16 sm:pt-24 md:pt-32 pb-12 overflow-hidden flex flex-col gap-4 sm:gap-6"
      style={{ background: '#0C0C0C' }}
    >
      {/* Row 1 - Moves Right */}
      <div
        className="flex gap-4 sm:gap-6 w-max"
        style={{
          // Start slightly shifted left (-25%) so it has room to move right
          transform: `translateX(calc(-25% + ${offset}px))`,
          willChange: 'transform',
        }}
      >
        {row1Images.map((src, i) => (
          <img key={`row1-${i}`} src={src} alt={`Tech Stack ${i}`} loading="lazy" className={imageClass} />
        ))}
      </div>

      {/* Row 2 - Moves Left */}
      <div
        className="flex gap-4 sm:gap-6 w-max"
        style={{
          transform: `translateX(calc(-10% - ${offset}px))`,
          willChange: 'transform',
        }}
      >
        {row2Images.map((src, i) => (
          <img key={`row2-${i}`} src={src} alt={`Tech Stack ${i}`} loading="lazy" className={imageClass} />
        ))}
      </div>

      {/* Row 3 - Moves Right */}
      <div
        className="flex gap-4 sm:gap-6 w-max"
        style={{
          transform: `translateX(calc(-30% + ${offset}px))`,
          willChange: 'transform',
        }}
      >
        {row3Images.map((src, i) => (
          <img key={`row3-${i}`} src={src} alt={`Tech Stack ${i}`} loading="lazy" className={imageClass} />
        ))}
      </div>
    </section>
  );
};

export default MarqueeSection;