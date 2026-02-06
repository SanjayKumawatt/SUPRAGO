import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Code2, 
  Layers, 
  TrendingUp, 
  ChevronRight, 
  CheckCircle2, 
  RefreshCw, 
  MessageSquare, 
  Cpu,
  ArrowRight
} from 'lucide-react';

const Programs = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="bg-slate-50 font-sans min-h-screen">

      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-900 py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/90"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <BookOpen className="w-4 h-4" /> Structured Learning
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              Our <span className="text-blue-500">Programs</span>
            </h1>
            
            <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              SUPRAGO offers early-stage structured programs designed to help learners build a strong foundation in modern technology domains.
            </p>

            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 text-slate-400 text-sm font-medium bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
              <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-blue-500">Programs</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. REFINEMENT FACTORS (Why Us?) */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-slate-500 font-medium">Programs are continuously refined based on:</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <RefinementCard icon={TrendingUp} text="Industry Trends" color="text-blue-600" bg="bg-blue-50" />
            <RefinementCard icon={MessageSquare} text="Learner Feedback" color="text-indigo-600" bg="bg-indigo-50" />
            <RefinementCard icon={Cpu} text="Technology Evolution" color="text-purple-600" bg="bg-purple-50" />
          </div>
        </div>
      </section>

      {/* 3. PROGRAM CATEGORIES (Main Grid) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Program Categories</h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full mx-auto mt-4"></div>
          </div>

          <motion.div 
            className="grid lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            
            {/* Card 1: Technology Foundation */}
            <ProgramCard 
              title="Technology Foundation Programs"
              subtitle="Designed for beginners and career starters"
              icon={Code2}
              theme="blue"
              variants={cardVariants}
              points={[
                "Programming fundamentals",
                "Logical thinking & problem solving",
                "Software basics"
              ]}
            />

            {/* Card 2: Specialization (Highlighted) */}
            <ProgramCard 
              title="Specialization-Oriented Learning Paths"
              subtitle="Focused tracks in specialized areas"
              icon={Layers}
              theme="dark" // Special Dark Theme
              variants={cardVariants}
              points={[
                "Data & analytics foundations",
                "Full-stack development concepts",
                "Cloud & DevOps fundamentals",
                "AI & automation basics"
              ]}
            />

            {/* Card 3: Skill Enhancement */}
            <ProgramCard 
              title="Skill Enhancement Modules"
              subtitle="Short-term learning modules"
              icon={TrendingUp}
              theme="indigo"
              variants={cardVariants}
              points={[
                "Upskilling professionals",
                "Students exploring technology",
                "Career transition learners"
              ]}
            />

          </motion.div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="bg-slate-900 py-20 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Start building your future today</h2>
          <p className="text-slate-400 mb-8 text-lg">
            Whether you are starting from scratch or looking to specialize, we have a structured path for you.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              to="/contact" 
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all shadow-lg shadow-blue-900/50 flex items-center"
            >
              Apply Now <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

// --- Sub-Components ---

const RefinementCard = ({ icon: Icon, text, color, bg }) => (
  <div className="flex items-center justify-center gap-3 p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all bg-white group">
    <div className={`p-2 rounded-lg ${bg} ${color} group-hover:scale-110 transition-transform`}>
      <Icon className="w-5 h-5" />
    </div>
    <span className="font-semibold text-slate-700">{text}</span>
  </div>
);

const ProgramCard = ({ title, subtitle, points, icon: Icon, theme, variants }) => {
  // Theme configuration
  const isDark = theme === 'dark';
  const styles = isDark ? {
    cardBg: 'bg-slate-900',
    titleColor: 'text-white',
    subColor: 'text-slate-400',
    iconBg: 'bg-slate-800',
    iconColor: 'text-blue-400',
    pointColor: 'text-slate-300',
    checkColor: 'text-blue-500',
    borderColor: 'border-slate-800'
  } : {
    cardBg: 'bg-white',
    titleColor: 'text-slate-900',
    subColor: 'text-slate-500',
    iconBg: theme === 'indigo' ? 'bg-indigo-50' : 'bg-blue-50',
    iconColor: theme === 'indigo' ? 'text-indigo-600' : 'text-blue-600',
    pointColor: 'text-slate-600',
    checkColor: theme === 'indigo' ? 'text-indigo-500' : 'text-blue-500',
    borderColor: 'border-slate-200'
  };

  return (
    <motion.div 
      variants={variants}
      whileHover={{ y: -8 }}
      className={`${styles.cardBg} p-8 rounded-2xl shadow-lg border ${styles.borderColor} flex flex-col h-full relative overflow-hidden group`}
    >
      {/* Top Accent Line */}
      <div className={`absolute top-0 left-0 w-full h-1 ${isDark ? 'bg-blue-500' : (theme === 'indigo' ? 'bg-indigo-500' : 'bg-blue-500')}`}></div>

      <div className="mb-6">
        <div className={`w-14 h-14 ${styles.iconBg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform`}>
          <Icon className={`w-7 h-7 ${styles.iconColor}`} />
        </div>
        <h3 className={`text-2xl font-bold ${styles.titleColor} mb-2`}>{title}</h3>
        <p className={`text-sm ${styles.subColor} italic`}>{subtitle}</p>
      </div>

      <div className={`w-full h-px ${isDark ? 'bg-slate-800' : 'bg-slate-100'} mb-6`}></div>

      <ul className="space-y-4 flex-grow">
        {points.map((point, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle2 className={`w-5 h-5 ${styles.checkColor} flex-shrink-0 mt-0.5`} />
            <span className={`${styles.pointColor} font-medium`}>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 pt-4">
        <Link to={"/contact"} className={`inline-flex items-center text-sm font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'} group-hover:translate-x-1 transition-transform cursor-pointer`}>
          Learn More <ChevronRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default Programs;