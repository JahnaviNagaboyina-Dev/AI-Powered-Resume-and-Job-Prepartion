import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PlusCircle,
  UploadCloud,
  LayoutTemplate,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Bookmark,
  Bot,
  Zap,
  Wand2,
  FileText,
  Video,
  BarChart3,
  Building2,
  Search,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

export const ResumeHubPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'optimizer' | 'grammar' | 'match'>('all');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F7FC]">
      {/* ------------------------------------------------------------- */}
      {/* TOP PURPLE GRADIENT BANNER WITH 3 ACTION TILES (Create New.png) */}
      {/* ------------------------------------------------------------- */}
      <section className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#C084FC] p-6 sm:p-10 lg:p-12 shadow-inner">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Tile 1: Create New Resume */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/60 flex flex-col justify-between hover:shadow-2xl transition-all duration-200 group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
                  Create New Resume
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Start fresh with guided form sections, instant live preview, and intelligent suggestion prompts.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/resume-builder"
                  className="w-full bg-[#581C87] hover:bg-[#4C1D95] text-white py-3 px-5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <span>Start New</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Tile 2: Resume Review */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/60 flex flex-col justify-between hover:shadow-2xl transition-all duration-200 group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
                  Resume Review
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Upload an existing PDF or Word resume to get instant ATS scoring, keyword audits, and formatting advice.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/resume-chat"
                  className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white py-3 px-5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Upload Resume</span>
                </Link>
              </div>
            </div>

            {/* Tile 3: Templates */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/60 flex flex-col justify-between hover:shadow-2xl transition-all duration-200 group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LayoutTemplate className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
                    Templates
                  </h3>
                  <span className="text-[11px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                    12 Modern Styles
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Choose from professionally verified, ATS-tested templates curated by senior tech hiring managers.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/templates"
                  className="w-full bg-[#D97706] hover:bg-[#B45309] text-white py-3 px-5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <span>Browse Templates</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* MAIN TWO-COLUMN SECTION: Links Sidebar + AI Tools Grid         */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar: My Favourite Links */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
                <Bookmark className="w-5 h-5 text-purple-700" />
                <h3 className="font-bold text-gray-900 text-base font-['Outfit']">
                  My Favourite Links
                </h3>
              </div>

              <div className="mt-4 space-y-1.5">
                {[
                  { name: 'Resume builder', path: '/resume-builder', icon: FileText, color: 'text-purple-600 bg-purple-50' },
                  { name: 'Resume Review (AI Chat)', path: '/resume-chat', icon: Bot, color: 'text-indigo-600 bg-indigo-50' },
                  { name: 'Templates Gallery', path: '/templates', icon: LayoutTemplate, color: 'text-amber-600 bg-amber-50' },
                  { name: 'Ai Tools & Optimizer', path: '/resume-hub', icon: Sparkles, color: 'text-fuchsia-600 bg-fuchsia-50' },
                  { name: 'Interview-Prep. Tool', path: '/interview-prep', icon: Video, color: 'text-blue-600 bg-blue-50' },
                  { name: 'My Performance Dashboard', path: '/interview-dashboard', icon: BarChart3, color: 'text-emerald-600 bg-emerald-50' },
                  { name: 'Companies Directory', path: '/companies', icon: Building2, color: 'text-rose-600 bg-rose-50' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="flex items-center justify-between p-3 rounded-2xl text-sm font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-900 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${item.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span>{item.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-purple-700 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  );
                })}
              </div>

              {/* Placement Tips Card */}
              <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 text-xs text-purple-900 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-purple-950">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Pro Tip for ATS Scoring</span>
                </div>
                <p className="text-purple-800 leading-relaxed">
                  Keep standard headings like "Experience" and "Education" rather than creative titles to maximize automated ATS parsing accuracy.
                </p>
              </div>
            </div>
          </div>

          {/* Right Main Column: AI Tools Grid */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 font-['Outfit']">
                  Ai Tools
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  Leverage neural tools to boost resume quality and pass technical screenings.
                </p>
              </div>
            </div>

            {/* 3 Prominent AI Tool Cards Matching Figma (Create New.png) */}
            <div className="space-y-5">
              {/* Tool 1: Ai Resume Optimizer */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Wand2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">
                          Ai Resume optimizer
                        </h3>
                        <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md">
                          Most Popular
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl">
                        Optimize your resume to match job descriptions and pass ATS filters effortlessly. Generates tailored bullet points with action verbs and metrics.
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/resume-chat"
                    className="w-full sm:w-auto bg-[#581C87] hover:bg-[#4C1D95] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl shadow-xs transition-colors shrink-0 text-center"
                  >
                    Use Optimizer
                  </Link>
                </div>
              </div>

              {/* Tool 2: Ai Grammar Enhancer */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">
                        Ai Grammer Enhancer
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl">
                        Ensure flawless grammar, tone, and professional phrasing in your resume. Eliminates passive voice and redundant phrases.
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/resume-chat"
                    className="w-full sm:w-auto bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl shadow-xs transition-colors shrink-0 text-center"
                  >
                    Fix Grammar
                  </Link>
                </div>
              </div>

              {/* Tool 3: Ai Job Match Analyzer */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">
                        Ai Job Match Analyzer
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl">
                        Analyze how well your resume matches a specific job role and get actionable tips. Identify keyword gaps and missing credentials.
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/resume-chat"
                    className="w-full sm:w-auto bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl shadow-xs transition-colors shrink-0 text-center"
                  >
                    Analyze Match
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick stats banner */}
            <div className="bg-purple-900 text-white rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-bold text-base font-['Outfit']">Ready to prepare for interview rounds?</h4>
                <p className="text-xs text-purple-200">Test your responses with our interactive webcam & audio simulation.</p>
              </div>
              <Link
                to="/mock-interview-setup"
                className="bg-white text-[#2E1065] hover:bg-purple-50 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105 whitespace-nowrap"
              >
                Launch Mock Interview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
