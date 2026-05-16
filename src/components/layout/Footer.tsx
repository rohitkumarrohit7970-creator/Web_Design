'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Mail, Phone, MapPin, Globe, Share2, MessageSquare, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-white p-2 rounded-xl">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              JG <span className="text-primary">University</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed">
            A Tech-Driven University offering industry-ready programmes designed for the next generation of global leaders.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
              <Globe className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
              <Share2 className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
              <ExternalLink className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="#programmes" className="hover:text-primary transition-colors">Programmes</Link></li>
            <li><Link href="#leadership" className="hover:text-primary transition-colors">Leadership</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Admissions</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Campus Life</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Programmes</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="#" className="hover:text-primary transition-colors">Computer Engineering</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Data Science & AI</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Business Management</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Forensic Science</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Commerce & Finance</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>Uvarsad, Ahmedabad - 382422, Gujarat, India</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>+91 91521 00000</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>info@jguni.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© 2024 JG University. All rights reserved.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
