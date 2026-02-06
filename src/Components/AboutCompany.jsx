import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Code2, 
  GraduationCap, 
  Brain, 
  Server, 
  Target, 
  Eye, 
  Lightbulb, 
  Hammer, 
  ShieldCheck, 
  Rocket 
} from 'lucide-react';

const AboutCompany = () => {
  return (
    <section className="py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Header & Intro */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">
              Corporate Profile
            </h2>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              SUPRAGO EDU TECH PRIVATE LIMITED
            </h1>
            
            <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-full mb-8 text-sm font-medium">
              <MapPin className="w-4 h-4 text-blue-500" />
              Headquartered in Bangalore, Karnataka, India
            </div>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              SUPRAGO EDU TECH PRIVATE LIMITED is an emerging Education Technology startup. We are building a technology-driven ecosystem that enables learners to develop relevant skills for the modern digital economy. As a startup, our focus is on product development, platform innovation, and scalable learning models rather than traditional classroom-only education.
            </p>

            {/* Intersection Area */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide mb-4">
                Our work lies at the intersection of
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge icon={GraduationCap} text="Education" color="bg-blue-100 text-blue-700" />
                <Badge icon={Code2} text="Software Engineering" color="bg-indigo-100 text-indigo-700" />
                <Badge icon={Brain} text="Artificial Intelligence" color="bg-purple-100 text-purple-700" />
                <Badge icon={Server} text="Digital Infrastructure" color="bg-cyan-100 text-cyan-700" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2. Why Founded (Problem vs Solution) */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Why SUPRAGO Was Founded</h3>
            <p className="text-slate-600 mb-6">
              Many learners today face three major challenges:
            </p>
            <ul className="space-y-4 mb-8">
              <ChallengeItem text="Lack of practical, industry-aligned education" />
              <ChallengeItem text="Limited access to structured, quality learning resources" />
              <ChallengeItem text="One-size-fits-all teaching approaches" />
            </ul>
            <p className="p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-900 italic rounded-r-lg">
              "SUPRAGO was founded to solve these problems by designing intelligent, flexible, and technology-enabled learning solutions."
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 h-full"
          >
             {/* Abstract Illustration Placeholder */}
             <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-slate-100 to-white rounded-2xl border border-slate-200 flex items-center justify-center p-8">
                <div className="text-center">
                    <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                        <Brain className="w-10 h-10 text-blue-600" />
                    </div>
                    <p className="text-slate-400 font-medium">Bridging the Gap with AI & Tech</p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* 3. Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <MissionVisionCard 
            title="Our Mission"
            icon={Target}
            text="To design and deliver technology-powered education solutions that help learners build practical skills, adapt continuously, and grow confidently in a rapidly changing world."
            theme="blue"
          />
          <MissionVisionCard 
            title="Our Vision"
            icon={Eye}
            text="To become a trusted EdTech platform that uses AI and modern technology to make skill-based education accessible, adaptive, and scalable across India and beyond."
            theme="dark"
          />
        </div>

        {/* 4. Our Values */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-900">Our Core Values</h3>
            <div className="h-1 w-20 bg-blue-600 mx-auto mt-3 rounded-full"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ValueCard icon={Lightbulb} title="Innovation" subtitle="Innovation over imitation" />
            <ValueCard icon={Hammer} title="Application" subtitle="Learning through real application" />
            <ValueCard icon={ShieldCheck} title="Integrity" subtitle="Transparency and integrity" />
            <ValueCard icon={Rocket} title="Impact" subtitle="Long-term impact over short-term hype" />
          </div>
        </div>

      </div>
    </section>
  );
};

// --- Helper Components ---

const Badge = ({ icon: Icon, text, color }) => (
  <span className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-transform hover:scale-105 ${color}`}>
    <Icon className="w-4 h-4" />
    {text}
  </span>
);

const ChallengeItem = ({ text }) => (
  <li className="flex items-start gap-3 text-slate-700">
    <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-red-400"></div>
    <span>{text}</span>
  </li>
);

const MissionVisionCard = ({ title, icon: Icon, text, theme }) => {
  const isDark = theme === 'dark';
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-8 rounded-2xl shadow-lg border ${
        isDark 
          ? 'bg-slate-900 text-white border-slate-800' 
          : 'bg-gradient-to-br from-blue-600 to-blue-700 text-white border-blue-500'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-white/20'}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>
      <p className={`text-lg leading-relaxed ${isDark ? 'text-slate-300' : 'text-blue-50'}`}>
        {text}
      </p>
    </motion.div>
  );
};

const ValueCard = ({ icon: Icon, title, subtitle }) => (
  <div className="bg-slate-50 hover:bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300 group">
    <div className="w-12 h-12 bg-white border border-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
      <Icon className="w-6 h-6 text-slate-700 group-hover:text-blue-600" />
    </div>
    <h4 className="text-lg font-bold text-slate-900 mb-2">{title}</h4>
    <p className="text-slate-600 text-sm">{subtitle}</p>
  </div>
);

export default AboutCompany;