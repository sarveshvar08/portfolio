import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa";

export default function Contact() {
  const socials = [
    { icon: <FaGithub size={24} />, link: "#", name: "GitHub" },
    { icon: <FaLinkedin size={24} />, link: "#", name: "LinkedIn" },
    { icon: <FaTwitter size={24} />, link: "#", name: "Twitter" },
    { icon: <FaWhatsapp size={24} />, link: "#", name: "WhatsApp" },
    { icon: <FaYoutube size={24} />, link: "#", name: "YouTube" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const subject = e.target.subject.value;
    const message = e.target.message.value;

    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    window.location.href = `mailto:sarveshvar08@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative pt-12 md:pt-20 pb-24 md:pb-32 text-white">

      {/* Background glowing effects */}
      <div className="absolute bottom-0 right-0 w-[300px] md:w-[600px] bg-blue-600/10 blur-[120px] md:blur-[150px] rounded-full pointer-events-none z-0 aspect-square"></div>
      <div className="absolute top-1/2 left-0 w-[300px] md:w-[500px] bg-pink-600/10 blur-[120px] md:blur-[150px] rounded-full pointer-events-none z-0 aspect-square -translate-x-1/2"></div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-blue-500 uppercase mb-3">Get in Touch</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            Let's Work <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500">
              Together.
            </span>
          </h3>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:w-5/12 flex flex-col justify-center"
          >
            <h4 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              Ready to start your next project?
            </h4>
            <p className="text-gray-400 leading-relaxed mb-10 text-sm md:text-base">
              I'm always exploring new ideas, building innovative projects, and expanding my knowledge. If you'd like to discuss technology, collaborate on a project, or simply connect, I'd be happy to hear from you.
            </p>

            <div className="flex flex-col gap-6 mb-10">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Email</p>
                  <a href="mailto:sarveshvar08@gmail.com" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">sarveshvar08@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 group-hover:scale-110 transition-all duration-300">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Phone</p>
                  <a href="tel:+919585515332" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">+91 9585515332</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-pink-400 group-hover:bg-pink-500/20 group-hover:scale-110 transition-all duration-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Location</p>
                  <p className="text-gray-300 text-sm md:text-base">TamilNadu, India</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-4">Follow Me</p>
              <div className="flex gap-4">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    aria-label={social.name}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-blue-500 hover:to-pink-500 hover:scale-110 transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:w-7/12"
          >
            <div className="p-[1px] rounded-3xl bg-gradient-to-b from-white/10 to-transparent">
              <div className="bg-[#0a0a1a] rounded-3xl p-6 md:p-10 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>

                <form className="relative z-10 flex flex-col gap-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your Email</label>
                      <input
                        type="email"
                        id="email"
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      placeholder="How can I help you?"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Message</label>
                    <textarea
                      id="message"
                      rows="5"
                      placeholder="Write your message here..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="mt-4 flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 text-white font-bold tracking-wide transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] group"
                  >
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>

              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Animated Footer Line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
      <motion.div
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "linear"
        }}
        className="absolute bottom-0 left-0 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent shadow-[0_0_10px_rgba(236,72,153,0.8)]"
      />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0 }}
          className="w-1.5 h-1.5 rounded-full bg-blue-500"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
          className="w-1.5 h-1.5 rounded-full bg-purple-500"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
          className="w-1.5 h-1.5 rounded-full bg-pink-500"
        />
      </div>

    </section>
  );
}
