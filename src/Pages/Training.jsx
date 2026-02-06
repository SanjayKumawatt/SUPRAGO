import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Lightbulb, 
  Hammer, 
  Bot, 
  Map, 
  Users, 
  MonitorPlay, 
  Layers, 
  Briefcase, 
  Code2, 
  BarChart3, 
  BrainCircuit, 
  CheckCircle2,
  ChevronRight,
  Sparkles,
  GraduationCap
} from 'lucide-react';

const Training = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-white font-sans min-h-screen">

      {/* 1. PAGE HERO */}
      <section className="relative bg-slate-50 py-24 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 bg-white/50"></div>
        
        {/* Abstract shapes for visual interest */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-6">
              <GraduationCap className="w-4 h-4" /> Skill Acquisition
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Training & <br />
              <span className="text-blue-600">Learning Programs</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              SUPRAGO’s training services are designed around skill acquisition, not just content delivery. As a startup, we are building structured training programs that combine conceptual clarity with hands-on practice.
            </p>

            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 text-slate-500 text-sm font-medium bg-white px-5 py-2 rounded-full border border-slate-200 shadow-sm">
              <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-blue-600">Training Programs</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE PILLARS (4 Cards) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6">
            <PillarCard icon={Lightbulb} title="Conceptual Clarity" delay={0} />
            <PillarCard icon={Hammer} title="Hands-on Practice" delay={0.1} />
            <PillarCard icon={Bot} title="AI-Assisted Feedback" delay={0.2} />
            <PillarCard icon={Map} title="Guided Journeys" delay={0.3} />
          </div>
        </div>
      </section>

      {/* 3. MODELS & FOCUS AREAS (Split Section) */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Left: Learning Models */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <span className="p-2 bg-indigo-100 rounded-lg text-indigo-600"><Layers className="w-6 h-6" /></span>
                Learning Models
              </h2>
              
              <div className="space-y-4">
                <ModelItem icon={Users} title="Instructor-led live training" />
                <ModelItem icon={MonitorPlay} title="Guided self-paced learning" />
                <ModelItem icon={Layers} title="Hybrid learning formats" />
                <ModelItem icon={Briefcase} title="Project-based modules" />
              </div>

              <div className="mt-8 p-4 bg-white border-l-4 border-indigo-500 rounded-r-lg shadow-sm">
                <p className="text-slate-600 italic font-medium">
                  "Each model is designed to evolve as our platform grows."
                </p>
              </div>
            </motion.div>

            {/* Right: Focus Areas */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <span className="p-2 bg-blue-100 rounded-lg text-blue-600"><Code2 className="w-6 h-6" /></span>
                Focus Areas
              </h2>
              <p className="text-slate-600 mb-6">Our training initiatives focus on:</p>

              <div className="grid gap-4">
                <FocusItem text="Technology fundamentals" />
                <FocusItem text="Software development skills" />
                <FocusItem text="Data and analytical thinking" />
                <FocusItem text="AI-enabled problem solving" />
                <FocusItem text="Professional readiness" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. AI FEATURE SECTION (Highlight) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              
              {/* Text Content */}
              <div>
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/10">
                  <Sparkles className="w-7 h-7 text-yellow-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">How AI Supports Learning</h2>
                
                <ul className="space-y-4 mb-8">
                  <AiListItem text="Personalized learning paths" />
                  <AiListItem text="Progress tracking and insights" />
                  <AiListItem text="Skill gap identification" />
                  <AiListItem text="Smart evaluations" />
                </ul>

                <div className="inline-block px-6 py-3 bg-white/10 border border-white/20 rounded-lg backdrop-blur-sm">
                  <p className="text-blue-200 font-medium text-sm">
                    "AI is used to support learners, not replace human guidance."
                  </p>
                </div>
              </div>

              {/* Visual Placeholder for AI */}
              <div className="bg-gradient-to-br from-indigo-500/20 to-blue-500/20 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                <div className="flex flex-col gap-4">
                    {/* Simulated Dashboard UI */}
                    <div className="h-4 bg-white/20 rounded w-3/4 mb-2"></div>
                    <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-sm font-mono text-white/80">
                      AI Analysis in progress...
                    </div>
                    <div className="flex gap-4 mt-2">
                        <div className="h-20 flex-1 bg-white/10 rounded-lg"></div>
                        <div className="h-20 flex-1 bg-white/10 rounded-lg"></div>
                    </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. CTA Bottom */}
      <section className="bg-white pb-20 pt-10 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Ready to upgrade your skills?</h2>
          <Link 
            to="/contact" 
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
          >
            Enquire Now
          </Link>
        </div>
      </section>

    </div>
  );
};

// --- Sub-Components ---

const PillarCard = ({ icon: Icon, title, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="bg-white p-6 rounded-xl border border-slate-100 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all text-center group"
  >
    <div className="w-14 h-14 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
      <Icon className="w-7 h-7 text-slate-500 group-hover:text-blue-600 transition-colors" />
    </div>
    <h3 className="font-bold text-slate-800">{title}</h3>
  </motion.div>
);

const ModelItem = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-indigo-300 transition-colors shadow-sm">
    <div className="bg-indigo-50 p-2 rounded-lg">
      <Icon className="w-5 h-5 text-indigo-600" />
    </div>
    <span className="font-medium text-slate-700">{title}</span>
  </div>
);

const FocusItem = ({ text }) => (
  <div className="flex items-center gap-3 p-3 border-b border-slate-200 last:border-0 hover:bg-white hover:pl-4 transition-all rounded-lg">
    <CheckCircle2 className="w-5 h-5 text-green-500" />
    <span className="text-slate-700 font-medium">{text}</span>
  </div>
);

const AiListItem = ({ text }) => (
  <li className="flex items-start gap-3">
    <BrainCircuit className="w-5 h-5 text-blue-400 mt-1" />
    <span className="text-slate-200 text-lg">{text}</span>
  </li>
);

export default Training;