import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  const educationData = [
    {
      degree: "College (B.Tech Genrative AI)",
      institution: "Lovely Professional University ",
      location: "Punjab, India",
      period: "2025 - 2029",
      description: "Currently pursuing an undergraduate degree in Genrative AI with a focus on machine learning, deep learning, and natural language processing.",
      achievements: ["CGPA: 7.9 /10", "Core Member of SkillForge Community"],
      icon: <GraduationCap size={20} />
    },
    {
      degree: "Class XII (Higher Secondary)",
      institution: "State Board School",
      location: "TamilNadu, India",
      period: "2024 - 2025",
      description: "Focused on Mathematics, Physics, and Computer Science. Built a strong foundation in logical reasoning.",
      achievements: ["Score: 85%", "99% in Computer Science"],
      icon: <BookOpen size={20} />
    },
    {
      degree: "Class X (Secondary)",
      institution: "State Board School",
      location: "TamilNadu, India",
      period: "2022 - 2023",
      description: "Completed secondary education with excellence, discovering an early passion for technology and mathematics.",
      achievements: ["Score: 90%", "Science Exhibition Winner"],
      icon: <BookOpen size={20} />
    }
  ];

  return (
    <section id="education" className="relative pt-12 md:pt-20 pb-16 md:pb-24 text-white">

      {/* Background ambient light */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute top-1/2 left-1/2 w-[400px] md:w-[800px] bg-blue-600/20 blur-[120px] md:blur-[150px] rounded-full pointer-events-none z-0 aspect-square -translate-x-1/2 -translate-y-1/2"
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-sm font-bold tracking-[0.2em] text-blue-500 uppercase mb-3">Academic Background</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            My <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-600">
              Education.
            </span>
          </h3>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto relative">

          {/* Vertical Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-cyan-500/20 to-transparent md:-translate-x-1/2 hidden sm:block"></div>

          <div className="space-y-8">
            {educationData.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} gap-6 md:gap-10 group`}>

                  {/* Timeline Dot (Desktop) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="hidden sm:flex absolute left-6 md:left-1/2 top-0 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0a0a1a] border border-blue-500/30 items-center justify-center text-blue-400 z-10 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                  >
                    {edu.icon}
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 relative"
                  >
                    <div className="p-[1px] rounded-3xl bg-gradient-to-b from-white/10 to-transparent hover:from-blue-500/50 hover:to-cyan-500/50 transition-all duration-500">
                      <div className="bg-[#0a0a1a] rounded-3xl p-5 md:p-6 flex flex-col h-full relative overflow-hidden">

                        {/* Decorative glow */}
                        <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors duration-500"></div>

                        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-gray-400 mb-4">
                          <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full text-blue-300">
                            <Calendar size={12} />
                            {edu.period}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin size={12} />
                            {edu.location}
                          </div>
                        </div>

                        <h4 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all">
                          {edu.degree}
                        </h4>

                        <h5 className="text-sm text-blue-500 mb-3 font-semibold tracking-wide">
                          {edu.institution}
                        </h5>

                        <p className="text-xs text-gray-400 leading-relaxed mb-5 flex-grow">
                          {edu.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-auto">
                          {edu.achievements.map((achievement, i) => (
                            <span key={i} className="text-[10px] sm:text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300">
                              {achievement}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Empty space for alternating layout on desktop */}
                  <div className="hidden md:block w-1/2"></div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
