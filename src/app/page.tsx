"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, ExternalLink, Code2, Cpu, Globe } from 'lucide-react';

const Portfolio = () => {
  const neonCyan = "#00f3ff";
  const neonPurple = "#bc13fe";

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background Grid & Glow Effects */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(${neonCyan} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className="fixed top-[-10%] left-[-10%] w-125 h-125 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-125 h-125 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black tracking-tighter bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            ALISHBA FATIMA
          </h1>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition-colors uppercase tracking-widest">{item}</a>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12 space-y-32">
        
        {/* --- HERO SECTION --- */}
        <section id="home" className="flex flex-col md:flex-row items-center justify-between gap-12 pt-10">
          <div className="relative group">
            {/* Circular Neon Border */}
            <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#020617]">
              {/* Image Placeholder - Yahan apni pic lagayein */}
              <img 
                src="af.jpg" 
                alt="Alishba Fatima"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1 space-y-6 text-center md:text-left">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-medium text-gray-300">Hi, I'm</h2>
              <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-cyan-400 drop-shadow-[0_0_15px_rgba(0,243,255,0.5)]">
                ALISHBA FATIMA
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-400 mt-2">Full Stack Developer & AI Enthusiast</p>
            </motion.div>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button className="px-8 py-3 bg-cyan-500 text-black font-bold rounded-full shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:scale-105 transition-transform">Explore Work</button>
              <button className="px-8 py-3 border-2 border-purple-500 text-purple-400 font-bold rounded-full hover:bg-purple-500/10 transition-all">Hire Me</button>
            </div>
          </div>
        </section>

        {/* --- ABOUT & SKILLS (Combined Layout) --- */}
        <section id="about" className="grid md:grid-cols-2 gap-12">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-cyan-500 rounded-full"></span> About Me
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              I am a passionate developer focused on creating immersive digital experiences. 
              My expertise lies in building scalable web applications using the latest AI 
              technologies and modern frameworks.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="text-center group"><Code2 className="mx-auto text-cyan-400 mb-2 group-hover:scale-110 transition" /> <p className="text-xs">React</p></div>
              <div className="text-center group"><Cpu className="mx-auto text-purple-400 mb-2 group-hover:scale-110 transition" /> <p className="text-xs">Python</p></div>
              <div className="text-center group"><Globe className="mx-auto text-pink-400 mb-2 group-hover:scale-110 transition" /> <p className="text-xs">Next.js</p></div>
            </div>
          </div>

          <div id="skills" className="space-y-6">
             <h3 className="text-3xl font-bold mb-6">Technical Arsenal</h3>
             {[
               { name: "Frontend Development", level: "95%", color: "bg-cyan-500" },
               { name: "Backend & API Design", level: "88%", color: "bg-purple-500" },
               { name: "AI/ML Integration", level: "82%", color: "bg-pink-500" },
               { name: "Database Architect", level: "90%", color: "bg-blue-500" }
             ].map((skill) => (
               <div key={skill.name}>
                 <div className="flex justify-between text-sm mb-2 font-medium">
                   <span>{skill.name}</span>
                   <span>{skill.level}</span>
                 </div>
                 <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} whileInView={{ width: skill.level }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className={`h-full ${skill.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`} 
                    />
                 </div>
               </div>
             ))}
          </div>
        </section>

        {/* --- PROJECTS GRID --- */}
        <section id="projects">
          <h3 className="text-4xl font-black mb-12 text-center">FEATURED PROJECTS</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all">
                <div className="h-48 bg-gray-800 relative overflow-hidden">
                   <div className="absolute inset-0 bg-linear-to-t from-black to-transparent z-10" />
                   {/* Yahan aap projects ki images laga sakte hain */}
                   <img src={`https://picsum.photos/seed/${i+40}/600/400`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <h4 className="text-xl font-bold uppercase">AI Interface v.0{i}</h4>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-cyan-400" />
                  </div>
                  <div className="flex justify-between items-center text-xs text-cyan-400">
                    <span>COMPLETE</span>
                    <span>85%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- CONTACT SECTION --- */}
        <section id="contact" className="max-w-2xl mx-auto text-center space-y-12">
          <h3 className="text-4xl font-bold italic">GET IN TOUCH</h3>
          <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 shadow-2xl backdrop-blur-md">
            <form className="space-y-6 text-left">
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Name</label>
                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:border-purple-500 outline-none transition" placeholder="John Doe" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Email</label>
                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:border-purple-500 outline-none transition" placeholder="email@example.com" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Message</label>
                <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:border-purple-500 outline-none transition" placeholder="Tell me about your project..." />
              </div>
              <button className="w-full py-5 bg-linear-to-r from-purple-600 to-pink-600 rounded-2xl font-black text-lg shadow-[0_0_30px_rgba(188,19,254,0.3)] hover:scale-[1.02] transition-transform">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/10 py-12 text-center text-gray-500">
        <div className="flex justify-center gap-6 mb-4">
          <Github className="cursor-pointer hover:text-white transition" />
          <Linkedin className="cursor-pointer hover:text-white transition" />
          <Twitter className="cursor-pointer hover:text-white transition" />
        </div>
        <p>© 2024 Alishba Fatima. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Portfolio;