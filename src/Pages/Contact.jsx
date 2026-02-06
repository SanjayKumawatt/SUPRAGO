import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle2, 
  ChevronRight,
  MessageSquare,
  User,
  HelpCircle
} from 'lucide-react';

const Contact = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '', // This is the specific field you asked for
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate Network Request (API Call)
    setTimeout(() => {
      // Yahan actual backend logic aayega later
      console.log('Form Data:', formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 font-sans min-h-screen">

      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-900 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Contact Us</h1>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
              If you are a student, professional, institution, or technology partner interested in our work, feel free to reach out. Our team will respond as soon as possible.
            </p>
            <div className="inline-flex items-center gap-2 text-slate-400 text-sm font-medium bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-blue-500">Contact</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. MAIN CONTENT GRID */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

            {/* LEFT COLUMN: Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                {/* Address Card */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 text-blue-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Our Office</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Plot 50, K.no.79, Anjanadri Layout, <br />
                      Krishnarajapuram, Bangalore, <br />
                      Bangalore North, Karnataka, India, 560036.
                    </p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0 text-indigo-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Email Us</h3>
                    <p className="text-slate-600 mb-1">General Inquiries & Support:</p>
                    <a href="mailto:support@supragoedutech.in" className="text-blue-600 font-medium hover:underline">
                      support@supragoedutech.in
                    </a>
                  </div>
                </div>

                
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Contact Form / Success Message */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10 relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                
                {/* 1. SUCCESS STATE (Shows after submit) */}
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-10 h-full"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                    <p className="text-slate-600 mb-8 max-w-sm">
                      Thank you for contacting SUPRAGO. We have received your request regarding <strong>{formData.inquiryType}</strong> and will get back to you shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', inquiryType: '', message: '' });
                      }}
                      className="text-blue-600 font-bold hover:text-blue-800 underline underline-offset-4"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  
                  /* 2. FORM STATE */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            name="name"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Phone (Optional)</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                          <input
                            type="tel"
                            name="phone"
                            placeholder="+91 98765..."
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Inquiry Type Select Field */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 flex items-center gap-1">
                        What can we help you with? <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <HelpCircle className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <select
                          name="inquiryType"
                          required
                          value={formData.inquiryType}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none text-slate-700"
                        >
                          <option value="" disabled>Select Inquiry Type</option>
                          <option value="Software Services">Software Services Development</option>
                          <option value="Training Programs">Training & Learning Programs</option>
                          <option value="Pricing">Fee Structure & Pricing</option>
                          <option value="Careers">Career Guidance</option>
                          <option value="Partnership">Partnership & Collaboration</option>
                          <option value="Other">Other Query</option>
                        </select>
                        <div className="absolute right-4 top-3.5 pointer-events-none">
                          <ChevronRight className="w-4 h-4 text-slate-400 rotate-90" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Message</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <textarea
                          name="message"
                          required
                          rows="4"
                          placeholder="Tell us more about your requirements..."
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                        ></textarea>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Message <Send className="w-5 h-5" />
                        </span>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;