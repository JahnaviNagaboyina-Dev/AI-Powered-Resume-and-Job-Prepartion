import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  FileText,
  ArrowRight,
  Zap,
  TrendingUp,
  Award,
} from 'lucide-react';

export const ResumeReferencePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4F7FC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1 rounded-full text-xs font-semibold text-purple-200">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>Campus Standards & Industry Guidelines</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight">
              Resume Reference & ATS Guide
            </h1>
            <p className="text-xs sm:text-sm text-purple-100 max-w-xl">
              Learn the exact formatting rules, action verb structures, and metric standards required to score 90+ on modern Applicant Tracking Systems.
            </p>
          </div>

          <Link
            to="/resume-builder"
            className="bg-white text-[#2E1065] hover:bg-purple-50 px-6 py-3 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105 whitespace-nowrap"
          >
            Open Live Builder
          </Link>
        </div>

        {/* ATS Core Rules Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="w-5 h-5" />
              <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">What ATS Loves (Do This)</h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-gray-700">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                <span><strong>Standard Section Headings:</strong> Use clear names like "Education", "Experience", "Skills", and "Projects".</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                <span><strong>Action Verb Formulas:</strong> Start every bullet point with a powerful past-tense verb (e.g. *Architected, Engineered, Optimized*).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                <span><strong>Quantifiable Impact:</strong> Include percentages, dollar amounts, time saved, or throughput numbers.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                <span><strong>Standard Fonts:</strong> Use clean sans-serif typefaces like Inter, Roboto, or Arial for flawless parser recognition.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-4">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertCircle className="w-5 h-5" />
              <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">What Breaks ATS (Avoid This)</h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-gray-700">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                <span><strong>Graphics & Icons as Text:</strong> Never put essential contact details or skills inside image layers or complex vector tables.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                <span><strong>Unusual File Formats:</strong> Always export as clean standard PDF or DOCX.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                <span><strong>Vague Summaries:</strong> Avoid generic fluff like "Hardworking team player looking for growth". State concrete tech capabilities.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                <span><strong>Multi-column Overload:</strong> Ensure text reads in a predictable top-to-bottom sequence.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Action Verbs Reference Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-4">
          <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
            High-Impact Power Verbs for Tech & Engineering
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-2">
              <h4 className="font-bold text-purple-950 uppercase tracking-wider">Creation</h4>
              <p className="text-purple-800 leading-relaxed">
                Architected, Built, Designed, Developed, Engineered, Implemented, Launched, Programmed
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-2">
              <h4 className="font-bold text-indigo-950 uppercase tracking-wider">Optimization</h4>
              <p className="text-indigo-800 leading-relaxed">
                Accelerated, Consolidated, Enhanced, Maximized, Streamlined, Refactored, Debugged, Reduced
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2">
              <h4 className="font-bold text-emerald-950 uppercase tracking-wider">Leadership</h4>
              <p className="text-emerald-800 leading-relaxed">
                Coordinated, Directed, Guided, Headed, Mentored, Organized, Spearheaded, Supervised
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-100 space-y-2">
              <h4 className="font-bold text-amber-950 uppercase tracking-wider">Analysis</h4>
              <p className="text-amber-800 leading-relaxed">
                Audited, Benchmarked, Evaluated, Forecasted, Identified, Investigated, Modeled, Surveyed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
