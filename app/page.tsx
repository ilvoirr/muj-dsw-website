'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { League_Gothic } from 'next/font/google';

const leagueGothic = League_Gothic({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-gothic',
});

// --- MAIN HEADER BUTTON COMPONENT ---
interface RadialButtonProps {
  text: string;
  onClick?: () => void;
}

const RadialButton: React.FC<RadialButtonProps> = ({ text, onClick }) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty('--x', `${x}px`);
    btn.style.setProperty('--y', `${y}px`);
  };

  return (
    <button
      ref={btnRef}
      onMouseEnter={handleMouseEnter}
      onClick={onClick || ((e) => e.preventDefault())}
      className="group relative overflow-hidden isolate px-5 h-[3.5vh] flex items-center text-black transition-colors duration-300 ease-out hover:text-white bg-white flex-shrink-0"
    >
      <span className={`${leagueGothic.className} relative z-10 text-xl tracking-wider uppercase leading-none whitespace-nowrap`}>
        {text}
      </span>
      <span
        className="absolute bg-[#FF6700] rounded-full opacity-100 -translate-x-1/2 -translate-y-1/2 transition-all duration-350 ease-out w-0 h-0 group-hover:w-[400px] group-hover:h-[400px]"
        style={{
          top: 'var(--y)',
          left: 'var(--x)',
          zIndex: 0,
        }}
      />
    </button>
  );
};

// --- COLORED CENTER BUTTON COMPONENT ---
interface ColoredRadialButtonProps {
  text: string;
  onClick?: () => void;
}

const ColoredRadialButton: React.FC<ColoredRadialButtonProps> = ({ text, onClick }) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty('--x', `${x}px`);
    btn.style.setProperty('--y', `${y}px`);
  };

  return (
    <button
      ref={btnRef}
      onMouseEnter={handleMouseEnter}
      onClick={onClick || ((e) => e.preventDefault())}
      className={`
        group relative overflow-hidden isolate px-6 py-2 h-[3.5vh] flex items-center 
        bg-white text-[#281E32] border-2 border-[#281E32] rounded-sm
        transition-all duration-300 ease-out
        hover:bg-white hover:text-white hover:border-none
        flex-shrink-0
      `}
    >
      <span className={`${leagueGothic.className} relative z-10 text-2xl tracking-wider uppercase leading-none whitespace-nowrap`}>
        {text}
      </span>
      <span
        className={`
          absolute bg-[#281E32] rounded-full opacity-100 -translate-x-1/2 -translate-y-1/2
          transition-all duration-350 ease-out w-0 h-0
          group-hover:w-[400px] group-hover:h-[400px]
        `}
        style={{
          top: 'var(--y)',
          left: 'var(--x)',
          zIndex: 0,
        }}
      />
    </button>
  );
};

// --- MAIN PAGE ---
export default function Page() {
  // Array of team member image filenames
  const teamPhotos = [
    '1.jpg', '2.jpg', '3.jpg', '4.jpg',
    '5.jpg', '6.jpg', '7.jpg', '8.jpg',
    '9.jpg', '10.jpg', '11.jpg',
  ];

  // Scroll handler for Overview button
  const scrollToOverview = () => {
    window.scrollTo({
      top: window.innerHeight * 0.801, // scroll vertically to 99vh from top
      behavior: 'smooth',
    });
  };

  return (
    <div className="w-full" style={{ fontFamily: 'var(--font-gothic), League Gothic, Arial, sans-serif' }}>
      {/* --- STICKY HEADER --- */}
      <div className="w-full flex flex-col items-center sticky top-0 z-50 bg-white">
        {/* Top nav bar */}
        <div className="h-[6vh] w-full flex items-center justify-between border-b-2 border-gray-300">
          <div className="flex items-center pl-8 gap-4 flex-1 min-w-0">
            <span
              onClick={scrollToOverview}
              className={`${leagueGothic.className} text-xl text-black tracking-wider font-medium hover:underline cursor-pointer uppercase whitespace-nowrap`}
            >
              OVERVIEW
            </span>
            <RadialButton text="CLUBS and CHAPTERS" />
            <RadialButton text="MUJ FEST" />
            <RadialButton text="About" />
          </div>
          <span className={`${leagueGothic.className} text-2xl text-black tracking-wide font-bold pr-8 whitespace-nowrap flex-shrink-0`}>
            Directorate of Students' Welfare
          </span>
        </div>
        {/* Bottom logo bar */}
        <div className="h-[13.2vh] w-full flex items-center justify-start px-20">
          <Image
            src="/Untitled design.png"
            alt="Manipal Logo"
            width={200}
            height={80}
            className="h-[90%] w-auto object-contain"
            priority
          />
        </div>
      </div>

      {/* --- SCROLLING PAGE CONTENT --- */}
      <div className="w-full bg-white flex flex-col items-center justify-start relative">
        {/* Main Banner Image */}
        <div className="w-screen relative flex justify-center items-center">
          <Image
            src="/bg-manipal.png"
            alt="Manipal Campus"
            width={2500}
            height={1140}
            className="w-screen h-[45vh] object-cover object-[center_10%]"
            priority
          />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center items-center gap-8">
            <ColoredRadialButton text="Contact Us" />
            <ColoredRadialButton text="VISIT OUR CAMPUS" />
            <ColoredRadialButton text="LIFE AT MUJ" />
          </div>
        </div>

        {/* Second Image with Hover Effect */}
        <div className="relative w-screen m-2 overflow-hidden group">
          <Image
            src="/student-welfare.jpg"
            alt="Manipal Campus"
            width={2500}
            height={1140}
            className="w-screen object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-60 pointer-events-none transition-opacity duration-300"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-8 text-center pointer-events-none group-hover:pointer-events-auto">
            <p className={`${leagueGothic.className} text-white text-xl max-w-3xl`}>
              The Goal of DSW is to enhance the student experience by fostering connections <br />and helping our diverse community of students thrive intellectually, physically, spiritually, and personally.
            </p>
          </div>
        </div>

        {/* --- RESPONSIVE GRID/INFO SECTION (ORANGE) --- */}
        <div className="w-full h-[81vh] bg-[#FF6700]">
          <div className="w-full h-full flex items-center justify-center px-[4vw] py-[4vh]">
            <div className="w-full h-full grid grid-cols-3 gap-[1.5vh]">
              {/* Left Column */}
              <div className="flex flex-col gap-[1.5vh]">
                {/* Overview */}
                <div className="bg-white shadow-lg p-[clamp(1.9vh,1.15vw,2.4vh)] flex flex-col flex-1 transition-transform duration-300 hover:scale-102">
                  <h2 className={`${leagueGothic.className} text-[clamp(2.9vh,1.75vw,3.6vh)] font-bold text-[#FF6700] mb-[clamp(1.1vh,0.55vw,1.4vh)] tracking-wide uppercase`}>
                    Overview
                  </h2>
                  <div className="text-gray-800 text-[clamp(1.9vh,1.15vw,2.4vh)] leading-[clamp(2.6vh,1.5vw,3.1vh)] space-y-[clamp(1.4vh,0.8vw,1.9vh)] flex-1 overflow-y-auto">
                    <p>
                    The Directorate of Students' Welfare (DSW) is dedicated to addressing the full spectrum of student needs, covering both essential administrative requirements, such as documentation and financial aid, and their holistic personal development through various co-curricular programs.
                    </p>
                    <p>
                    This is accomplished through a collaborative framework where the DSW works synergistically with designated Nucleus Members from all academic and administrative departments. This model ensures a comprehensive and integrated approach to student support across all functional domains, fostering a supportive and enriching campus experience.
                    </p>
                  </div>
                </div>
                {/* Vision */}
                <div className="bg-white shadow-lg p-[clamp(1.9vh,1.15vw,2.4vh)] flex flex-col transition-transform duration-300 hover:scale-102">
                  <h2 className={`${leagueGothic.className} text-[clamp(2.9vh,1.75vw,3.6vh)] font-bold text-[#FF6700] mb-[clamp(1.1vh,0.55vw,1.4vh)] tracking-wide uppercase`}>
                    Vision
                  </h2>
                  <div className="text-gray-800 text-[clamp(1.9vh,1.15vw,2.4vh)] leading-[clamp(2.6vh,1.5vw,3.1vh)]">
                    <p>Embellish students with integrity and humane touch, nurture their talent...</p>
                  </div>
                </div>
              </div>

              {/* Middle Column */}
              <div className="flex flex-col gap-[1.5vh]">
                {/* Mission */}
                <div className="bg-white shadow-lg p-[clamp(1.9vh,1.15vw,2.4vh)] flex flex-col flex-1 transition-transform duration-300 hover:scale-102">
                  <h2 className={`${leagueGothic.className} text-[clamp(2.9vh,1.75vw,3.6vh)] font-bold text-[#FF6700] mb-[clamp(1.1vh,0.55vw,1.4vh)] tracking-wide uppercase`}>
                    Mission
                  </h2>
                  <div className="text-gray-800 text-[clamp(1.9vh,1.15vw,2.4vh)] leading-[clamp(2.6vh,1.5vw,3.1vh)] flex-1">
                    <ul className="space-y-[clamp(1.4vh,0.8vw,1.9vh)]">
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Facilitate multi skilled development.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Cultivate an environment that respects diversity...</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Understanding of students' needs.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Synergizing academic and co-curricular activities.</span>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* Values */}
                <div className="bg-white shadow-lg p-[clamp(1.9vh,1.15vw,2.4vh)] flex flex-col transition-transform duration-300 hover:scale-102">
                  <h2 className={`${leagueGothic.className} text-[clamp(2.9vh,1.75vw,3.6vh)] font-bold text-[#FF6700] mb-[clamp(1.1vh,0.55vw,1.4vh)] tracking-wide uppercase`}>
                    Values
                  </h2>
                  <div className="text-gray-800 text-[clamp(1.9vh,1.15vw,2.4vh)] leading-[clamp(2.6vh,1.5vw,3.1vh)]">
                    <ul className="space-y-[clamp(1.4vh,0.8vw,1.9vh)]">
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Accomplishment</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Honesty</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Integrity</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Teamwork</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF6700] mr-[clamp(1.1vh,0.55vw,1.4vh)] mt-[clamp(0.55vh,0.3vw,0.9vh)] flex-shrink-0">•</span>
                        <span>Sincerity</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column - Image */}
              <div className="bg-white shadow-lg overflow-hidden">
                <Image
                  src="/54.jpg"
                  alt="DSW Image"
                  width={800}
                  height={1200}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* --- NEW TEAM DIRECTORATE SECTION --- */}
        <div className="w-full h-[81vh] bg-[#272c48] flex flex-col items-center justify-start px-[4vw] py-[4vh]">
          {/* Title */}
          <h2
            className={`${leagueGothic.className} text-[clamp(2.9vh,1.75vw,3.6vh)] font-bold text-[#FF6700] mb-[3vh] tracking-wide uppercase text-center`}
          >
            Team Directorate of Students' Welfare
          </h2>

          {/* Team Grid */}
          <div className="w-full max-w-6xl grid grid-cols-4 gap-x-[1.5vh] gap-y-[2.5vh] justify-items-center">
            {teamPhotos.map((fileName) => (
              <div
                key={fileName}
                className="relative w-[18vh] h-[18vh] transition-transform duration-300 hover:scale-102 rounded-full shadow-lg overflow-hidden"
              >
                <Image
                  src={`/teamdsw/${fileName}`}
                  alt="Team Member"
                  width={300} // Aspect ratio width
                  height={300} // Aspect ratio height
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End of the scrolling content wrapper */}
    </div>
  );
}
