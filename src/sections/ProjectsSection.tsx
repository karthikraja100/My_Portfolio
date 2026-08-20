import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import dashboardImg from '../Dashbord.png';
import weeklyReportImg from '../Weekly Report.png';
import heatMapImg from '../HeatMap.png';

const projects = [
  {
    number: '01',
    category: 'AI / Web',
    name: 'Eat-Sleep-Train-Repeat',
    col1Img1: dashboardImg,
    col1Img2: weeklyReportImg,
    col2Img: heatMapImg,
  },
  // {
  //   number: '02',
  //   category: 'Java / SQL',
  //   name: 'Library Management',
  //   col1Img1:
  //     'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
  //   col1Img2:
  //     'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
  //   col2Img:
  //     'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  // },
  // {
  //   number: '03',
  //   category: 'Java / SpringBoot',
  //   name: 'Employee Management',
  //   col1Img1:
  //     'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
  //   col1Img2:
  //     'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
  //   col2Img:
  //     'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  // },
];

const totalCards = projects.length;

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, containerRef }) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(
    scrollYProgress,
    [index / totalCards, 1],
    [1, targetScale]
  );

  const borderRadius = 'clamp(40px, 5vw, 60px)';

  return (
    <div
      className="h-[85vh] flex items-start justify-center sticky"
      style={{ top: `${index === 0 ? 96 : index === 1 ? 104 : 112}px` }}
    >
      <motion.div
        className="
          w-full
          border-2 border-[#D7E2EA]
          p-4 sm:p-6 md:p-8
          flex flex-col gap-4 sm:gap-6
          origin-top
        "
        style={{
          background: '#0C0C0C',
          borderRadius,
          scale,
          top: `${index * 28}px`,
          position: 'relative',
          maxHeight: 'calc(85vh - 24px)',
          overflow: 'hidden',
        }}
      >
        {/* Top row */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
          {/* Number */}
          <span
            className="font-black leading-none flex-shrink-0"
            style={{
              fontSize: 'clamp(3rem, 8vw, 120px)',
              color: '#D7E2EA',
              opacity: 0.3,
            }}
          >
            {project.number}
          </span>

          {/* Category + Name */}
          <div className="flex-1 min-w-0">
            <p
              className="font-light uppercase tracking-widest"
              style={{ color: '#D7E2EA', opacity: 0.6, fontSize: 'clamp(0.7rem, 1.2vw, 1rem)' }}
            >
              {project.category}
            </p>
            <p
              className="font-medium uppercase tracking-tight leading-tight"
              style={{ color: '#D7E2EA', fontSize: 'clamp(1.2rem, 2.5vw, 2.5rem)' }}
            >
              {project.name}
            </p>
          </div>

          {/* Live Project button */}
          <div className="flex-shrink-0">
            <LiveProjectButton />
          </div>
        </div>

        {/* Bottom row: image grid */}
        <div className="flex gap-3 sm:gap-4 flex-1 min-h-0 overflow-hidden">
          {/* Left column: 40% */}
          <div className="flex flex-col gap-3 sm:gap-4" style={{ width: '40%' }}>
            <img
              src={project.col1Img1}
              alt={`${project.name} preview 1`}
              loading="lazy"
              className="object-cover w-full"
              style={{
                borderRadius: 'clamp(20px, 3vw, 40px)',
                height: 'clamp(130px, 16vw, 230px)',
              }}
            />
            <img
              src={project.col1Img2}
              alt={`${project.name} preview 2`}
              loading="lazy"
              className="object-cover w-full"
              style={{
                borderRadius: 'clamp(20px, 3vw, 40px)',
                height: 'clamp(160px, 22vw, 340px)',
              }}
            />
          </div>

          {/* Right column: 60% */}
          <div className="flex flex-1" style={{ width: '60%' }}>
            <img
              src={project.col2Img}
              alt={`${project.name} main preview`}
              loading="lazy"
              className="object-cover w-full h-full"
              style={{
                borderRadius: 'clamp(20px, 3vw, 40px)',
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="projects"
      className="
        rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
        -mt-10 sm:-mt-12 md:-mt-14
        z-10 relative
        px-5 sm:px-8 md:px-10
        pt-20 sm:pt-24 md:pt-32
        pb-20
      "
      style={{ background: '#0C0C0C' }}
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      {/* Cards container */}
      <div ref={containerRef}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            containerRef={containerRef}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
