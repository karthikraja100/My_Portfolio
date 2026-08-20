import React from 'react';

const ContactButton: React.FC = () => {
  return (
    <a
      id="contact-btn"
      href="#contact"
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
        outline: '2px solid white',
        outlineOffset: '-3px',
        borderRadius: '9999px',
        border: 'none',
        cursor: 'pointer',
        fontFamily: "'Kanit', sans-serif",
        color: 'white',
        fontWeight: 500,
        textTransform: 'uppercase',
        letterSpacing: '0.15em',
        textDecoration: 'none',
        display: 'inline-block',
      }}
      className="px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-opacity hover:opacity-90"
    >
      Contact Me
    </a>
  );
};

export default ContactButton;

