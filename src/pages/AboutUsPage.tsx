import React from 'react';
import { Sparkles, Award, Target, Users, ShieldCheck, Heart, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutUsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4F7FC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] rounded-3xl p-8 sm:p-12 text-white shadow-xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-purple-200 border border-white/20">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Smart India Hackathon Initiative</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            About Prep2Ready<span className="text-amber-300">.AI</span>
          </h1>

          <p className="text-purple-100 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Bridging the gap between academic graduation and high-impact corporate placement through adaptive artificial intelligence, realistic STAR simulations, and ATS optimization.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-xs border border-gray-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 font-['Outfit']">Our Core Mission</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Every year, millions of brilliant college students face interview anxiety and resume filtering hurdles. Prep2Ready.AI democratizes elite placement training with free, instantaneous feedback on speech, posture, technical accuracy, and resume formatting.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xs border border-gray-200 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 font-['Outfit']">Our Vision</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              To empower every candidate across India and worldwide with the confidence, preparation, and practical articulation skills needed to secure dream placement offers at tier-1 global companies.
            </p>
          </div>
        </div>

        {/* SIH Hackathon Highlight Card */}
        <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-gray-900 font-bold flex items-center justify-center">
              SIH
            </div>
            <div>
              <h3 className="text-xl font-bold font-['Outfit']">Built for Smart India Hackathon</h3>
              <p className="text-xs text-purple-200">Solving the National Placement & Employability Challenge</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-3xl">
            Designed and engineered as a comprehensive, end-to-end placement readiness portal. From real-time AST scoring to multi-modal video mock interviews with speech-to-text evaluation, Prep2Ready.AI fulfills the complete student journey.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="bg-white/10 p-4 rounded-2xl text-center">
              <p className="text-2xl font-bold text-amber-300 font-['Outfit']">20+</p>
              <p className="text-[11px] text-purple-200 mt-0.5">High-Fidelity Screens</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl text-center">
              <p className="text-2xl font-bold text-amber-300 font-['Outfit']">100%</p>
              <p className="text-[11px] text-purple-200 mt-0.5">Responsive Design</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl text-center">
              <p className="text-2xl font-bold text-amber-300 font-['Outfit']">12+</p>
              <p className="text-[11px] text-purple-200 mt-0.5">Tested ATS Layouts</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl text-center">
              <p className="text-2xl font-bold text-amber-300 font-['Outfit']">STAR</p>
              <p className="text-[11px] text-purple-200 mt-0.5">Evaluator Engine</p>
            </div>
          </div>
        </div>

        {/* Contact info */}
        <div className="bg-white rounded-3xl p-8 shadow-xs border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">College Placement Cell Collaborations</h3>
            <p className="text-xs text-gray-500">Interested in onboarding your university cohort? Contact our partnership team.</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:partnerships@prep2ready.ai"
              className="bg-[#2E1065] hover:bg-[#3B0764] text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs"
            >
              Contact Placement Cell Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
