import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Code,
  Palette,
  Briefcase,
  Database,
  BarChart,
  Bot,
  Video,
  Mic,
  FileText,
  CheckCircle2,
  ArrowRight,
  Shield,
  Clock,
  Layers,
  HelpCircle,
} from 'lucide-react';

export const MockInterviewSetupPage: React.FC = () => {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<string>('Software Engineer');
  const [selectedLevel, setSelectedLevel] = useState<string>('Entry Level');
  const [selectedType, setSelectedType] = useState<string>('Behavioral');
  const [selectedMode, setSelectedMode] = useState<string>('Video Interview');

  const roles = [
    { name: 'Software Engineer', icon: Code, desc: 'Algorithms, system design, and coding best practices' },
    { name: 'Product Manager', icon: Briefcase, desc: 'Product vision, prioritization, and metric analysis' },
    { name: 'Data Scientist', icon: Database, desc: 'ML models, statistical analysis, and Python pipelines' },
    { name: 'Marketing Manager', icon: BarChart, desc: 'Growth strategies, campaign ROI, and customer analytics' },
    { name: 'UX Designer', icon: Palette, desc: 'User flows, wireframing, usability heuristics, and Figma' },
    { name: 'Business Analyst', icon: Layers, desc: 'Stakeholder requirements, SQL, and business process modeling' },
    { name: 'Graphic Designer', icon: Palette, desc: 'Visual branding, typography, color theory, and layout' },
    { name: 'Product Designer', icon: Palette, desc: 'End-to-end design systems, prototyping, and user testing' },
  ];

  const levels = [
    { id: 'Entry Level', label: 'Entry Level (0-2 Yrs)', desc: 'College grads & junior candidates' },
    { id: 'Middle Level', label: 'Middle Level (2-5 Yrs)', desc: 'Practicing engineers & specialists' },
    { id: 'Senior Level', label: 'Senior Level (5+ Yrs)', desc: 'Deep technical leadership & architecture' },
    { id: 'Lead/Manager', label: 'Lead / Manager', desc: 'Team leadership & cross-functional execution' },
  ];

  const types = [
    { id: 'Behavioral', label: 'Behavioral', desc: 'STAR methodology, cultural fit & teamwork' },
    { id: 'Technical', label: 'Technical', desc: 'Domain concepts, coding & architectural depth' },
    { id: 'Situational', label: 'Situational', desc: 'Hypothetical workplace scenarios & problem solving' },
    { id: 'Mixed', label: 'Mixed', desc: 'Full round simulation covering behavioral & technical' },
  ];

  const modes = [
    { id: 'Video Interview', label: 'Video Interview', icon: Video, desc: 'Live camera feed with AI posture & expression hints' },
    { id: 'Voice-Based', label: 'Voice-Based', icon: Mic, desc: 'Audio recording with speech-to-text tone analyzer' },
    { id: 'Text-based', label: 'Text-based', icon: FileText, desc: 'Written responses with instant keyword checks' },
  ];

  const handleStartInterview = () => {
    navigate('/active-interview', {
      state: {
        role: selectedRole,
        level: selectedLevel,
        type: selectedType,
        mode: selectedMode,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1 rounded-full text-xs font-semibold text-purple-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Realistic AI Simulation Engine</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight">
              AI Mock Interview Setup
            </h1>
            <p className="text-xs sm:text-sm text-purple-100 max-w-xl">
              Configure your interview parameters. Our intelligent interviewer will generate dynamic questions with real-time hints and comprehensive STAR scoring.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/20 text-xs">
            <Clock className="w-5 h-5 text-amber-300" />
            <div>
              <p className="font-bold text-white">5 Standard Questions</p>
              <p className="text-purple-200">Approx. 8-10 Minutes</p>
            </div>
          </div>
        </div>

        {/* 4-Step Configuration Container Matching Figma (Mock Interview.png) */}
        <div className="space-y-8">
          {/* Step 1: Job Role */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 font-['Outfit']">
                  Select Your Target Job Role
                </h2>
                <p className="text-xs text-gray-500">Pick the position you are interviewing for</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.name;
                return (
                  <button
                    key={role.name}
                    type="button"
                    onClick={() => setSelectedRole(role.name)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-purple-600 bg-purple-50/70 shadow-xs'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className={`p-2 rounded-xl ${isSelected ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-purple-600" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{role.name}</h4>
                      <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">{role.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Experience Level */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 font-['Outfit']">
                  Select Experience Level
                </h2>
                <p className="text-xs text-gray-500">Calibrates question depth and expected architectural maturity</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
              {levels.map((lvl) => {
                const isSelected = selectedLevel === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setSelectedLevel(lvl.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 shadow-xs'
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-gray-900">{lvl.id}</h4>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                    </div>
                    <p className="text-xs text-gray-500">{lvl.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Interview Type */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 font-['Outfit']">
                  Select Interview Focus Type
                </h2>
                <p className="text-xs text-gray-500">Choose between behavioral, technical, or blended mock rounds</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
              {types.map((tp) => {
                const isSelected = selectedType === tp.id;
                return (
                  <button
                    key={tp.id}
                    type="button"
                    onClick={() => setSelectedType(tp.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50/70 shadow-xs'
                        : 'border-gray-200 hover:border-amber-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-gray-900">{tp.label}</h4>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-600" />}
                    </div>
                    <p className="text-xs text-gray-500">{tp.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Interview Mode */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                4
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 font-['Outfit']">
                  Select Interview Mode
                </h2>
                <p className="text-xs text-gray-500">Video with webcam feedback, voice-only, or written response</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {modes.map((md) => {
                const Icon = md.icon;
                const isSelected = selectedMode === md.id;
                return (
                  <button
                    key={md.id}
                    type="button"
                    onClick={() => setSelectedMode(md.id)}
                    className={`p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4 ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                        : 'border-gray-200 hover:border-emerald-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`p-3 rounded-xl shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-gray-900">{md.label}</h4>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{md.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Final CTA Bar */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-purple-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">
                Ready for {selectedRole} ({selectedType}) Mock?
              </h3>
              <p className="text-xs text-gray-500">
                Mode: <span className="font-semibold text-purple-700">{selectedMode}</span> • Level: <span className="font-semibold text-purple-700">{selectedLevel}</span>
              </p>
            </div>

            <button
              onClick={handleStartInterview}
              className="w-full sm:w-auto bg-[#2E1065] hover:bg-[#3B0764] text-white py-4 px-10 rounded-2xl font-bold text-base shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <span>Start Mock Interview</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
