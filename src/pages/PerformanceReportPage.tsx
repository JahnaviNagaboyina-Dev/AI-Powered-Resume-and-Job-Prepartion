import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Award,
  Star,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Download,
  BarChart3,
  TrendingUp,
  FileText,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { INITIAL_PERFORMANCE_REPORT } from '../data/mockData';

export const PerformanceReportPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const report = INITIAL_PERFORMANCE_REPORT;
  const role = location.state?.role || 'Software Engineer';

  const renderStars = (scoreOutOf5: number) => {
    return (
      <div className="flex gap-1 text-amber-400">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            className={`w-4 h-4 ${s <= scoreOutOf5 ? 'fill-current' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-['Outfit']">
              Interview Performance Report
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Comprehensive AI-evaluated breakdown for <span className="font-bold text-purple-800">{role}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/mock-interview-setup"
              className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Interview</span>
            </Link>

            <Link
              to="/interview-dashboard"
              className="bg-[#2E1065] hover:bg-[#3B0764] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Go to Dashboard</span>
            </Link>
          </div>
        </div>

        {/* ========================================================= */}
        {/* HERO SCORE CARD MATCHING FIGMA (Performance Report.png)   */}
        {/* ========================================================= */}
        <div className="bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Overall Assessment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit']">
              Good Performance!
            </h2>
            <p className="text-blue-100 text-xs sm:text-sm max-w-lg leading-relaxed">
              You articulated core achievements clearly and stayed structured. Refining deeper technical metrics and practicing behavioral edge-cases will easily push your score past 85+.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 text-center min-w-[200px] space-y-2">
            <p className="text-xs text-blue-200 font-bold uppercase tracking-wider">Total Score</p>
            <div className="text-5xl sm:text-6xl font-extrabold font-['Outfit'] tracking-tight">
              {report.overallScore}<span className="text-2xl text-blue-200">/100</span>
            </div>
            <div className="flex justify-center pt-1">
              {renderStars(4)}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3 SKILL BREAKDOWN CARDS MATCHING FIGMA                    */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Communication */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-base font-['Outfit']">Communication</h3>
              {renderStars(report.communicationScore)}
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Clear articulation, balanced pace, and professional posture during response delivery.
            </p>
          </div>

          {/* Card 2: Confidence */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-base font-['Outfit']">Confidence</h3>
              {renderStars(report.confidenceScore)}
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Maintained steady eye-contact with camera, steady vocal volume, and minimal filler words.
            </p>
          </div>

          {/* Card 3: Technical Understanding */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-base font-['Outfit']">Technical Depth</h3>
              {renderStars(report.technicalScore)}
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Good conceptual coverage. Needs more concrete metrics, tool mentions, and trade-off analysis.
            </p>
          </div>
        </div>

        {/* ========================================================= */}
        {/* AI FEEDBACK SUMMARY: Strengths & Improvements             */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Strengths */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="w-5 h-5" />
              <h3 className="font-bold text-gray-900 text-base font-['Outfit']">Key Strengths</h3>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
              {report.strengths.map((str, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Improvements */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-amber-100 space-y-4">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-bold text-gray-900 text-base font-['Outfit']">Areas for Improvement</h3>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
              {report.improvements.map((imp, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ========================================================= */}
        {/* QUESTION-BY-QUESTION BREAKDOWN MATCHING FIGMA             */}
        {/* ========================================================= */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
              Question-by-Question Analysis
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Review specific AI critique and suggestions for every individual response
            </p>
          </div>

          <div className="space-y-6">
            {report.questionAnalysis.map((qa, index) => (
              <div
                key={qa.questionId}
                className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-gray-200 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center">
                      Q{index + 1}
                    </span>
                    <span className="text-xs font-bold text-purple-800 uppercase tracking-wider">
                      {qa.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-500">Score:</span>
                    {renderStars(qa.scoreOutOf5)}
                  </div>
                </div>

                <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                  "{qa.questionText}"
                </h4>

                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-gray-500">Your Response Summary:</p>
                  <p className="text-gray-700 italic bg-white p-3 rounded-xl border border-gray-100">
                    "{qa.userResponse}"
                  </p>
                </div>

                <div className="bg-purple-50/80 p-3.5 rounded-xl border border-purple-100 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-purple-900 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>AI Feedback & Recommendations:</span>
                  </div>
                  <p className="text-purple-800 leading-relaxed">
                    {qa.feedback}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-[#2E1065] to-[#4C1D95] rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-bold text-base font-['Outfit']">Ready for another challenge?</h4>
            <p className="text-xs text-purple-200">Practice questions curated for specific target companies like Google, Microsoft, and TCS.</p>
          </div>
          <Link
            to="/companies"
            className="bg-white text-[#2E1065] hover:bg-purple-50 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105 whitespace-nowrap"
          >
            Explore Target Companies
          </Link>
        </div>
      </div>
    </div>
  );
};
