import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Video,
  Mic,
  BarChart3,
  Bot,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Zap,
  Users,
  Code,
  Briefcase,
  Layers,
} from 'lucide-react';

export const InterviewPrepLandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4F7FC]">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-purple-200 border border-white/20">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Smart Placement Mock Simulator</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight leading-tight">
              Ace Your Interviews with <span className="text-amber-300">AI-Powered Practice</span>
            </h1>

            <p className="text-base sm:text-lg text-purple-100 max-w-xl leading-relaxed">
              Step into realistic video & audio interviews with adaptive AI questioners. Receive instant STAR grading, speech pace metrics, and tailored feedback.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/mock-interview-setup"
                className="w-full sm:w-auto bg-white text-[#2E1065] hover:bg-purple-50 font-bold px-8 py-3.5 rounded-full text-sm sm:text-base shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <span>Start Mock Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/interview-dashboard"
                className="w-full sm:w-auto bg-white/15 hover:bg-white/25 text-white font-semibold px-7 py-3.5 rounded-full text-sm sm:text-base border border-white/30 transition-colors flex items-center justify-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                <span>My Dashboard</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl max-w-md w-full text-white space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-200">Simulation Modes</span>
                <span className="text-[10px] bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded-md">Live AI</span>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <Video className="w-5 h-5 text-purple-300" />
                  <div>
                    <p className="font-bold text-white">Video & Expression Analysis</p>
                    <p className="text-purple-200 text-[11px]">Real-time camera eye-contact and posture scoring</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <Mic className="w-5 h-5 text-amber-300" />
                  <div>
                    <p className="font-bold text-white">Voice & Tone Detection</p>
                    <p className="text-purple-200 text-[11px]">Speech pace, filler word counters, and volume feedback</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <Bot className="w-5 h-5 text-indigo-300" />
                  <div>
                    <p className="font-bold text-white">STAR Methodology Grading</p>
                    <p className="text-purple-200 text-[11px]">Comprehensive breakdown of Situation, Task, Action & Result</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Roles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-['Outfit']">
            Select Your Target Practice Domain
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Practice role-tailored question sets formulated with technical hiring managers
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { role: 'Software Engineer', count: '120+ Questions', icon: Code, color: 'text-purple-600 bg-purple-50' },
            { role: 'Product Manager', count: '85+ Questions', icon: Briefcase, color: 'text-indigo-600 bg-indigo-50' },
            { role: 'UI/UX Designer', count: '90+ Questions', icon: Layers, color: 'text-amber-600 bg-amber-50' },
            { role: 'Data Scientist & ML', count: '110+ Questions', icon: Bot, color: 'text-emerald-600 bg-emerald-50' },
            { role: 'Business Analyst', count: '75+ Questions', icon: BarChart3, color: 'text-rose-600 bg-rose-50' },
            { role: 'Behavioral & HR Round', count: '150+ Questions', icon: Users, color: 'text-blue-600 bg-blue-50' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.role}
                className="bg-white rounded-3xl p-6 shadow-xs border border-gray-200 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">{item.role}</h3>
                  <p className="text-xs text-gray-500">{item.count} covering fundamentals, live problem-solving, and edge cases.</p>
                </div>

                <div className="pt-6">
                  <Link
                    to="/mock-interview-setup"
                    state={{ role: item.role }}
                    className="w-full bg-[#2E1065] hover:bg-[#3B0764] text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Practice {item.role}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
