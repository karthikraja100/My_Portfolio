import React from 'react';

const LiveProjectButton: React.FC = () => {
  return (
    <button
      id="live-project-btn"
      className="
        px-8 py-3 sm:px-10 sm:py-3.5
        text-sm sm:text-base
        rounded-full
        border-2 border-[#D7E2EA]
        text-[#D7E2EA]
        font-medium
        uppercase
        tracking-widest
        transition-colors duration-200
        hover:bg-[#D7E2EA]/10
        cursor-pointer
      "
      style={{ fontFamily: "'Kanit', sans-serif", background: 'transparent' }}
    >
      Live Project
    </button>
  );
};

export default LiveProjectButton;
