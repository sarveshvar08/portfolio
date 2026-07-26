import { Target, Lightbulb, Users, BookOpen, Building2 } from "lucide-react";
import logo from "../assets/logo.png";

export default function BrightAlgo() {
  const stats = [
    {
      label: "Students Trained",
      value: "5+",
      icon: <Users className="w-6 h-6 text-blue-400" />,
    },
    {
      label: "Courses Created",
      value: "10+",
      icon: <BookOpen className="w-6 h-6 text-purple-400" />,
    },
    {
      label: "Schools Connected",
      value: "50+",
      icon: <Building2 className="w-6 h-6 text-pink-400" />,
    }
  ];

  return (
    <section id="academy" className="relative pt-16 md:pt-24 pb-8 md:pb-12 text-white">
      {/* Central Circular Shade */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] lg:w-[800px] h-[350px] md:h-[600px] lg:h-[800px] bg-blue-600/20 blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-blue-500 uppercase mb-3">Leadership</h2>
          <h3 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
            Founder of <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              BrightAlgo Academy
            </span>
          </h3>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Logo Section */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative group flex justify-center items-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <img 
                src={logo} 
                alt="BrightAlgo Academy Logo" 
                className="relative z-10 w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] object-contain drop-shadow-2xl rounded-3xl brightness-125 hover:brightness-150 transition-all"
                style={{
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                  maskComposite: 'intersect'
                }}
              />
            </div>
          </div>

          {/* Mission & Vision & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-8 order-1 lg:order-2">
            
            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-xl hover:bg-white/[0.06] transition-all group">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Our Mission</h4>
                <p className="text-gray-400 leading-relaxed text-sm">
                  To empower the next generation of tech innovators through accessible, high-quality, and hands-on technological education.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-xl hover:bg-white/[0.06] transition-all group">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Lightbulb className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Our Vision</h4>
                <p className="text-gray-400 leading-relaxed text-sm">
                  To become a global hub for coding excellence, seamlessly bridging the gap between academic learning and industry demands.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-white/10 backdrop-blur-md shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                {stats.map((stat, index) => (
                  <div key={index} className={`flex flex-col items-center text-center ${index !== 0 ? 'pt-6 sm:pt-0' : ''}`}>
                    <div className="mb-3 p-3 rounded-full bg-white/5">{stat.icon}</div>
                    <div className="text-4xl font-black text-white mb-2 drop-shadow-md">{stat.value}</div>
                    <div className="text-xs font-bold tracking-wider text-gray-400 uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
