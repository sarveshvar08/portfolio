import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaXTwitter, FaGithub, FaLinkedin } from "react-icons/fa6";

import profile from "../assets/profile.png";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col font-sans text-white">
      {/* Navigation (Top Right, Small) */}
      <nav className="absolute top-6 right-6 md:top-8 md:right-12 z-50 hidden md:flex items-center gap-6 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-lg">
        <a href="#" className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold text-sm shadow-md shadow-blue-600/30">
          Home
        </a>
        <a href="#about" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
          About
        </a>
        <a href="#projects" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
          Portfolio
        </a>
        <a href="#certificates" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
          Certificates
        </a>
        <a href="#contact" className="text-gray-400 hover:text-white font-semibold text-sm transition-colors">
          Contact
        </a>
      </nav>

      {/* Mobile nav indicator (hidden on desktop) */}
      <nav className="absolute top-6 right-6 z-50 md:hidden flex items-center bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
        <span className="text-sm font-semibold">Menu</span>
      </nav>

      {/* Main Hero Backgrounds */}
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-blue-700/20 blur-[150px] rounded-full pointer-events-none z-0"></div>

      {/* Central Circular Shade */}
      <div className="absolute top-[35%] md:top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] lg:w-[800px] h-[350px] md:h-[600px] lg:h-[800px] bg-blue-600/30 blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0"></div>

      {/* Concentric Circles Background */}
      <div className="absolute inset-0 flex items-center justify-center -translate-y-[5%] md:-translate-y-[10%] pointer-events-none overflow-hidden opacity-40 z-0">
        <div className="absolute w-[300px] h-[300px] rounded-full border border-white/10"></div>
        <div className="absolute w-[500px] h-[500px] rounded-full border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.02)]"></div>
        <div className="absolute w-[700px] h-[700px] rounded-full border border-white/10"></div>
        <div className="absolute w-[900px] h-[900px] rounded-full border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.02)]"></div>
        <div className="absolute w-[1100px] h-[1100px] rounded-full border border-white/10"></div>
        <div className="absolute w-[1300px] h-[1300px] rounded-full border border-white/10"></div>
      </div>

      {/* Huge Background Text */}
      <div className="absolute top-[18%] md:top-[22%] left-0 w-full flex justify-center pointer-events-none select-none z-10">
        <h1
          className="text-[14vw] sm:text-[100px] md:text-[130px] lg:text-[160px] xl:text-[180px] font-black text-white/95 leading-[0.8] tracking-tighter text-center whitespace-nowrap px-4 w-full overflow-hidden"
          style={{
            textShadow: '0 20px 60px rgba(0,0,0,0.6)',
          }}
        >
          SARVESHVAR
        </h1>
      </div>

      {/* Foreground Content container */}
      <div className="relative z-[60] flex-1 flex flex-col justify-end p-6 md:p-12 lg:p-16 pointer-events-none">

        {/* Bottom Row content */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10 md:gap-0 relative z-20 pointer-events-auto pb-4 md:pb-8">

          {/* Left Side */}
          <div className="max-w-[280px] md:max-w-sm space-y-6">
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium">
              I build intelligent solutions where software, artificial intelligence, and hardware come together—crafting innovative products that are intuitive, scalable, and designed to solve real-world problems.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20">
                <FaXTwitter size={16} />
              </a>
              <a href="https://github.com/sarveshvar08" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20">
                <FaGithub size={18} />
              </a>
              <a href="https://linkedin.com/in/sarveshvar08" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="max-w-[280px] md:max-w-sm space-y-6 md:text-left">
            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium">
              Blending innovation with engineering to build intelligent experiences where AI, software, and hardware work together effortlessly.
            </p>
            <a href="#contact" className="relative z-[60] inline-flex bg-blue-600 hover:bg-blue-500 text-white pl-6 pr-2 py-2 rounded-full items-center gap-4 transition-all shadow-lg shadow-blue-600/30 group">
              <span className="font-semibold text-sm md:text-base">Let's Talk</span>
              <div className="bg-white text-blue-600 rounded-full p-2 group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight size={18} strokeWidth={2.5} />
              </div>
            </a>
          </div>

        </div>
      </div>

      {/* Profile Image - Absolutely positioned in the center bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] max-w-[280px] md:max-w-[350px] lg:max-w-[420px] z-50 pointer-events-none">
        <img
          src={profile}
          alt="Profile"
          className="w-full h-auto object-cover object-bottom"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 95%)',
            maskImage: 'linear-gradient(to bottom, black 60%, transparent 95%)'
          }}
        />
      </div>

    </div>
  );
}
