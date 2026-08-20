import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  TrendingUp,
  Award,
  Video,
  BarChart3,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Plus,
  Zap,
  Target,
  Clock,
} from 'lucide-react';
import { RECENT_INTERVIEW_SCORES } from '../data/mockData';

export const InterviewDashboardPage: React.FC = () => {
  const getBadgeColor = (score: number) => {
    if (score >= 90) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (score >= 75) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (score >= 60) return 'bg-blue-100 text-blue-800 border-blue-200';
    return 'bg-amber-100 text-amber-800 border-amber-200';
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header with CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl shadow-xs border border-gray-200">
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interview Readiness Tracker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-['Outfit']">
              My Interview Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Track your practice history, performance trends, and AI-recommended improvement areas.
            </p>
          </div>

          <Link
            to="/mock-interview-setup"
            className="bg-[#2E1065] hover:bg-[#3B0764] text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-md hover:shadow-lg transition-transform hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>New Mock Interview</span>
          </Link>
        </div>

        {/* 4 Top Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-6 shadow-xs border border-gray-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Mocks</span>
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Video className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-gray-900 font-['Outfit']">18</p>
            <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+4 this month</span>
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xs border border-gray-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Average Score</span>
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-gray-900 font-['Outfit']">79%</p>
            <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12% vs last month</span>
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xs border border-gray-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Highest Score</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-gray-900 font-['Outfit']">95%</p>
            <p className="text-[11px] text-gray-500">UI/UX Designer (Mixed)</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xs border border-gray-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Readiness Tier</span>
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xl font-extrabold text-purple-900 font-['Outfit'] mt-1">Tier 1 Placement</p>
            <p className="text-[11px] text-purple-700 font-semibold">Ready for Top MNCs</p>
          </div>
        </div>

        {/* Two Columns: Recent Scores + Weak Areas & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Recent Interview Scores matching Figma (interview dashboard.png) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
                  Recent Interview Scores
                </h3>
                <span className="text-xs text-gray-500 font-medium">Last 5 Sessions</span>
              </div>

              <div className="space-y-3.5">
                {RECENT_INTERVIEW_SCORES.map((record) => (
                  <div
                    key={record.id}
                    className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-purple-300 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                        <Video className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                          {record.role}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                          <span>{record.type}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            {record.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <span
                        className={`text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-xl border ${getBadgeColor(
                          record.score
                        )}`}
                      >
                        {record.score}/100
                      </span>

                      <Link
                        to="/performance-report"
                        className="text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Practice History Monthly Overview */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-200 space-y-4">
              <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">
                Monthly Practice Progress
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-semibold text-gray-700 mb-1">
                    <span>December (6 Interviews Completed)</span>
                    <span className="font-bold text-purple-700">82% Avg Score</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-gray-700 mb-1">
                    <span>November (5 Interviews Completed)</span>
                    <span className="font-bold text-indigo-700">76% Avg Score</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full" style={{ width: '76%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-gray-700 mb-1">
                    <span>October (7 Interviews Completed)</span>
                    <span className="font-bold text-blue-700">71% Avg Score</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: '71%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Weak Areas & Personal Recommendations */}
          <div className="lg:col-span-4 space-y-6">
            {/* Weak Areas to Improve matching Figma */}
            <div className="bg-white rounded-3xl p-6 shadow-xs border border-gray-200 space-y-4">
              <div className="flex items-center gap-2 text-amber-700">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-bold text-gray-900 text-base font-['Outfit']">
                  Weak Areas to Improve
                </h3>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                  <div className="flex justify-between font-bold text-amber-900">
                    <span>STAR Method Structuring</span>
                    <span>65% Proficiency</span>
                  </div>
                  <div className="w-full bg-amber-200/60 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    Need stronger quantifiable outcomes in behavioral questions.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-1.5">
                  <div className="flex justify-between font-bold text-purple-900">
                    <span>Technical Architecture Nuance</span>
                    <span>70% Proficiency</span>
                  </div>
                  <div className="w-full bg-purple-200/60 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  <p className="text-[11px] text-purple-800">
                    Cite specific databases and profiling tools when debugging.
                  </p>
                </div>
              </div>
            </div>

            {/* AI Personal Recommendations Banner */}
            <div className="bg-gradient-to-br from-[#2E1065] to-[#4C1D95] rounded-3xl p-6 text-white space-y-4 shadow-md">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-white text-base font-['Outfit']">
                  Recommended Next Step
                </h3>
              </div>

              <p className="text-xs text-purple-200 leading-relaxed">
                Take a targeted 5-minute Behavioral Mock interview focused specifically on STAR framework responses.
              </p>

              <Link
                to="/mock-interview-setup"
                className="w-full bg-white text-[#2E1065] hover:bg-purple-50 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-transform hover:scale-105 shadow-md"
              >
                <span>Launch Recommended Mock</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
