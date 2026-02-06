import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CreditCard, 
  Clock, 
  BookOpen, 
  Users, 
  Layout, 
  Mail, 
  ArrowRight, 
  CheckCircle2,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const Pricing = () => {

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

      {/* 1. HERO SECTION */}
      <section className="relative bg-white py-24 overflow-hidden border-b border-slate-100">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-widest mb-6">
              <CreditCard className="w-4 h-4" /> Value First
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Transparent & <br />
              <span className="text-blue-600">Flexible Pricing</span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
              SUPRAGO follows a transparent pricing philosophy. We believe education should be valued by its outcome, not just a price tag.
            </p>

            {/* Breadcrumb */}
            <div className="inline-flex items-center gap-2 text-slate-500 text-sm font-medium bg-white px-5 py-2 rounded-full border border-slate-200 shadow-sm">
              <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-blue-600">Pricing</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PRICING FACTORS (Why fees vary) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">What determines the program fee?</h2>
            <p className="text-slate-500">Our program fees depend on four key factors:</p>
          </div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <FactorCard 
              icon={Clock} 
              title="Learning Duration" 
              desc="Short-term crash courses vs. intensive long-term bootcamps." 
              color="text-blue-600"
              bg="bg-blue-50"
            />
            <FactorCard 
              icon={BookOpen} 
              title="Content Depth" 
              desc="Fundamental overviews vs. deep-dive specialized technical tracks." 
              color="text-indigo-600"
              bg="bg-indigo-50"
            />
            <FactorCard 
              icon={Users} 
              title="Mentorship" 
              desc="Level of 1-on-1 guidance and expert involvement required." 
              color="text-purple-600"
              bg="bg-purple-50"
            />
            <FactorCard 
              icon={Layout} 
              title="Platform Access" 
              desc="Standard access vs. premium tools and resource libraries." 
              color="text-teal-600"
              bg="bg-teal-50"
            />
          </motion.div>

        </div>
      </section>

      {/* 3. AFFORDABILITY MISSION */}
      <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm"
          >
            <ShieldCheck className="w-12 h-12 text-green-400 mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              "As a startup, we actively work to keep learning accessible and affordable."
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              We understand the value of money for students and early professionals. Our pricing structures are designed to be competitive without compromising on the quality of technology or mentorship.
            </p>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center px-8 py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Check Eligibility & Pricing
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 4. FINAL CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3">
            <Mail className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Get the latest details</h2>
          <p className="text-slate-600 mb-8 text-lg">
            Since our programs evolve rapidly, we recommend reaching out directly for the most up-to-date fee structures.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 group"
            >
              Contact Our Team
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all"
            >
              Request Brochure
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
};

// --- Helper Component ---

const FactorCard = ({ icon: Icon, title, desc, color, bg }) => (
  <motion.div 
    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all text-center group h-full flex flex-col items-center"
  >
    <div className={`w-14 h-14 ${bg} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
      <Icon className={`w-7 h-7 ${color}`} />
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

export default Pricing;