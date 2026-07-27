import { Code2, MonitorSmartphone, Cloud, Cpu } from "lucide-react";

export default function About() {
  const skills = [
    { icon: <Code2 size={24} />, title: "Languages", desc: "Python, C, C++, JavaScript, TypeScript" },
    { icon: <MonitorSmartphone size={24} />, title: "Frameworks & Mobile", desc: "React, Tailwind, Node.js, Flutter" },
    { icon: <Cloud size={24} />, title: "Cloud & DevOps", desc: "Cloud Computing, AWS, Git, Docker" },
    { icon: <Cpu size={24} />, title: "AI & Data", desc: "Machine Learning, DBMS, Firebase" }
  ];

  return (
    <section id="about" className="relative pt-8 md:pt-12 pb-8 md:pb-12 text-white">
      {/* Central Circular Shade */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] lg:w-[800px] h-[350px] md:h-[600px] lg:h-[800px] bg-blue-600/30 blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-bold tracking-[0.2em] text-blue-500 uppercase mb-3">About Me</h2>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                Crafting digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                  masterpieces.
                </span>
              </h3>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              I'm Sarveshvar, a B.Tech student specializing in Generative AI with a passion for building intelligent technology that creates real-world impact. My interests span Artificial Intelligence, Full-Stack Development, IoT, and Embedded Systems, allowing me to bridge software and hardware into complete, practical solutions.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              Beyond academics, I founded BrightAlgo Academy, where I enjoy sharing knowledge and helping students develop practical programming and technology skills. I believe the best way to learn is by building, experimenting, and continuously improving.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
              Whether I'm developing AI-powered applications, designing modern web experiences, or working with microcontrollers and sensors, my goal is to create technology that is innovative, intuitive, and meaningful.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 pt-6">
              <div>
                <h4 className="text-4xl font-black text-white">3+</h4>
                <p className="text-xs text-gray-500 font-semibold mt-2 uppercase tracking-wider">Years Exp.</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white">30+</h4>
                <p className="text-xs text-gray-500 font-semibold mt-2 uppercase tracking-wider">Projects</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white">50+</h4>
                <p className="text-xs text-gray-500 font-semibold mt-2 uppercase tracking-wider">LeetCode Solved</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white">15+</h4>
                <p className="text-xs text-gray-500 font-semibold mt-2 uppercase tracking-wider">Certificates</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white">20+</h4>
                <p className="text-xs text-gray-500 font-semibold mt-2 uppercase tracking-wider">Events Participated</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white">100%</h4>
                <p className="text-xs text-gray-500 font-semibold mt-2 uppercase tracking-wider">Commitment</p>
              </div>
            </div>
          </div>

          {/* Right Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {skills.map((skill, i) => (
              <div
                key={i}
                className="group p-6 md:p-8 rounded-[32px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-300 shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-md">
                  {skill.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{skill.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{skill.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
