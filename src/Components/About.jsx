import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Cpu, 
  BrainCircuit, 
  Briefcase, 
  Layers, 
  Zap, 
  UserCheck, 
  TrendingUp 
} from 'lucide-react';

const AboutSection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP SECTION: Who We Are & What We Are Building */}
        <motion.div 
          className="grid md:grid-cols-2 gap-12 lg:gap-16 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Column 1: Who We Are */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-1 w-10 bg-blue-600 rounded-full"></span>
              <h2 className="text-sm font-bold text-blue-600 tracking-wider uppercase">Overview</h2>
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h3>
            
            <p className="text-slate-600 leading-relaxed mb-6">
              Education is evolving rapidly, but traditional learning systems often struggle to keep pace with real industry needs. <strong className="text-slate-900">SUPRAGO</strong> was founded to address this gap.
            </p>
            
            <p className="text-slate-600 font-medium mb-4">
              We are an early-stage EdTech company working on:
            </p>

            <ul className="space-y-3 mb-6">
              {[
                "Technology-enabled learning programs",
                "AI-assisted assessment and personalization",
                "Practical, skill-based education models",
                "Digital platforms for scalable learning delivery"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-slate-600 italic border-l-4 border-blue-200 pl-4 py-1">
              "Rather than focusing on rote learning, we emphasize learning by doing, supported by technology."
            </p>
          </motion.div>

          {/* Column 2: What We Are Building */}
          <motion.div variants={itemVariants} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="w-6 h-6 text-indigo-600" />
              <h3 className="text-2xl font-bold text-slate-900">What We Are Building</h3>
            </div>

            <p className="text-slate-600 leading-relaxed mb-6">
              At SUPRAGO, we are actively developing:
            </p>

            <ul className="space-y-4 mb-8">
              {[
                { text: "AI-powered learning frameworks that adapt to learner progress", icon: BrainCircuit },
                { text: "Skill-focused training programs aligned with real-world use cases", icon: Briefcase },
                { text: "Digital education platforms that support growth and scale", icon: Layers },
                { text: "Software solutions for learning, assessment, and analytics", icon: Cpu }
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="bg-indigo-50 p-2 rounded-md">
                    <item.icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <span className="text-slate-700 font-medium mt-1">{item.text}</span>
                </li>
              ))}
            </ul>

            <p className="text-slate-800 font-semibold text-center bg-indigo-50 py-3 rounded-lg">
              Our approach is research-driven, technology-first, and built for long-term scalability.
            </p>
          </motion.div>
        </motion.div>


        {/* BOTTOM SECTION: Core Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-slate-900">Our Core Philosophy</h3>
            <p className="text-slate-500 mt-2">SUPRAGO is committed to building systems that reflect these principles.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <PhilosophyCard 
              icon={Briefcase} 
              title="Practical" 
              desc="Education should be practical" 
              color="text-blue-600"
              bg="bg-blue-50"
            />
            <PhilosophyCard 
              icon={Zap} 
              title="Simple" 
              desc="Technology should simplify learning" 
              color="text-amber-600"
              bg="bg-amber-50"
            />
            <PhilosophyCard 
              icon={UserCheck} 
              title="Personalized" 
              desc="AI should personalize experiences" 
              color="text-purple-600"
              bg="bg-purple-50"
            />
            <PhilosophyCard 
              icon={TrendingUp} 
              title="Opportunity" 
              desc="Skills should lead to real opportunities" 
              color="text-green-600"
              bg="bg-green-50"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

// Helper Component for Cards
const PhilosophyCard = ({ icon: Icon, title, desc, color, bg }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-all"
  >
    <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center ${bg} mb-4`}>
      <Icon className={`w-7 h-7 ${color}`} />
    </div>
    <h4 className="text-lg font-bold text-slate-900 mb-2">{title}</h4>
    <p className="text-slate-600 font-medium">{desc}</p>
  </motion.div>
);

export default AboutSection;