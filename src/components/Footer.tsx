import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Linkedin, Twitter, Github, Mail, Globe, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0F0C20] text-gray-300 border-t border-purple-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7E22CE] to-[#4C1D95] flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white font-['Outfit']">
                Prep2Ready<span className="text-[#B784CE]">.AI</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Empowering students and job seekers with cutting-edge AI resume generation, ATS scoring, and realistic mock interview simulations with personalized feedback.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase font-['Outfit']">
              Resume Studio
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/resume-hub" className="hover:text-purple-300 transition-colors">
                  Create New Resume
                </Link>
              </li>
              <li>
                <Link to="/templates" className="hover:text-purple-300 transition-colors">
                  Resume Templates
                </Link>
              </li>
              <li>
                <Link to="/resume-builder" className="hover:text-purple-300 transition-colors">
                  Live Builder
                </Link>
              </li>
              <li>
                <Link to="/resume-chat" className="hover:text-purple-300 transition-colors">
                  AI Resume Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Interview Prep */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase font-['Outfit']">
              Interview Tools
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/interview-prep" className="hover:text-purple-300 transition-colors">
                  Interview Practice
                </Link>
              </li>
              <li>
                <Link to="/mock-interview-setup" className="hover:text-purple-300 transition-colors">
                  AI Mock Interview
                </Link>
              </li>
              <li>
                <Link to="/interview-dashboard" className="hover:text-purple-300 transition-colors">
                  Interview Dashboard
                </Link>
              </li>
              <li>
                <Link to="/companies" className="hover:text-purple-300 transition-colors">
                  Company Directory
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase font-['Outfit']">
              Contact & Support
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Visakhapatnam & Hyderabad, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <span>support@prep2ready.ai</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© Copyright Prep2Ready | XYZ Technologies Pvt Ltd.</p>
          <div className="flex items-center space-x-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-white transition-colors">Terms & Conditions</a>
            <span>•</span>
            <a href="#security" className="hover:text-white transition-colors">Security & Ethics</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
