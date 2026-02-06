import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Rocket } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      
      {/* 1. Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900">
        {/* Abstract Shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-blue-200 text-sm font-medium mb-8 backdrop-blur-sm">
            <Rocket className="w-4 h-4 text-yellow-400" />
            <span>Ready to innovate?</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Join the Future of <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">
              AI-Powered Education
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-blue-100/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you are an institution looking for digital transformation or a learner ready to upskill, 
            <strong className="text-white"> SUPRAGO EDU TECH </strong> 
            is your partner in building smarter learning ecosystems.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Primary Button */}
            <Link 
              to="/contact" 
              className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-900 bg-white rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg shadow-blue-900/50 transform hover:-translate-y-1"
            >
              Get in Touch
              <Mail className="ml-2 w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            </Link>

            {/* Secondary Button */}
            <Link 
              to="/services" 
              className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border-2 border-white/20 rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              Explore Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

          </div>

          {/* Footer Note */}
          <p className="mt-8 text-sm text-blue-300/60 font-medium">
            Building scalable solutions for India and beyond.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default CTASection;