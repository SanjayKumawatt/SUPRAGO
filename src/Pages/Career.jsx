import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  FileText, 
  Briefcase, 
  Users, 
  Layers, 
  Handshake, 
  TrendingUp, 
  ChevronRight,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const Career = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-slate-50 font-sans min-h-screen">

      {/* 1. HERO SECTION */}
      <section className="relative bg-white py-24 overflow-hidden border-b border-slate-100">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-60 translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-bold uppercase tracking-widest mb-6">
              <TrendingUp className="w-4 h-4" /> Career Growth
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Learner Support <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                & Guidance
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              While SUPRAGO is in its growth phase, we place strong emphasis on learner guidance and career awareness. We believe in nurturing talent beyond just technical skills.
            </p>

            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 text-slate-500 text-sm font-medium bg-white px-5 py-2 rounded-full border border-slate-200 shadow-sm">
              <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-teal-600">Career Support</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SUPPORT FEATURES GRID */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Comprehensive Support System</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-400 mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-500">Our support framework includes:</p>
          </div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            
            {/* 1. Learning Roadmaps */}
            <SupportCard 
              title="Learning Roadmaps"
              icon={Compass}
              color="text-blue-600"
              bg="bg-blue-50"
              desc="Structured paths to guide your learning journey."
              variants={cardVariants}
            />

            {/* 2. Portfolio Guidance */}
            <SupportCard 
              title="Portfolio Guidance"
              icon={Layers}
              color="text-purple-600"
              bg="bg-purple-50"
              desc="Building a showcase of your real-world projects."
              variants={cardVariants}
            />

            {/* 3. Resume Basics */}
            <SupportCard 
              title="Resume Basics"
              icon={FileText}
              color="text-teal-600"
              bg="bg-teal-50"
              desc="Crafting professional profiles that stand out."
              variants={cardVariants}
            />

            {/* 4. Interview Prep (Centered in next row on large screens) */}
            <div className="lg:col-start-1 lg:col-end-2">
               <SupportCard 
                title="Interview Preparation"
                icon={Users}
                color="text-orange-600"
                bg="bg-orange-50"
                desc="Frameworks to crack technical and HR rounds."
                variants={cardVariants}
              />
            </div>

             {/* 5. Mentorship */}
             <div className="lg:col-start-2 lg:col-end-4 lg:col-span-2">
                <motion.div 
                    variants={cardVariants}
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-2xl shadow-lg flex flex-col md:flex-row items-center gap-6 h-full text-white"
                >
                    <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                        <Handshake className="w-10 h-10 text-teal-400" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-2">Mentorship Sessions</h3>
                        <p className="text-slate-300">
                            Direct guidance from industry mentors to bridge the gap between learning and application.
                        </p>
                    </div>
                </motion.div>
             </div>

          </motion.div>
        </div>
      </section>

      {/* 3. ECOSYSTEM GROWTH SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-50 rounded-3xl p-8 md:p-16 text-center border border-teal-100">
            
            <div className="inline-block p-4 bg-white rounded-full shadow-sm mb-6">
              <TrendingUp className="w-8 h-8 text-teal-600" />
            </div>
            
            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-6">
              Growing Together
            </h2>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
              "Our ecosystem is designed to grow gradually with partnerships and industry collaborations."
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-500">
               <span className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200">
                 <CheckCircle2 className="w-4 h-4 text-teal-500" /> Industry Partnerships
               </span>
               <span className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200">
                 <CheckCircle2 className="w-4 h-4 text-teal-500" /> Corporate Collaborations
               </span>
               <span className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200">
                 <CheckCircle2 className="w-4 h-4 text-teal-500" /> Academic Alliances
               </span>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SIMPLE CTA */}
      <section className="bg-slate-900 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-6">Start your career journey with SUPRAGO</h2>
          <Link 
            to="/contact" 
            className="inline-flex items-center px-8 py-3 bg-teal-500 text-white font-bold rounded-lg hover:bg-teal-600 transition-colors shadow-lg shadow-teal-500/20 group"
          >
            Get Guidance <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
};

// --- Sub-Component ---

const SupportCard = ({ icon: Icon, title, desc, color, bg, variants }) => (
  <motion.div 
    variants={variants}
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all h-full"
  >
    <div className={`w-14 h-14 ${bg} rounded-xl flex items-center justify-center mb-6`}>
      <Icon className={`w-7 h-7 ${color}`} />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

export default Career;