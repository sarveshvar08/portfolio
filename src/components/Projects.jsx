import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      year: "2026",
      title: "Smart Speed Management System",
      description: "Reduce the car speed automatically when it reaches near speed limit boards",
      tech: ["Raspberry Pi", "LoRa Communication", "ESP32", "Transmitter & Receiver"],
    },
    {
      year: "2026",
      title: "Smart Livestock Collar",
      description: "AI-powered collar for livestock that detects animal health. Location is used for digital fencing",
      tech: ["Raspberry Pi", "ESP32", "LoRa Communication", "GPS Module", "Accelerometer Sensor", "IOT", "React"],
    },
    {
      year: "2026",
      title: "CampusBuddy App",
      description: "Mobile app to connect students with each other inside university ",
      tech: ["Flutter", "Firebase"],
    },
    {
      year: "2026",
      title: "Smart Habit Tracker ",
      description: "Smart habit tracker which track the daily habit of user by reminding them daily and provide insights based on the habits monthly.",
      tech: ["Notion", "API", "Twilio", "Whatsapp Business API", "Excel"],
    },
    {
      year: "2025",
      title: "Advanced Smart Home Automation System",
      description: "A comprehensive smart home system with app for complete control of home appliances over internet using voice commands or app",
      tech: ["Arduino IoT Cloud", "C++", "ESP32", "Alexa", "Google Assistant"],
    },
    {
      year: "2024",
      title: "Fully Automated Cleaning Robot",
      description: "A fully automated cleaning robot which can clean the surrounding area using laser sensors to detect walls and obstacles",
      tech: ["Arduino Uno", "C++", "ESP32", "L293D Motor Driver", "Laser Sensor"],
    },
    {
      year: "2023",
      title: "A helping Robot for home & Restaurants",
      description: "A robotic solution designed to assist with various tasks in home environments and restaurants, aiming to enhance convenience and efficiency.",
      tech: ["Arduino Uno", "C++", "ESP32", "L298N Motor Driver", "IR Sensor", "DC Motor"],
    },
    {
      year: "2022",
      title: "A Rover Prototype for Mines",
      description: "A robotic prototype designed to assist with various tasks in mines, aiming to enhance safety and efficiency.",
      tech: ["Arduino Uno", "C++", "L293D Motor Driver", "Laser Sensor", "DC Motor", "HC-05 Bluetooth Module"],
    },
    {
      year: "2020",
      title: "Smart Water Level Cut Off System",
      description: "Automatically cuts off the water supply when the water level reaches the maximum level.",
      tech: ["Arduino Uno", "C++", "Water Level Sensor", "Relay Module", "Buzzer"],
    },
    {
      year: "2020",
      title: "IoT Home Controller",
      description: "Smart home automation system integrating various IoT devices with a unified web interface.",
      tech: ["React", "Raspberry Pi", "MQTT"],
    }
  ];

  const generateSnakePath = (count) => {
    const colWidth = 280;
    const r = 140;
    const yTop = 40;
    const yBottom = 360;
    let d = `M 0,${yBottom} L 0,${yTop + r} `;

    for (let i = 0; i < count; i++) {
      const isEven = i % 2 === 0;
      const startX = i * colWidth;
      const endX = startX + colWidth;

      if (isEven) {
        d += `A ${r},${r} 0 0,1 ${endX},${yTop + r} `;
        if (i < count - 1) d += `L ${endX},${yBottom - r} `;
        else d += `L ${endX},${yBottom} `;
      } else {
        d += `A ${r},${r} 0 0,0 ${endX},${yBottom - r} `;
        if (i < count - 1) d += `L ${endX},${yTop + r} `;
        else d += `L ${endX},${yTop} `;
      }
    }
    return d;
  };

  const svgWidth = projects.length * 280;

  return (
    <section id="projects" className="relative pt-8 md:pt-12 pb-24 md:pb-32 text-white">

      {/* Central Circular Shade */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] lg:w-[800px] h-[350px] md:h-[600px] lg:h-[800px] bg-blue-600/30 blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0"></div>

      {/* Inline styles to hide scrollbar for the horizontal scrolling container */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-blue-500 uppercase mb-3">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            Featured <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Projects.
            </span>
          </h3>
        </div>

        {/* Infographic Timeline Container */}
        <div className="w-full overflow-x-auto pb-8 hide-scrollbar cursor-grab active:cursor-grabbing">
          {/* We ensure the container is centered if screen is wider than svg, else it scrolls */}
          <div className="relative mx-auto" style={{ width: `${svgWidth}px`, height: '400px' }}>

            {/* The Snake SVG */}
            <svg
              className="absolute inset-0 pointer-events-none drop-shadow-[0_0_15px_rgba(37,99,235,0.4)]"
              width={svgWidth}
              height="400"
              viewBox={`0 0 ${svgWidth} 400`}
            >
              <defs>
                <linearGradient id="snakeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" /> {/* blue-500 */}
                  <stop offset="33%" stopColor="#8b5cf6" /> {/* violet-500 */}
                  <stop offset="66%" stopColor="#ec4899" /> {/* pink-500 */}
                  <stop offset="100%" stopColor="#14b8a6" /> {/* teal-500 */}
                </linearGradient>
              </defs>
              <path
                d={generateSnakePath(projects.length)}
                stroke="url(#snakeGradient)"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* The Content Columns */}
            <div className="absolute inset-0 flex">
              {projects.map((project, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div key={index} className="w-[280px] h-[400px] relative shrink-0 group">
                    <div className={`absolute inset-0 flex flex-col items-center px-4 ${isEven ? 'justify-start pt-[65px]' : 'justify-end pb-[65px]'}`}>

                      {isEven ? (
                        <>
                          <div className="text-5xl font-black text-white/90 mb-4 drop-shadow-lg group-hover:scale-110 transition-transform duration-300">{project.year}</div>
                          <div className="w-full text-center flex flex-col items-center">
                            <h4 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase tracking-wider mb-2">{project.title}</h4>
                            <p className="text-xs text-gray-400 leading-relaxed mb-4">{project.description}</p>
                            <div className="flex justify-center gap-4 text-white/40">
                              <FaGithub size={20} className="hover:text-white hover:scale-110 transition-all cursor-pointer" />
                              <ExternalLink size={20} className="hover:text-white hover:scale-110 transition-all cursor-pointer" />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-full text-center flex flex-col items-center mb-4">
                            <div className="flex justify-center gap-4 text-white/40 mb-4">
                              <FaGithub size={20} className="hover:text-white hover:scale-110 transition-all cursor-pointer" />
                              <ExternalLink size={20} className="hover:text-white hover:scale-110 transition-all cursor-pointer" />
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed mb-2">{project.description}</p>
                            <h4 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 uppercase tracking-wider">{project.title}</h4>
                          </div>
                          <div className="text-5xl font-black text-white/90 drop-shadow-lg group-hover:scale-110 transition-transform duration-300">{project.year}</div>
                        </>
                      )}

                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
