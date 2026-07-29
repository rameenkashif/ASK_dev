import React, { useState } from 'react';
import { Logo } from './Logo';
import { Mail, ArrowRight, CheckCircle2, Phone, MapPin, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer id="contact" className="bg-[#060B18] text-white pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <Logo size="md" />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Practical learning for professionals, organizations, universities, and students — from ASK Development’s training practice.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F08B34]" />
                <span>ASK Development Headquarters, Sector F-7/1, Islamabad</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#70C4E8]" />
                <span>+92 (51) 111-275-338</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F08B34]" />
                <span>training@askdevelopment.org</span>
              </div>
            </div>
          </div>

          {/* Links 1: Explore */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li><a href="#courses" className="hover:text-[#F08B34] transition-colors">Public courses</a></li>
              <li><a href="#articles" className="hover:text-[#F08B34] transition-colors">Articles</a></li>
              <li><a href="#services" className="hover:text-[#F08B34] transition-colors">Training services</a></li>
              <li><a href="#services" className="hover:text-[#F08B34] transition-colors">Corporate pathways</a></li>
            </ul>
          </div>

          {/* Links 2: Company */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li><a href="#how-it-works" className="hover:text-[#F08B34] transition-colors">About ASK</a></li>
              <li><a href="#contact" className="hover:text-[#F08B34] transition-colors">Contact</a></li>
              <li><a href="#services" className="hover:text-[#F08B34] transition-colors">Careers</a></li>
              <li><a href="#services" className="hover:text-[#F08B34] transition-colors">Press & Media</a></li>
            </ul>
          </div>

          {/* Links 3: Legal & Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Stay Updated
            </h4>
            <p className="text-xs text-slate-400">
              Subscribe for course releases and leadership insights.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter work email"
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#F08B34]"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 rounded-md bg-[#F08B34] text-white text-xs font-bold hover:bg-[#D9741E] transition-colors"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed to course updates!</span>
                </div>
              )}
            </form>

            <div className="pt-2 flex items-center space-x-4 text-xs text-slate-400">
              <a href="#" className="hover:text-[#F08B34]">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-[#F08B34]">Terms of Service</a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © 2026 ASK Development & SkillGrid. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>ISO 9001:2015 Certified Training Practice</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
