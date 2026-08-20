import React from 'react';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import Magnet from '../components/Magnet';
import conferenceImg from '../conference.jpg';
import publicSpeakingImg from '../public_speaking.jpg';

const skillData = [
  'Java',
  'Python',
  'Spring Boot',
  'Django',
  'HTML/CSS',
  'SQL',
  'Ollama',
  'LangChain',
  'Pandas',
  'Power BI',
];

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="
        relative min-h-screen flex items-center justify-center
        px-6 sm:px-8 md:px-10 py-16 sm:py-20
      "
      style={{ background: '#0C0C0C', overflow: 'hidden' }}
    >
      {/* Subtle grid pattern background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          backgroundImage:
            'linear-gradient(rgba(215,226,234,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,0.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Decorative 3D images - Top elements (Moon & Lego) removed for a cleaner look */}

      {/* Bottom-left: 3D object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none z-0"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D object"
          className="w-[120px] sm:w-[140px] md:w-[180px] object-contain opacity-60 md:opacity-80"
        />
      </FadeIn>

      {/* Bottom-right: 3D group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none z-0"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D group"
          className="w-[150px] sm:w-[170px] md:w-[220px] object-contain opacity-60 md:opacity-80"
        />
      </FadeIn>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Conference Photo + Bio side by side */}
        <FadeIn delay={0.15} y={30} className="w-full max-w-[900px] mt-12 sm:mt-16">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 px-2 sm:px-0">

            {/* Conference Photo Card */}
            <div className="relative flex-shrink-0 group">
              {/* Glowing border effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 rounded-2xl blur-sm opacity-50 group-hover:opacity-80 transition duration-700"></div>
              <div
                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                style={{ width: 'clamp(220px, 30vw, 300px)' }}
              >
                <img
                  src={conferenceImg}
                  alt="Karthikraja at a conference"
                  className="w-full h-auto object-cover"
                  style={{ aspectRatio: '3/4', objectPosition: 'center top' }}
                />
                {/* Subtle overlay gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                {/* Label */}
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white/80 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                    Conference
                  </span>
                </div>
              </div>
            </div>

            {/* Bio Text */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
              <AnimatedText
                text="M.Sc. Software Systems student at KG College of Arts and Science with hands-on experience building AI translation pipelines using the Ollama LLM API at ELGI Equipments. Published AI researcher at the AICTE-VAANI Conference and active Data Analytics mentor. Dedicated to writing code that ships and transforming complex, real-world problems into clean, scalable software solutions."
                className="font-medium leading-relaxed max-w-[480px]"
                style={{
                  color: '#D7E2EA',
                  fontSize: 'clamp(1rem, 2vw, 1.35rem)',
                } as React.CSSProperties}
              />
            </div>
          </div>
        </FadeIn>

        {/* Public Speaking / Storytelling Event Highlight */}
        <FadeIn delay={0.18} y={30} className="w-full max-w-[900px] mt-16 sm:mt-24">
          <div className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-14 px-2 sm:px-0">

            {/* Storytelling Photo Card */}
            <div className="relative flex-shrink-0 group">
              {/* Glowing border effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 rounded-2xl blur-sm opacity-50 group-hover:opacity-80 transition duration-700"></div>
              <div
                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                style={{ width: 'clamp(220px, 30vw, 300px)' }}
              >
                <img
                  src={publicSpeakingImg}
                  alt="Public Speaking Event at Texavalley"
                  className="w-full h-auto object-cover"
                  style={{ aspectRatio: '3/4', objectPosition: 'center' }}
                />
                {/* Subtle overlay gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                {/* Label */}
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-white/80 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                    Storytelling
                  </span>
                </div>
              </div>
            </div>

            {/* Storytelling Text */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
              <AnimatedText
                text="New opportunities arise whenever we step out of our comfort zones. I attended a storytelling event at Fun City, Texavalley Mall in Erode. I was terrified to speak in front of experienced professionals and was 70% sure I wouldn't. But I tried with that remaining 30%. Surprisingly, there were no stammers—it built my confidence immensely, and the most beautiful part was that the audience appreciated my speech. It was a profound learning experience, and I will definitely continue improving myself."
                className="font-medium leading-relaxed max-w-[480px]"
                style={{
                  color: '#D7E2EA',
                  fontSize: 'clamp(1rem, 2vw, 1.35rem)',
                } as React.CSSProperties}
              />
            </div>

          </div>
        </FadeIn>

        {/* Tech Arsenal */}
        <FadeIn delay={0.2} y={30} className="w-full max-w-[800px] mt-16 sm:mt-20 px-4">
          <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 text-sm font-bold uppercase tracking-[0.2em] mb-8 text-center animate-pulse">
            Tech Arsenal
          </h3>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {skillData.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <Magnet padding={60} strength={4}>
                  <div className="relative group cursor-pointer">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                    <div className="relative flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 bg-[#0C0C0C] border border-white/10 rounded-full text-slate-300 text-sm sm:text-base font-semibold tracking-wide transition-all duration-300 group-hover:border-transparent group-hover:text-white">
                      <span className="relative z-10">{skill}</span>
                    </div>
                  </div>
                </Magnet>
              </motion.div>
            ))}
          </div>
        </FadeIn>

        {/* Contact button below */}
        <div className="mt-16 sm:mt-20 md:mt-24">
          <FadeIn delay={0.4} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;