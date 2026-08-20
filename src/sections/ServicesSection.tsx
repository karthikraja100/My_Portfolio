import React from 'react';
import FadeIn from '../components/FadeIn';

const services = [
  {
    number: '01',
    name: 'Intern - Digital Innovation Dojo',
    description:
      'ELGI Equipments Ltd (May 2025 - Sep 2025). Automated translations using Ollama LLM, built Power BI dashboards, and created ETL pipelines in Python.',
  },
  {
    number: '02',
    name: 'Data Analytics Mentor',
    description:
      'CodeTech (May 2026 - Present). Mentoring students in Data Analytics, facilitating live technical sessions, and guiding hands-on assignments.',
  },
  {
    number: '03',
    name: 'Publications',
    description:
      'Authored & Presented "Eat-Sleep-Train-Repeat" at AICTE-VAANI Conference (Aug 2025), proposing an AI-driven system to prevent overtraining.',
  },
  {
    number: '04',
    name: 'Education',
    description:
      'M.Sc. Software Systems - KG College of Arts and Science (GPA: 8.5, 2022-2027). Passed HSLC and SSLC with 86%.',
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="
        rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
        px-5 sm:px-8 md:px-10
        py-20 sm:py-24 md:py-32
      "
      style={{ background: '#FFFFFF' }}
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{
            color: '#0C0C0C',
            fontSize: 'clamp(3rem, 12vw, 160px)',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          Experience
        </h2>
      </FadeIn>

      {/* Service items */}
      <div className="max-w-5xl mx-auto">
        {services.map((service, index) => (
          <FadeIn key={service.number} delay={index * 0.1} y={30}>
            <div
              className="
                flex items-start gap-6 md:gap-10
                py-8 sm:py-10 md:py-12
              "
              style={{
                borderTop: index === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
                borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
              }}
            >
              {/* Number */}
              <span
                className="font-black flex-shrink-0 leading-none"
                style={{
                  fontSize: 'clamp(3rem, 10vw, 140px)',
                  color: '#0C0C0C',
                  lineHeight: 1,
                }}
              >
                {service.number}
              </span>

              {/* Name + Description */}
              <div className="flex flex-col justify-center gap-2 pt-1">
                <span
                  className="font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)', color: '#0C0C0C' }}
                >
                  {service.name}
                </span>
                <p
                  className="font-light leading-relaxed max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    color: '#0C0C0C',
                    opacity: 0.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
