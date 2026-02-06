import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ShieldAlert, Mail } from 'lucide-react';

const Terms = () => {
  const currentDate = new Date().toLocaleDateString();

  return (
    <div className="bg-white font-sans text-slate-700 min-h-screen">
      
      {/* Header */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold uppercase tracking-widest mb-6">
              <FileText className="w-4 h-4" /> Legal
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
            <p className="text-slate-400">SUPRAGO EDU TECH PRIVATE LIMITED</p>
            <p className="text-sm text-slate-500 mt-2">Effective Date: {currentDate}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-slate max-w-none space-y-12">
          
          <section>
            <p className="lead text-lg">
              These Terms & Conditions (“Terms”) govern your access to and use of the website, platforms, and services provided by SUPRAGO EDU TECH PRIVATE LIMITED. By accessing or using our services, you agree to comply with these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">1. About SUPRAGO</h2>
            <p>SUPRAGO EDU TECH PRIVATE LIMITED is an early-stage Education Technology startup focused on technology-driven learning solutions, software services, and AI-supported educational platforms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">2. Acceptance of Terms</h2>
            <p>By using our website or services, you:</p>
            <ul className="list-disc pl-5">
              <li>Confirm that you have read and understood these Terms</li>
              <li>Agree to comply with all applicable laws and regulations</li>
              <li>Accept responsibility for your use of our services</li>
            </ul>
            <p className="text-red-500 font-medium mt-2">If you do not agree, please do not use our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">3. Use of Services</h2>
            <p>You agree to use our services only for lawful purposes and not to:</p>
            <ul className="list-disc pl-5">
              <li>Misuse or disrupt the platform</li>
              <li>Attempt unauthorized access</li>
              <li>Upload harmful or misleading content</li>
              <li>Violate intellectual property rights</li>
            </ul>
            <p>SUPRAGO reserves the right to restrict or terminate access if misuse is detected.</p>
          </section>

          <section className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" /> 
              4. Educational Content & Disclaimer
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>All educational content is provided for learning and skill development purposes.</li>
              <li><strong>SUPRAGO does not guarantee specific job placements, income levels, or outcomes.</strong></li>
              <li>Learning outcomes depend on individual effort, engagement, and external factors.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">5. Intellectual Property</h2>
            <p>All content on the website and platforms (including Text, Logos, Graphics, Software, Learning materials) are the intellectual property of SUPRAGO or its licensors and may not be copied, distributed, or reused without written permission.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">6. Payments & Refunds</h2>
            <ul className="list-disc pl-5">
              <li>Fees for programs or services, if applicable, will be clearly communicated.</li>
              <li>Payment terms, refund policies, and access rights may vary by program.</li>
              <li>Any refunds are subject to the specific terms shared at the time of enrollment.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">7. Platform Availability</h2>
            <p>We strive to maintain uninterrupted service, but platform access may occasionally be limited due to maintenance or updates. SUPRAGO is not liable for temporary unavailability.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">8. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law:</p>
            <ul className="list-disc pl-5">
              <li>SUPRAGO shall not be liable for indirect or consequential damages.</li>
              <li>We are not responsible for decisions made based on educational content.</li>
              <li>Users assume responsibility for how they apply learned skills.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">9. Third-Party Services</h2>
            <p>SUPRAGO may integrate or link third-party tools or services. We are not responsible for their content, availability, or policies.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">10. Termination</h2>
            <p>SUPRAGO reserves the right to suspend or terminate access to services for violation of these Terms, misuse, or to protect platform integrity.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">11. Modifications to Terms</h2>
            <p>We may update these Terms at any time. Continued use of services after updates constitutes acceptance of revised Terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">12. Governing Law & Jurisdiction</h2>
            <p>These Terms shall be governed by and interpreted in accordance with the laws of <strong>India</strong>. Any disputes shall be subject to the jurisdiction of courts located in <strong>Bangalore, Karnataka</strong>.</p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">13. Contact Us</h2>
            <div className="bg-slate-100 p-6 rounded-xl">
              <p className="font-bold text-slate-800">SUPRAGO EDU TECH PRIVATE LIMITED</p>
              <div className="flex items-center gap-2 text-blue-600 font-bold mt-2">
                <Mail className="w-5 h-5" />
                <a href="mailto:support@supragoedutech.in">support@supragoedutech.in</a>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Terms;