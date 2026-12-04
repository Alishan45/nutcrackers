import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Star, MessageSquareCode, Award, CheckCircle2, Quote } from 'lucide-react';
import { ScrambleText } from '../common/ScrambleText';

interface ClientTestimonial {
  name: string;
  role: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  initials: string;
  accent: string;
}

const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    name: 'Dr. Salman Tariq',
    role: 'Medical Director, Al-Shifa Care Clinic',
    location: 'Islamabad, Pakistan',
    service: 'Web Development & AI Chatbot',
    rating: 5,
    quote:
      'Nutcrackers rebuilt our patient booking portal and integrated an automated WhatsApp appointment assistant. Our online consultation bookings jumped by 68% in the first two months, and the site loads effortlessly even on 3G.',
    initials: 'ST',
    accent: 'from-purple-600/80 to-indigo-600/80 border-purple-400/30',
  },
  {
    name: 'Tariq Al-Mansoor',
    role: 'Operations Lead, GulfLine Logistics',
    location: 'Dubai, UAE',
    service: 'AI Workflow Automation',
    rating: 5,
    quote:
      'Before working with Nutcrackers, our operations team spent 4 hours daily copying shipment manifests into spreadsheets. Their custom n8n and AI extraction pipeline automated 95% of that workload with zero transcription errors.',
    initials: 'TM',
    accent: 'from-teal-500/80 to-emerald-600/80 border-teal-400/30',
  },
  {
    name: 'Hamza Qureshi',
    role: 'Founder, CraftCart Retail',
    location: 'Rawalpindi, Pakistan',
    service: 'Mobile App Development',
    rating: 5,
    quote:
      'Muzzamil and the engineering team delivered our cross-platform Flutter app ahead of schedule. The checkout flow feels native and snappy, and they handled both Google Play and Apple App Store approvals seamlessly.',
    initials: 'HQ',
    accent: 'from-amber-500/80 to-purple-600/80 border-amber-400/30',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Head of Content, PeakScale Media',
    location: 'London, UK',
    service: 'Video Editing & Motion Graphics',
    rating: 5,
    quote:
      'Their retention-focused YouTube and Reels editing completely transformed our channel metrics. Average view duration went from 34% to 59%, and the Lumetri color grading and sound design give every video a cinema-grade finish.',
    initials: 'SJ',
    accent: 'from-indigo-500/80 to-purple-600/80 border-indigo-400/30',
  },
  {
    name: 'Usman Farooq',
    role: 'Managing Partner, Frontier Distributors',
    location: 'Wah Cantt, Pakistan',
    service: 'Data Analytics & Power BI',
    rating: 5,
    quote:
      'We used to wait until the end of the month to see regional margins. Nutcrackers consolidated our ERP and sales data into a real-time executive dashboard that helped us cut dead-stock holding costs by 22%.',
    initials: 'UF',
    accent: 'from-teal-500/80 to-indigo-600/80 border-teal-400/30',
  },
  {
    name: 'Daniel Brooks',
    role: 'VP of Growth, NexaCloud SaaS',
    location: 'Austin, USA',
    service: 'Digital Marketing & CRO',
    rating: 5,
    quote:
      'Nutcrackers audited our paid acquisition funnel, redesigned our landing pages, and tightened our ad targeting. Within 6 weeks our cost per qualified demo dropped by 38% while lead quality noticeably improved.',
    initials: 'DB',
    accent: 'from-purple-500/80 to-teal-500/80 border-purple-400/30',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Ambient Radial Glows matching Nutcrackers theme */}
      <div
        className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[550px] h-[550px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, rgba(9,10,15,0) 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.10) 0%, rgba(9,10,15,0) 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-4"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-brand-teal" />
            <span className="text-xs font-mono text-gray-300 uppercase tracking-wider">
              Client Testimonials & Trust
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Trusted by Founders.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-teal-300 animate-gradient-text">
              <ScrambleText text="Measured by Impact." />
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-gray-400 text-sm sm:text-base"
          >
            From local enterprises across Taxila, Wah Cantt, Islamabad, and Rawalpindi to global teams in the UAE, UK, and USA—see what partners say about working with Nutcrackers.
          </motion.p>
        </div>

        {/* Client Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {CLIENT_TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative p-6 rounded-3xl bg-[#0D0E16]/90 border border-white/[0.08] hover:border-purple-500/35 transition-all duration-300 flex flex-col justify-between shadow-2xl overflow-hidden hover:shadow-[0_0_35px_rgba(168,85,247,0.12)]"
            >
              {/* Subtle top-right corner gradient highlight */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 via-transparent to-transparent pointer-events-none rounded-tr-3xl" />

              <div>
                {/* Top row: Stars & Service Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-3.5 h-3.5 text-brand-gold fill-brand-gold"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 truncate max-w-[175px]">
                    {item.service}
                  </span>
                </div>

                {/* Quote */}
                <div className="relative">
                  <Quote className="w-6 h-6 text-brand-teal/25 mb-2" />
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>
              </div>

              {/* Client Info */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.accent} border flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-md`}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-gray-400 truncate">
                    {item.role}
                  </div>
                  <div className="text-[10px] font-mono text-brand-teal mt-0.5">
                    {item.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 rounded-3xl bg-[#0D0E16]/80 border border-white/[0.08] hover:border-purple-500/30 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 w-max mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Full IP & Code Ownership</h3>
              <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                You own 100% of your source code, model weights, video raw files, and deployment keys. No vendor lock-in.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/[0.05] text-[11px] font-mono text-brand-teal">
              Guaranteed Contractual Clause
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 rounded-3xl bg-[#0D0E16]/80 border border-white/[0.08] hover:border-indigo-500/30 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-max mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Milestone-Based Releases</h3>
              <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                Payments are linked to measurable milestones. You approve working code or video cuts before subsequent sprint releases.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/[0.05] text-[11px] font-mono text-indigo-400">
              Zero Payment Risk
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 rounded-3xl bg-[#0D0E16]/80 border border-white/[0.08] hover:border-teal-500/30 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-brand-teal w-max mb-4">
                <MessageSquareCode className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Direct Engineer Access</h3>
              <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                No bureaucratic account managers. You collaborate directly with our senior developers, AI researchers, and video editors on WhatsApp.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/[0.05] text-[11px] font-mono text-brand-amber">
              Rapid Response Protocol
            </div>
          </motion.div>
        </div>

        {/* Feedback CTA Note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
            <div className="text-xs text-gray-400">
              <span className="text-white font-semibold">Client Feedback Program:</span> Worked with Nutcrackers on a project? Share your experience or request a detailed case study reference.
            </div>
          </div>
          <a
            href="https://wa.me/923125355078?text=Hello%20Nutcrackers%2C%20I%20would%20like%20to%20share%20a%20testimonial%20or%20project%20feedback."
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-brand-teal hover:underline font-mono shrink-0"
          >
            Submit Feedback via WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  );
};
