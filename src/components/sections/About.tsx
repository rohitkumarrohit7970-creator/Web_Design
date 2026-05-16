'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Target, Brain, Users } from 'lucide-react';

const strengths = [
  {
    title: 'Interdisciplinary Approach',
    description: 'Students from a wide range of backgrounds connect, ideate and solve problems with different conceptual structures.',
    icon: Lightbulb,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Immersive Learning',
    description: 'Exposure to real-life projects to develop hands-on expertise and industry-ready skills.',
    icon: Target,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Whole Brain Pedagogy',
    description: 'Empowering learners to acquire future-proof technical skills and moulds them into creative thinkers.',
    icon: Brain,
    color: 'bg-pink-100 text-pink-600',
  },
  {
    title: 'Expert Faculty',
    description: 'Inspiration by dynamic, brilliant scholars with vast academic knowledge and real-world experience.',
    icon: Users,
    color: 'bg-orange-100 text-orange-600',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-accent/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">About JG University</h2>
            <h3 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              A New Age Tech-Driven <br />
              <span className="text-gray-400">University for the Future.</span>
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              JG University is a UGC approved University sponsored by the ASIA Charitable Trust, 
              which has been in the field of education since 1965, successfully managing 17 colleges and 3 schools.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We offer programmes that evolve as per future industry demand, enabling our students 
              to get into employment or self-employment seamlessly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-8">
              <div className="bg-white p-2 rounded-3xl shadow-xl overflow-hidden aspect-square">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400" alt="Students" className="w-full h-full object-cover rounded-2xl" />
              </div>
              <div className="bg-primary p-8 rounded-3xl text-white">
                <p className="text-4xl font-bold mb-2">59+</p>
                <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Years of Legacy</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-secondary p-8 rounded-3xl text-white">
                <p className="text-4xl font-bold mb-2">17+</p>
                <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Colleges</p>
              </div>
              <div className="bg-white p-2 rounded-3xl shadow-xl overflow-hidden aspect-square">
                <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=400" alt="Campus" className="w-full h-full object-cover rounded-2xl" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {strengths.map((strength, index) => (
            <motion.div
              key={strength.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
            >
              <div className={`${strength.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <strength.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-3">{strength.title}</h4>
              <p className="text-gray-500 leading-relaxed text-sm">
                {strength.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
