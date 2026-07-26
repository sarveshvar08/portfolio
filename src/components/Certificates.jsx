import { Award, ExternalLink } from "lucide-react";

export default function Certificates() {
  const achievements = [
    {
      title: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      date: "Jan 2026",
      description: "Certification has demonstrated foundational level knowledge of cloud services and how those services are provided with Microsoft Azure.",
      link: "https://www.credly.com/badges/02ffe110-6b1f-43f9-b35c-e1f17ab59e55/public_url"
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      date: "May 2026",
      description: "Certification has demonstrated foundational knowledge of machine learning (ML) and artificial intelligence (AI) concepts and related Microsoft Azure services.",
      link: "https://www.credly.com/badges/11cc5b68-66c0-4d48-82e7-d6d9a0f0a0ec/public_url"
    },
    {
      title: "Enterprise Design Thinking Practitioner",
      issuer: "IBM",
      date: "May 2026",
      description: "Got knowledge of the value of Enterprise Design Thinking and its framework to solve complex, human-centered problems at scale. The individual understands the value of collaborating, conducting design research, synthesizing findings, prototyping, and storytelling to align teams. The Practitioner knows their primary user group, shares Enterprise Design Thinking with others, and finds opportunities to apply design thinking activities in their everyday work to drive better outcomes.",
      link: "https://www.credly.com/badges/c926bbf6-b413-4c4f-a08a-d184b0d98357/public_url"
    },
    {
      title: "Internship at Uplyx",
      issuer: "Uplyx",
      date: "Jan - Mar 2026",
      description: "Built an AI-powered product configurator that helped customers visualize and customize products in real-time.",
      link: "https://uplyx.com/certificates/view_certificate.php?certificate_id=UPXAB1439&certificate_type=internship_certificate"
    },
    {
      title: "Python",
      issuer: "HackerRank",
      date: "Sep 2025",
      description: "Certificate in Python (Basic). Learned how to use python for problem solving.",
      link: "https://www.hackerrank.com/certificates/iframe/9458b072c2da"
    }
  ];

  return (
    <section id="certificates" className="relative pt-8 md:pt-12 pb-24 md:pb-32 text-white">

      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] bg-purple-600/20 blur-[120px] md:blur-[180px] rounded-full pointer-events-none z-0 aspect-square"></div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-purple-500 uppercase mb-3">Milestones</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
            Certificates & <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Achievements.
            </span>
          </h3>
        </div>

        {/* Infinite Scroll Certificates */}
        <div className="relative w-full overflow-hidden pb-4">

          {/* Edge gradients for smooth fade out */}
          <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#050511] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#050511] to-transparent z-20 pointer-events-none"></div>

          <div className="flex w-max animate-marquee gap-6">
            {[...achievements, ...achievements].map((item, index) => (
              <div
                key={index}
                className="w-[280px] md:w-[320px] shrink-0 group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-purple-500/50 hover:to-pink-500/50 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-2xl"></div>

                <div className="relative h-full bg-[#0a0a1a] rounded-2xl p-5 md:p-6 flex flex-col items-start overflow-hidden">

                  {/* Decorative background circle */}
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors duration-500"></div>

                  <div className="flex justify-between w-full mb-4 items-start">
                    <div className="p-2.5 bg-purple-500/10 rounded-lg text-purple-400 group-hover:scale-110 transition-transform duration-300">
                      <Award size={22} />
                    </div>
                    <span className="text-[10px] sm:text-xs font-mono text-gray-500 group-hover:text-purple-300 transition-colors">{item.date}</span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                    {item.title}
                  </h4>

                  <h5 className="text-[11px] sm:text-xs text-purple-400 mb-3 font-medium tracking-wide uppercase">
                    {item.issuer}
                  </h5>

                  <p className="text-xs text-gray-400 leading-relaxed mb-5 flex-grow">
                    {item.description}
                  </p>

                  <a
                    href={item.link}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors mt-auto"
                  >
                    View Credential
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
