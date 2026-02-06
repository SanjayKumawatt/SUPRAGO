import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center bg-slate-900 overflow-hidden">
      
      {/* 1. Background Image (Changed) */}
      <div className="absolute inset-0 z-0">
        <img 
          // New Image: Abstract Neural Network / Digital Connection
          src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop" 
          alt="AI Network Background" 
          className="w-full h-full object-cover opacity-30" // Opacity thodi kam ki hai taaki text clear dikhe
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/50" />
      </div>

      {/* 2. Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <span className="inline-block py-1 px-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-semibold tracking-wide mb-6">
              AI-POWERED LEARNING
            </span>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
              SUPRAGO EDU <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                TECH PRIVATE LIMITED
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl text-slate-300 font-medium mb-6">
              An AI-Driven Education Technology Startup
            </h2>
            
            <p className="text-lg text-indigo-200 font-light italic mb-8 border-l-4 border-indigo-500 pl-4">
              Building smarter learning experiences for the future.
            </p>

            {/* Description Text */}
            <div className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 space-y-4">
              <p>
                SUPRAGO EDU TECH PRIVATE LIMITED is a Bangalore-based EdTech startup focused on reimagining education through technology, artificial intelligence, and practical skill development. We are building digital learning solutions that help students and professionals acquire industry-relevant skills in a structured, accessible, and outcome-oriented way.
              </p>
              <p>
                Our platform is being designed to support modern learners, educators, and institutions by combining intelligent systems, practical training models, and scalable digital infrastructure.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/services" 
                className="group inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-900/20"
              >
                Explore Our Services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-slate-200 border-2 border-slate-700 rounded-lg hover:bg-slate-800 hover:border-slate-500 hover:text-white transition-all duration-300"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Us
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;