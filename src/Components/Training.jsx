import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Users, 
  MonitorPlay, 
  Layers, 
  Target, 
  Code2, 
  BarChart3, 
  BrainCircuit, 
  Briefcase, 
  Sparkles,
  Bot,
  Lightbulb,
  Hammer,
  Map,
  CheckCircle2
} from 'lucide-react';

const TrainingSection = () => {
  return (
    <section className="py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. HEADER & INTRO */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">
              Skill Development
            </h2>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
              Training & Learning Programs
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              SUPRAGO’s training services are designed around skill acquisition, not just content delivery. As a startup, we are building structured training programs that combine:
            </p>
          </motion.div>
        </div>

        {/* 2. CORE PILLARS (4 Small Cards) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <PillarCard icon={Lightbulb} title="Conceptual Clarity" />
          <PillarCard icon={Hammer} title="Hands-on Practice" />
          <PillarCard icon={Bot} title="AI-Assisted Feedback" />
          <PillarCard icon={Map} title="Guided Journeys" />
        </div>

        {/* 3. MODELS & FOCUS AREAS (Split Layout) */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          
          {/* Left: Learning Models */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Learning Models</h3>
            </div>
            
            <div className="space-y-4">
              <ModelItem icon={Users} title="Instructor-led live training" />
              <ModelItem icon={MonitorPlay} title="Guided self-paced learning" />
              <ModelItem icon={BookOpen} title="Hybrid learning formats" />
              <ModelItem icon={Layers} title="Project-based modules" />
            </div>
            <p className="mt-6 text-sm text-slate-500 italic border-l-2 border-slate-300 pl-3">
              "Each model is designed to evolve as our platform grows."
            </p>
          </motion.div>

          {/* Right: Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Focus Areas</h3>
            </div>

            <p className="text-slate-600 mb-6">Our training initiatives focus on building real-world capabilities:</p>
            
            <div className="flex flex-wrap gap-3">
              <FocusTag icon={Code2} text="Technology Fundamentals" />
              <FocusTag icon={Code2} text="Software Development" />
              <FocusTag icon={BarChart3} text="Data & Analytical Thinking" />
              <FocusTag icon={BrainCircuit} text="AI-Enabled Problem Solving" />
              <FocusTag icon={Briefcase} text="Professional Readiness" />
            </div>
          </motion.div>
        </div>

        {/* 4. AI FEATURE BOX (Highlighted Section) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 md:p-12 text-white shadow-xl overflow-hidden relative"
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-400 opacity-10 rounded-full -ml-10 -mb-10 blur-2xl"></div>

          <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
            
            {/* AI Header */}
            <div className="md:col-span-1">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
                <Sparkles className="w-8 h-8 text-yellow-300" />
              </div>
              <h3 className="text-3xl font-bold mb-4">How AI Supports Learning</h3>
              <p className="text-blue-200 leading-relaxed">
                AI is used to support learners, not replace human guidance.
              </p>
            </div>

            {/* AI Features List */}
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
              <AiFeature title="Personalized Paths" desc="Tailored learning journeys." />
              <AiFeature title="Progress Insights" desc="Tracking growth & milestones." />
              <AiFeature title="Skill Gaps" desc="Smart identification of needs." />
              <AiFeature title="Smart Evaluations" desc="Beyond simple grading." />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

// --- Helper Components ---

const PillarCard = ({ icon: Icon, title }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-center shadow-sm hover:shadow-md transition-all"
  >
    <div className="w-12 h-12 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
      <Icon className="w-6 h-6 text-blue-600" />
    </div>
    <h4 className="font-semibold text-slate-800 text-sm leading-tight">{title}</h4>
  </motion.div>
);

const ModelItem = ({ icon: Icon, title }) => (
  <div className="flex items-center p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all group">
    <Icon className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors mr-4" />
    <span className="text-slate-700 font-medium group-hover:text-slate-900">{title}</span>
  </div>
);

const FocusTag = ({ icon: Icon, text }) => (
  <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium border border-slate-200 hover:bg-white hover:border-indigo-300 transition-colors cursor-default">
    <Icon className="w-4 h-4 text-indigo-500" />
    {text}
  </span>
);

const AiFeature = ({ title, desc }) => (
  <div className="bg-white/10 p-4 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
    <div className="flex items-center gap-2 mb-1">
      <CheckCircle2 className="w-5 h-5 text-green-400" />
      <h4 className="font-bold text-white text-lg">{title}</h4>
    </div>
    <p className="text-blue-100 text-sm pl-7 opacity-80">{desc}</p>
  </div>
);

export default TrainingSection;