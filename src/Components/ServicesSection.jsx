import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  Smartphone, 
  BrainCircuit, 
  Settings, 
  ShieldCheck, 
  Scale, 
  Box, 
  Cpu,
  Check
} from 'lucide-react';

const ServicesSection = () => {
  
  // Data for the 4 Service Cards
  const services = [
    {
      title: "Web Platform Development",
      description: "We design and develop scalable web platforms, especially for:",
      icon: Monitor,
      features: [
        "Learning management systems",
        "Skill assessment portals",
        "Content delivery platforms",
        "Analytics dashboards"
      ],
      footer: "All platforms are responsive, modular, and built for future expansion."
    },
    {
      title: "Mobile Application Development",
      description: "We build mobile applications that support:",
      icon: Smartphone,
      features: [
        "Learning on the go",
        "Content consumption",
        "Progress tracking",
        "User engagement"
      ],
      footer: "Applications are designed with performance, usability, and long-term maintainability in mind."
    },
    {
      title: "AI & Data-Driven Systems",
      description: "Artificial intelligence plays a central role in SUPRAGO’s roadmap. We work on:",
      icon: BrainCircuit,
      features: [
        "Intelligent assessments",
        "Adaptive learning flows",
        "Performance analytics",
        "Automation of educational workflows"
      ],
      footer: "Integrating smart intelligence into everyday learning."
    },
    {
      title: "Custom Digital Solutions",
      description: "We also support organizations and institutions with custom-built digital solutions tailored to specific operational or educational requirements.",
      icon: Settings,
      features: [
        "Tailored operational tools",
        "Institutional software",
        "Process digitization",
        "Specialized edu-tech modules"
      ],
      footer: "Solutions built to fit your unique ecosystem."
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-slate-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-blue-500 font-bold tracking-wider uppercase text-sm mb-3">
              Our Expertise
            </h2>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
              Software & Technology Services
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-10">
              SUPRAGO EDU TECH PRIVATE LIMITED is developing software and digital solutions primarily focused on education and learning ecosystems, while also supporting broader digital transformation needs.
            </p>

            {/* Core Pillars / Tech Stack Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-800 pt-8">
              <TechPillar icon={Scale} text="Scalability" />
              <TechPillar icon={ShieldCheck} text="Security-First" />
              <TechPillar icon={Box} text="Modular Design" />
              <TechPillar icon={Cpu} text="AI-Intelligence" />
            </div>
          </motion.div>
        </div>

        {/* 2. Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} data={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

// --- Helper Components ---

// 1. Tech Pillar (Small icons below header)
const TechPillar = ({ icon: Icon, text }) => (
  <div className="flex flex-col items-center gap-2 group">
    <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
      <Icon className="w-6 h-6" />
    </div>
    <span className="text-sm font-medium text-slate-400 group-hover:text-slate-200 transition-colors">
      {text}
    </span>
  </div>
);

// 2. Service Card Component
const ServiceCard = ({ data, index }) => {
  const Icon = data.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-8 h-8 text-blue-400" />
        </div>
        <span className="text-slate-600 text-6xl font-bold opacity-20 -mt-4 mr-2 select-none">
          0{index + 1}
        </span>
      </div>

      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
        {data.title}
      </h3>
      
      <p className="text-slate-400 mb-6 h-12">
        {data.description}
      </p>

      {/* Feature List */}
      <ul className="space-y-3 mb-8 bg-slate-900/50 p-5 rounded-lg border border-slate-700/50">
        {data.features.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <span className="text-slate-300 text-sm">{item}</span>
          </li>
        ))}
      </ul>

      {/* Card Footer Line */}
      <div className="pt-4 border-t border-slate-700">
        <p className="text-xs text-slate-500 font-mono uppercase tracking-wide">
          {data.footer}
        </p>
      </div>
    </motion.div>
  );
};

export default ServicesSection;