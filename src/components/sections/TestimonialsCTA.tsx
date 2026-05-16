'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ArrowRight, MessageSquare } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'B.Tech Student',
    content: 'The tech-driven approach at JG University has completely changed my perspective on engineering. The hands-on projects are incredible.',
    avatar: 'https://i.pravatar.cc/100?img=11',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'MBA Graduate',
    content: 'The faculty members are not just teachers but mentors who bring real-world industry experience to the classroom.',
    avatar: 'https://i.pravatar.cc/100?img=5',
    rating: 5,
  },
  {
    name: 'Amit Verma',
    role: 'BCA Student',
    content: 'The infrastructure and the learning environment here are world-class. I feel fully prepared for my future career.',
    avatar: 'https://i.pravatar.cc/100?img=12',
    rating: 4,
  },
];

const TestimonialsCTA = () => {
  return (
    <section id="testimonials" className="py-24 bg-accent/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-4"
          >
            Success Stories
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold mb-6"
          >
            What Our <span className="text-primary">Students</span> Say
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 relative group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/5 group-hover:text-primary/10 transition-colors" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed italic">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-primary font-medium uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-primary rounded-[3rem] p-12 lg:p-20 overflow-hidden text-center text-white"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-bold mb-8">
              <MessageSquare className="w-4 h-4" />
              Get in Touch Today
            </div>
            <h3 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Ready to Start Your <br />
              <span className="text-secondary">Future Journey?</span>
            </h3>
            <p className="text-xl text-primary-foreground/80 mb-10 leading-relaxed">
              Join thousands of students who are already shaping their careers at JG University. 
              Applications are now open for the 2024-25 session.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-primary px-10 py-5 rounded-2xl font-bold flex items-center gap-2 hover:bg-secondary hover:text-white transition-all shadow-xl active:scale-95">
                Apply Online Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-transparent border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-bold hover:bg-white/10 transition-all active:scale-95">
                Contact Admissions
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsCTA;
