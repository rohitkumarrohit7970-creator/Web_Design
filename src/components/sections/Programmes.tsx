'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Award, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'ug', name: 'Undergraduate', icon: BookOpen },
  { id: 'pg', name: 'Postgraduate', icon: GraduationCap },
  { id: 'doc', name: 'Doctoral', icon: Award },
  { id: 'cert', name: 'Certificates', icon: Zap },
];

const programs = {
  ug: [
    { name: 'BBA / BBA (Hons)', duration: '3-4 Years', tags: ['Management', 'Business'] },
    { name: 'B.Com / B.Com (Hons)', duration: '3-4 Years', tags: ['Commerce', 'Finance'] },
    { name: 'BCA / BCA (Hons)', duration: '3-4 Years', tags: ['Computing', 'IT'] },
    { name: 'B.Tech - CSE / IT / AI', duration: '4 Years', tags: ['Engineering', 'Tech'] },
    { name: 'B.Sc. - Forensic Science', duration: '3-5 Years', tags: ['Science', 'Forensics'] },
    { name: 'LL.B.', duration: '3 Years', tags: ['Law', 'Professional'] },
  ],
  pg: [
    { name: 'MBA - International Trade', duration: '2 Years', tags: ['Management', 'Global'] },
    { name: 'MCA - AI & Full Stack', duration: '2 Years', tags: ['Tech', 'Development'] },
    { name: 'M.Sc. - Cyber Security', duration: '2 Years', tags: ['Security', 'Tech'] },
    { name: 'M.Com (Hons)', duration: '2 Years', tags: ['Commerce', 'Finance'] },
    { name: 'LL.M.', duration: '2 Years', tags: ['Law', 'Research'] },
  ],
  doc: [
    { name: 'Ph.D. in Commerce', duration: '3+ Years', tags: ['Research', 'Commerce'] },
    { name: 'Ph.D. in Management', duration: '3+ Years', tags: ['Research', 'Management'] },
    { name: 'Ph.D. in Computing', duration: '3+ Years', tags: ['Research', 'Tech'] },
    { name: 'Interdisciplinary Ph.D.', duration: '3+ Years', tags: ['Research', 'General'] },
  ],
  cert: [
    { name: 'Metaverse & Web3', duration: '6 Months', tags: ['Tech', 'Future'] },
    { name: 'Data Science & AI-ML', duration: '6 Months', tags: ['Data', 'AI'] },
    { name: 'Blockchain Technology', duration: '6 Months', tags: ['Fintech', 'Tech'] },
    { name: 'Full Stack Architect', duration: '9 Months', tags: ['Dev', 'Career'] },
  ],
};

const Programmes = () => {
  const [activeTab, setActiveTab] = useState('ug');

  return (
    <section id="programmes" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-4"
          >
            Academic Excellence
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold mb-6"
          >
            Choose Your <span className="text-primary">Path</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto"
          >
            Our programmes are meticulously crafted to bridge the gap between academia and industry, 
            ensuring you're ready for the challenges of tomorrow.
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={cn(
                "flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all duration-300",
                activeTab === cat.id
                  ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105"
                  : "bg-white text-gray-500 hover:bg-gray-50 border border-gray-100"
              )}
            >
              <cat.icon className="w-5 h-5" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[500px]"
        >
          {programs[activeTab as keyof typeof programs].map((program, index) => (
            <motion.div
              key={program.name}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group relative bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500 flex flex-col justify-between"
            >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex flex-wrap gap-2">
                      {program.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-primary/60 bg-primary/5 px-2 py-1 rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm font-bold text-gray-400">{program.duration}</span>
                  </div>
                  <h4 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                    {program.name}
                  </h4>
                </div>
                
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                    <BookOpen className="w-6 h-6 text-gray-400 group-hover:text-primary" />
                  </div>
                </div>

                {/* Decorative background circle */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 mb-6 italic font-medium">Not sure which path to choose?</p>
          <button className="inline-flex items-center gap-2 text-primary font-bold hover:underline underline-offset-8">
            Download Prospectus (PDF) <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Programmes;
