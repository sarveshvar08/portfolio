import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Johnson",
      role: "CTO at TechNova",
      content: "Sarveshvar is an exceptional talent. His ability to grasp complex problems and deliver elegant, scalable solutions is truly impressive. He completely transformed our product architecture.",
      avatar: "AJ"
    },
    {
      name: "Samantha Lee",
      role: "Product Manager at InnovateTech",
      content: "Working with Sarveshvar was an absolute pleasure. He is not only a brilliant developer but also a great communicator who always keeps the user's needs in mind during development.",
      avatar: "SL"
    },
    {
      name: "Michael Chen",
      role: "Lead Designer at CreativeStudio",
      content: "I've collaborated with many engineers, but Sarveshvar stands out. He has a keen eye for design and ensures that every pixel is perfect while maintaining incredible performance.",
      avatar: "MC"
    }
  ];

  return (
    <section id="testimonials" className="relative pt-12 md:pt-20 pb-16 md:pb-24 text-white">
      
      {/* Background ambient light - Purple/Pink Theme to match page */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute top-1/2 left-1/2 w-[400px] md:w-[800px] bg-purple-600/10 blur-[120px] md:blur-[150px] rounded-full pointer-events-none z-0 aspect-square -translate-x-1/2 -translate-y-1/2"
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-purple-500 uppercase mb-3">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            What People <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500">
              Say About Me.
            </span>
          </h3>
        </motion.div>

        {/* Infinite Scroll Testimonials */}
        <div className="relative w-full overflow-hidden pb-4">
          
          {/* Edge gradients for smooth fade out */}
          <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#050511] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#050511] to-transparent z-20 pointer-events-none"></div>

          <div className="flex w-max animate-marquee gap-6">
            {[...testimonials, ...testimonials].map((item, index) => (
              <div 
                key={index} 
                className="w-[300px] md:w-[380px] shrink-0 group relative p-[1px] rounded-3xl bg-gradient-to-b from-white/10 to-transparent hover:from-purple-500/50 hover:via-pink-500/50 hover:to-blue-500/50 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-3xl"></div>
                
                <div className="relative h-full bg-[#0a0a1a] rounded-3xl p-6 md:p-8 flex flex-col items-start overflow-hidden">
                  
                  {/* Decorative background circle */}
                  <div className="absolute -right-12 -top-12 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl group-hover:from-purple-500/20 group-hover:to-pink-500/20 transition-colors duration-500"></div>

                  <Quote size={40} className="text-purple-500/40 mb-6 group-hover:text-purple-400 transition-colors duration-300" />
                  
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-8 flex-grow">
                    "{item.content}"
                  </p>

                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-600 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/20 shrink-0">
                      {item.avatar}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-pink-400 transition-all">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {item.role}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
