import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Monitor, 
  Smartphone, 
  BrainCircuit, 
  Settings, 
  ShieldCheck, 
  Scale, 
  Box, 
  Cpu, 
  ChevronRight,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-slate-50 font-sans min-h-screen">

      {/* 1. PAGE HERO SECTION */}
      <section className="relative bg-slate-900 py-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/80"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Software & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                Technology Services
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              SUPRAGO EDU TECH PRIVATE LIMITED is developing software and digital solutions primarily focused on education and learning ecosystems, while also supporting broader digital transformation needs.
            </p>

            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 text-slate-400 text-sm font-medium bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
              <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-blue-500">Services</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE ARCHITECTURE PILLARS */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Our Architecture Philosophy</h2>
            <p className="text-2xl font-bold text-slate-900">Built for the Future</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ArchitectureCard icon={Scale} title="Scalability" subtitle="Scalability in mind" />
            <ArchitectureCard icon={ShieldCheck} title="Security" subtitle="Security-first architecture" />
            <ArchitectureCard icon={Box} title="Modular" subtitle="Modular and flexible design" />
            <ArchitectureCard icon={Cpu} title="Intelligence" subtitle="AI-assisted intelligence layers" />
          </div>
        </div>
      </section>

      {/* 3. SERVICE AREAS (DETAILED GRID) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Service Areas</h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
          </div>

          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Service 1: Web Platform */}
            <ServiceDetailCard 
              title="Web Platform Development"
              description="We design and develop scalable web platforms, especially for:"
              points={[
                "Learning management systems",
                "Skill assessment portals",
                "Content delivery platforms",
                "Analytics dashboards"
              ]}
              footerText="All platforms are responsive, modular, and built for future expansion."
              icon={Monitor}
              color="text-blue-600"
              bgColor="bg-blue-50"
              borderColor="border-blue-100"
            />

            {/* Service 2: Mobile App */}
            <ServiceDetailCard 
              title="Mobile Application Development"
              description="We build mobile applications that support:"
              points={[
                "Learning on the go",
                "Content consumption",
                "Progress tracking",
                "User engagement"
              ]}
              footerText="Applications are designed with performance, usability, and long-term maintainability in mind."
              icon={Smartphone}
              color="text-indigo-600"
              bgColor="bg-indigo-50"
              borderColor="border-indigo-100"
            />

            {/* Service 3: AI Systems */}
            <ServiceDetailCard 
              title="AI & Data-Driven Systems"
              description="Artificial intelligence plays a central role in SUPRAGO’s roadmap. We work on:"
              points={[
                "Intelligent assessments",
                "Adaptive learning flows",
                "Performance analytics",
                "Automation of educational workflows"
              ]}
              footerText="Empowering education with intelligent, data-backed insights."
              icon={BrainCircuit}
              color="text-purple-600"
              bgColor="bg-purple-50"
              borderColor="border-purple-100"
            />

            {/* Service 4: Custom Solutions */}
            <ServiceDetailCard 
              title="Custom Digital Solutions"
              description="We support organizations with tailored solutions:"
              points={[
                "Specific operational requirements",
                "Educational workflow tools",
                "Custom integrations",
                "Digital transformation consulting"
              ]}
              footerText="We also support organizations and institutions with custom-built digital solutions tailored to specific operational or educational requirements."
              icon={Settings}
              color="text-slate-700"
              bgColor="bg-slate-100"
              borderColor="border-slate-200"
            />

          </motion.div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Need a custom solution?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Whether you need a robust LMS, an AI-driven assessment tool, or a complete digital transformation for your institution, we are here to help.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-900 bg-white rounded-xl hover:bg-blue-50 transition-all duration-300 group"
          >
            Start a Project
            <ArrowRight className="ml-2 w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
};

// --- Sub-Components ---

const ArchitectureCard = ({ icon: Icon, title, subtitle }) => (
  <div className="flex flex-col items-center p-4 text-center group cursor-default">
    <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors duration-300">
      <Icon className="w-7 h-7 text-slate-600 group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
    <p className="text-sm text-slate-500">{subtitle}</p>
  </div>
);

const ServiceDetailCard = ({ title, description, points, footerText, icon: Icon, color, bgColor, borderColor }) => (
  <motion.div 
    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
    className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
  >
    {/* Header */}
    <div className="flex items-start justify-between mb-6">
      <div className={`p-3 rounded-xl ${bgColor} ${color}`}>
        <Icon className="w-8 h-8" />
      </div>
    </div>

    {/* Title & Desc */}
    <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 mb-6">{description}</p>

    {/* Bullet Points */}
    <ul className="space-y-3 mb-8 flex-grow">
      {points.map((point, index) => (
        <li key={index} className="flex items-start gap-3">
          <CheckCircle2 className={`w-5 h-5 ${color} flex-shrink-0 mt-0.5`} />
          <span className="text-slate-700 font-medium">{point}</span>
        </li>
      ))}
    </ul>

    {/* Footer Note */}
    <div className={`pt-4 border-t ${borderColor}`}>
      <p className="text-sm text-slate-500 italic leading-relaxed">
        "{footerText}"
      </p>
    </div>
  </motion.div>
);

export default Services;