import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Mail, Server, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  const currentDate = new Date().toLocaleDateString(); // Auto-sets today's date, or hardcode it

  const sections = [
    { id: "collect", title: "1. Information We Collect", icon: Eye },
    { id: "use", title: "2. How We Use Information", icon: Server },
    { id: "ai", title: "3. Use of AI", icon: Cpu },
    { id: "cookies", title: "4. Cookies & Tracking", icon: Lock },
    { id: "security", title: "6. Data Security", icon: Shield },
    { id: "contact", title: "12. Contact Information", icon: Mail },
  ];

  return (
    <div className="bg-white font-sans text-slate-700 min-h-screen">
      
      {/* Header */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-widest mb-6">
              <Shield className="w-4 h-4" /> Legal
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-slate-400">SUPRAGO EDU TECH PRIVATE LIMITED</p>
            <p className="text-sm text-slate-500 mt-2">Effective Date: {currentDate}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        
        {/* Sidebar Nav (Desktop) */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-1">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-3">On this page</p>
            {sections.map(section => (
              <a 
                key={section.id} 
                href={`#${section.id}`} 
                className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <section.icon className="w-4 h-4" /> {section.title}
              </a>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-4xl">
          <div className="prose prose-slate max-w-none space-y-12">
            
            <section>
              <p className="lead text-lg">
                SUPRAGO EDU TECH PRIVATE LIMITED (“SUPRAGO”, “we”, “our”, or “us”) respects your privacy and is committed to protecting the personal information of users who access our website, platforms, applications, and services. This Privacy Policy explains how we collect, use, store, and protect your information when you interact with our digital properties.
              </p>
            </section>

            <section id="collect" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-4">
                <h3 className="font-bold text-slate-800 mb-2">a) Personal Information</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Educational background</li>
                  <li>Professional details</li>
                  <li>Any information shared via contact forms or inquiries</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-4">
                <h3 className="font-bold text-slate-800 mb-2">b) Technical & Usage Information</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>IP address</li>
                  <li>Browser type and device information</li>
                  <li>Pages visited and time spent</li>
                  <li>Interaction data for improving user experience</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-4">
                <h3 className="font-bold text-slate-800 mb-2">c) Learning & Platform Data</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Course enrollment details</li>
                  <li>Learning progress & assessment results</li>
                  <li>Interaction with learning content</li>
                </ul>
                <p className="text-sm mt-2 text-slate-500 italic">This data helps us improve learning outcomes and platform performance.</p>
              </div>
            </section>

            <section id="use" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>To provide and improve our services</li>
                <li>To respond to queries and requests</li>
                <li>To personalize learning experiences</li>
                <li>To communicate updates, resources, or service-related information</li>
                <li>To analyze platform usage and improve functionality</li>
                <li>To ensure platform security and integrity</li>
              </ul>
              <p className="mt-4 font-medium text-slate-900">We do not sell or rent personal data to third parties.</p>
            </section>

            <section id="ai" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Use of Artificial Intelligence</h2>
              <p>SUPRAGO uses artificial intelligence and data-driven systems to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Personalize learning paths</li>
                <li>Analyze learning progress</li>
                <li>Improve assessments and recommendations</li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-4">
                <p className="text-blue-900 text-sm">
                  <strong>Note:</strong> AI systems are used to support learning and platform optimization, not to make legally binding or automated decisions that significantly affect users without human oversight.
                </p>
              </div>
            </section>

            <section id="cookies" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Cookies & Tracking Technologies</h2>
              <p>We may use cookies and similar technologies to improve website performance, understand user behavior, and enhance user experience. You may choose to disable cookies through your browser settings, though some features may not function properly.</p>
            </section>

            <section className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Data Sharing & Disclosure</h2>
              <p>We may share information only:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>With trusted service providers who support our operations</li>
                <li>When required by law or legal process</li>
                <li>To protect the rights, safety, or property of SUPRAGO or users</li>
              </ul>
              <p className="mt-2 text-sm text-slate-500">All such sharing is limited and purpose-driven.</p>
            </section>

            <section id="security" className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Data Security</h2>
              <p>We implement reasonable technical and organizational measures to protect your data from unauthorized access, loss, misuse, disclosure, or alteration. However, no digital system is completely secure, and we cannot guarantee absolute security.</p>
            </section>

            <section className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Data Retention</h2>
              <p>We retain personal information only for as long as it is necessary to fulfill the stated purposes or required by legal obligations. Once no longer needed, data is securely deleted or anonymized.</p>
            </section>

            <section className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. User Rights</h2>
              <p>Depending on applicable laws, you may have the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Access your personal information</li>
                <li>Request correction or updates</li>
                <li>Request deletion of data</li>
                <li>Withdraw consent where applicable</li>
              </ul>
              <p className="mt-2">Requests can be made by contacting us at the email provided below.</p>
            </section>

            <section className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Third-Party Links</h2>
              <p>Our website may contain links to third-party websites. SUPRAGO is not responsible for the privacy practices or content of external sites.</p>
            </section>

            <section className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Children’s Privacy</h2>
              <p>Our services are not intentionally designed for children under the age of 13 without parental consent. If we become aware that such data has been collected unintentionally, we will take appropriate steps to remove it.</p>
            </section>

            <section className="scroll-mt-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Policy Updates</h2>
              <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>
            </section>

            <section id="contact" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">12. Contact Information</h2>
              <div className="bg-slate-100 p-8 rounded-2xl">
                <p className="font-bold text-slate-900 mb-2">SUPRAGO EDU TECH PRIVATE LIMITED</p>
                <p className="text-slate-600 mb-4">
                  Plot 50, K.No.79, <br />
                  Anjanadri Layout, Krishnarajapuram, <br />
                  Bangalore, Bangalore North, <br />
                  Karnataka, India – 560036
                </p>
                <div className="flex items-center gap-2 text-blue-600 font-bold">
                  <Mail className="w-5 h-5" />
                  <a href="mailto:support@supragoedutech.in">support@supragoedutech.in</a>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;