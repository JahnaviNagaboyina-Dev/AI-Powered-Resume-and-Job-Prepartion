import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Cpu,
  Target,
  ShieldCheck,
  Award,
  Video,
  BarChart3,
  Bot,
  Layers,
  Zap,
  TrendingUp,
  Star,
  Users,
  Briefcase,
  Play,
  FileText,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-[#F4F7FC]">
      {/* ------------------------------------------------------------- */}
      {/* HERO SECTION 1: Career, Unlocked                               */}
      {/* ------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#7E22CE] text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        {/* Glow and Wave Overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#C084FC_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-xs sm:text-sm font-medium text-purple-200">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>India's Next-Gen AI Placement Readiness Suite</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] font-['Outfit']">
              Career, <span className="text-[#F3E8FF] underline decoration-amber-400 decoration-wavy decoration-2">Unlocked</span>
            </h1>

            <p className="text-base sm:text-lg text-purple-100/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Craft ATS-friendly resumes in minutes and practice with high-fidelity, adaptive AI mock interviews tailored for top companies like Google, Microsoft, and TCS.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/resume-hub"
                className="w-full sm:w-auto bg-[#181124] hover:bg-black text-white px-8 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-purple-900/50 hover:scale-105 flex items-center justify-center gap-2 border border-purple-400/30"
              >
                Get Started For Free
                <ArrowRight className="w-4 h-4 text-purple-300" />
              </Link>

              <Link
                to="/resume-chat"
                className="w-full sm:w-auto bg-white/15 hover:bg-white/25 text-white backdrop-blur-md px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 border border-white/30 flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                Analyze Resume
              </Link>
            </div>

            {/* Quick stats micro-bar */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-purple-200">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Instant ATS Check</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Real-Time Video Simulator</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Free for Students</span>
              </div>
            </div>
          </div>

          {/* Right Visual 3D Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 bg-white text-gray-900 px-3.5 py-2 rounded-2xl shadow-xl border border-purple-100 flex items-center gap-2 z-20 animate-bounce">
                <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                  98%
                </div>
                <div className="text-left">
                  <p className="text-[11px] text-gray-500 font-medium">ATS Match Score</p>
                  <p className="text-xs font-bold text-gray-900">Passed High Priority</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-white text-gray-900 px-4 py-2.5 rounded-2xl shadow-xl border border-purple-100 flex items-center gap-2.5 z-20">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] text-gray-500 font-medium">STAR Framework</p>
                  <p className="text-xs font-bold text-purple-900">4.8 / 5.0 Feedback</p>
                </div>
              </div>

              {/* Main Resume Sheet Preview Card */}
              <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-purple-300/40 text-gray-800 rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="border-b border-gray-100 pb-4 mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-lg text-gray-900 font-['Outfit']">N.jahnavi</h3>
                    <p className="text-xs text-purple-600 font-semibold">Full Stack Developer & AI Enthusiast</p>
                    <p className="text-[11px] text-gray-500 font-medium mt-0.5">nagaboyinajahnavi999@gmail.com</p>
                  </div>
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Career Objective</p>
                    <p className="text-gray-600 text-xs mt-0.5 line-clamp-2">
                      Motivated Computer Science graduate with strong problem-solving and full-stack development skills, aiming to contribute innovative solutions to scalable software applications.
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Core Skills</p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {['React.js', 'Node.js', 'Python', 'Tailwind CSS', 'Docker', 'REST API'].map((skill) => (
                        <span key={skill} className="bg-purple-50 text-purple-700 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-purple-100">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-50/80 rounded-xl p-3 border border-purple-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="w-5 h-5 text-purple-700" />
                      <div>
                        <p className="font-bold text-purple-950 text-xs">ATS Optimization Ready</p>
                        <p className="text-[10px] text-purple-700">100% standard font & keyword density</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-purple-700 bg-white px-2 py-1 rounded-md shadow-xs">
                      Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SECTION 2: Analyze Your Resume with AI-Powered Insights       */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-[#240B48] via-[#3B1261] to-[#581C87] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden mb-12">
          <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-purple-500/20 to-transparent pointer-events-none"></div>
          
          <div className="max-w-2xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 bg-purple-400/20 border border-purple-300/30 text-purple-200 text-xs font-semibold px-3 py-1 rounded-full">
              <Bot className="w-3.5 h-3.5" />
              <span>Smart Resume Intelligence</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit'] tracking-tight">
              Analyze Your Resume with AI-Powered Insights
            </h2>

            <p className="text-purple-200/90 text-sm sm:text-base leading-relaxed">
              Upload your current resume or choose from our tested templates. Our neural parser identifies missing industry keywords, scores ATS compliance, and fixes grammatical weaknesses in seconds.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/resume-chat"
                className="bg-white text-[#2E1065] hover:bg-purple-50 font-bold px-6 py-3 rounded-full text-sm shadow-md transition-transform hover:scale-105 inline-flex items-center gap-2"
              >
                Upload & Test Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/templates"
                className="bg-purple-900/60 hover:bg-purple-900 text-white font-semibold px-6 py-3 rounded-full text-sm border border-purple-400/40 transition-colors inline-flex items-center gap-2"
              >
                Browse 12+ Templates
              </Link>
            </div>
          </div>
        </div>

        {/* 3 AI Resume Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 font-['Outfit'] mb-2">
              ATS Optimization
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Scans your resume against real-world Applicant Tracking Systems (ATS) to ensure proper formatting, clean hierarchy, and top-tier ranking alignment.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 font-['Outfit'] mb-2">
              Keyword Match Analysis
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Compares your skills and past project experience against target job descriptions to identify missing high-value keywords and boost relevance.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 font-['Outfit'] mb-2">
              Tailored Feedback
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Provides actionable suggestions on bullet-point phrasing, quantifiable metrics, and layout improvements to maximize recruiter callback rates.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SECTION 3: Ace Your Interviews with AI-Powered Practice        */}
      {/* ------------------------------------------------------------- */}
      <section className="bg-white py-16 sm:py-24 border-y border-gray-200/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with gradient badge */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-3.5 py-1.5 rounded-full">
              <Video className="w-4 h-4" />
              <span>Interactive Video & Voice Simulations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-['Outfit'] tracking-tight">
              Ace Your Interviews with AI-Powered Practice
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              Experience the pressure of real placement rounds in a safe, guided sandbox. Receive deep feedback on body language, vocal tone, technical accuracy, and STAR structure.
            </p>
          </div>

          {/* Video Preview & Dashboard Teaser */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
            <div className="lg:col-span-7 bg-[#0F0C20] rounded-3xl p-6 sm:p-8 text-white relative shadow-2xl overflow-hidden border border-purple-900/50">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">Live AI Mock Session</span>
                </div>
                <span className="text-xs bg-purple-900/80 text-purple-200 px-3 py-1 rounded-full border border-purple-700 font-mono">
                  00:30 / 02:00
                </span>
              </div>

              <div className="aspect-video bg-gray-900 rounded-2xl relative overflow-hidden flex items-center justify-center border border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80"
                  alt="Interviewer"
                  className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
                
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3.5 rounded-xl border border-white/20 text-left">
                  <p className="text-xs text-purple-300 font-semibold mb-0.5">Question 1 of 5 • Behavioral</p>
                  <p className="text-sm font-medium text-white">"Tell me about a challenging situation you handled at work."</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Speech-to-Text & Camera Analyzers Active</span>
                </div>
                <Link
                  to="/mock-interview-setup"
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  Start Instant Simulation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Steps Guide */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
                How It Works in 3 Simple Steps
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
                  <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Choose Target Role & Company</h4>
                    <p className="text-xs text-gray-600 mt-1">Select from 8+ roles including UI/UX, Software Engineer, Data Science, and specific companies like Google & TCS.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Complete Timed AI Simulation</h4>
                    <p className="text-xs text-gray-600 mt-1">Answer realistic behavioral and technical questions via webcam, microphone, or typed input with real-time tips.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Get Detailed STAR Feedback</h4>
                    <p className="text-xs text-gray-600 mt-1">Receive an instant score report (e.g. 73/100) with communication breakdown, question scores, and action plans.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/interview-dashboard"
                  className="text-purple-700 font-bold text-sm inline-flex items-center gap-1.5 hover:text-purple-900 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>View Historical Practice Dashboard</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Social Proof & Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gradient-to-r from-[#2E1065] to-[#4C1D95] rounded-3xl p-8 text-white text-center shadow-lg">
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-['Outfit']">25,000+</p>
              <p className="text-xs sm:text-sm text-purple-200 mt-1">Mock Interviews Completed</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-['Outfit']">98.4%</p>
              <p className="text-xs sm:text-sm text-purple-200 mt-1">ATS Parser Success Rate</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-['Outfit']">12+</p>
              <p className="text-xs sm:text-sm text-purple-200 mt-1">Ready Resume Templates</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-['Outfit']">4.9 / 5.0</p>
              <p className="text-xs sm:text-sm text-purple-200 mt-1">Student Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* BOTTOM CTA: Join the Future of Placement Prep                 */}
      {/* ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-xl space-y-6">
          <div className="w-14 h-14 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center mx-auto">
            <Sparkles className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-['Outfit']">
            Ready to Impress Your Next Interviewer?
          </h2>

          <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Build your resume with our smart tools or jump directly into a 5-question AI mock interview to test your readiness today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/resume-builder"
              className="w-full sm:w-auto bg-[#2E1065] hover:bg-[#3B0764] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-transform hover:scale-105"
            >
              Open Resume Builder
            </Link>
            <Link
              to="/mock-interview-setup"
              className="w-full sm:w-auto bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 px-8 py-3.5 rounded-full font-bold text-sm transition-colors"
            >
              Launch Mock Interview
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
