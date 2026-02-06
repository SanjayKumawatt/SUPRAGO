import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Eye, 
  Lightbulb, 
  Hammer, 
  ShieldCheck, 
  Rocket, 
  MapPin, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* 1. PAGE HERO / HEADER */}
      <section className="relative bg-slate-900 py-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">About Us</h1>
            <div className="flex justify-center items-center gap-2 text-slate-400 text-sm font-medium">
              <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-blue-500">About SUPRAGO</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. MAIN INTRODUCTION (Who We Are) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                <MapPin className="w-3 h-3" /> Bangalore, India
              </div>
              
              <h2 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">
                SUPRAGO EDU TECH <br />
                <span className="text-blue-600">PRIVATE LIMITED</span>
              </h2>

              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                We are an emerging Education Technology startup headquartered in Bangalore. We are building a technology-driven ecosystem that enables learners to develop relevant skills for the modern digital economy.
              </p>

              <p className="text-slate-600 mb-6">
                Education is evolving rapidly, but traditional learning systems often struggle to keep pace with real industry needs. <strong className="text-slate-900">SUPRAGO</strong> was founded to address this gap. Rather than focusing on rote learning, we emphasize learning by doing, supported by technology.
              </p>

              {/* Intersection Points (Moved Here) */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Our Work Intersection:</h3>
                <div className="flex flex-wrap gap-3">
                  {['Education', 'Software Engineering', 'Artificial Intelligence', 'Digital Infrastructure'].map((item, index) => (
                    <span key={index} className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                <p className="text-blue-900 font-medium italic">
                  "Our focus is on product development, platform innovation, and scalable learning models rather than traditional classroom-only education."
                </p>
              </div>
            </motion.div>

            {/* Right: Visual / Tech Team Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Decorative Background Element */}
              <div className="absolute inset-0 bg-blue-600 rounded-2xl transform translate-x-4 translate-y-4"></div>
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  // New Tech Team Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                  alt="Tech professionals collaborating" 
                  className="w-full h-auto object-cover"
                />
                {/* Overlay for better text visibility if needed later */}
                <div className="absolute inset-0 bg-slate-900/10"></div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Mission Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To design and deliver technology-powered education solutions that help learners build practical skills, adapt continuously, and grow confidently in a rapidly changing world.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-800 flex flex-col items-center text-center text-white"
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 text-blue-400">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-slate-300 leading-relaxed">
                To become a trusted EdTech platform that uses AI and modern technology to make skill-based education accessible, adaptive, and scalable across India and beyond.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. OUR VALUES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Our Core Values</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard 
              icon={Lightbulb} 
              title="Innovation" 
              desc="Innovation over imitation." 
              color="text-amber-500" 
            />
            <ValueCard 
              icon={Hammer} 
              title="Application" 
              desc="Learning through real application." 
              color="text-blue-500" 
            />
            <ValueCard 
              icon={ShieldCheck} 
              title="Integrity" 
              desc="Transparency and integrity." 
              color="text-green-500" 
            />
            <ValueCard 
              icon={Rocket} 
              title="Impact" 
              desc="Long-term impact over short-term hype." 
              color="text-purple-500" 
            />
          </div>
        </div>
      </section>

      {/* 5. CTA STRIP */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Ready to join the future of learning?</h2>
          <Link 
            to="/contact" 
            className="inline-block bg-white text-blue-700 font-bold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>

    </div>
  );
};

// Helper Component for Values
const ValueCard = ({ icon: Icon, title, desc, color }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center group">
    <div className={`w-14 h-14 mx-auto rounded-full bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-white group-hover:shadow-sm transition-all`}>
      <Icon className={`w-7 h-7 ${color}`} />
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm">{desc}</p>
  </div>
);

export default About;