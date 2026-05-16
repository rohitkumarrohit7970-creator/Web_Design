'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Share2, Mail, ArrowRight } from 'lucide-react';

const leaders = [
  {
    name: 'M.P Chandran',
    role: 'President, JG University',
    bio: 'Postgraduate in management with 30+ years of board-level experience. Chairperson of Education Task Force, GCCI.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Dr. CA Achyut Dani',
    role: 'Director-General & Provost',
    bio: '21+ years of expertise in academics and industry. Doctorate in management and commerce, fellow member of CRET.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
  },
];

const faculty = [
  { name: 'Suganya Gunasekar', dept: 'School of Computing' },
  { name: 'Dr. Namika Patel', dept: 'School of Management' },
  { name: 'Dr. Hitesh Harwani', dept: 'School of Management' },
  { name: 'CA CPA Harshil Trivedi', dept: 'School of Commerce' },
];

const Leadership = () => {
  return (
    <section id="leadership" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Our Visionaries</h2>
            <h3 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              Guided by <br />
              <span className="text-gray-400">Industry Pioneers.</span>
            </h3>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Our leadership team brings together decades of experience from both academia and the corporate world, 
              ensuring that our educational approach remains practical, relevant, and visionary.
            </p>
            
            <div className="flex flex-col gap-6">
              {leaders.map((leader, index) => (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group flex gap-6 p-6 rounded-3xl border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                    <img src={leader.image} alt={leader.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{leader.name}</h4>
                    <p className="text-sm text-primary font-semibold mb-2">{leader.role}</p>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{leader.bio}</p>
                    <div className="flex gap-4">
                      <Globe className="w-4 h-4 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                      <Share2 className="w-4 h-4 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                      <Mail className="w-4 h-4 text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/5 rounded-[3rem] -rotate-3" />
            <div className="relative bg-accent rounded-[3rem] p-12 shadow-inner border border-white/50">
              <h4 className="text-2xl font-bold mb-8 flex items-center justify-between">
                Expert Faculty
                <span className="text-sm font-black text-primary bg-primary/10 px-3 py-1 rounded-lg uppercase tracking-widest">100+ Members</span>
              </h4>
              <div className="grid gap-4">
                {faculty.map((f, i) => (
                  <div key={f.name} className="bg-white p-5 rounded-2xl flex items-center justify-between group hover:shadow-md transition-all">
                    <div>
                      <p className="font-bold text-gray-900">{f.name}</p>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{f.dept}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-4 text-center text-primary font-bold hover:bg-white rounded-2xl transition-all border-2 border-dashed border-primary/20 hover:border-primary/50">
                View All Faculty Members
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
