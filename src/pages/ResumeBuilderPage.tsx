import React, { useState } from 'react';
import {
  Sparkles,
  Save,
  Download,
  LayoutTemplate,
  Plus,
  Trash2,
  CheckCircle2,
  Eye,
  User,
  GraduationCap,
  Briefcase,
  Wrench,
  Wand2,
  FileCheck,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { ResumeData } from '../types';
import { INITIAL_RESUME_DATA, RESUME_TEMPLATES } from '../data/mockData';

export const ResumeBuilderPage: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [activeSection, setActiveSection] = useState<string>('personal');
  const [newSkill, setNewSkill] = useState<string>('');
  const [templateModalOpen, setTemplateModalOpen] = useState<boolean>(false);
  const [savedNotification, setSavedNotification] = useState<boolean>(false);
  const [aiGenerating, setAiGenerating] = useState<boolean>(false);

  // Handle personal info change
  const handlePersonalChange = (field: keyof typeof resumeData.personalInfo, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  // Education handlers
  const handleAddEducation = () => {
    setResumeData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { degree: 'Master of Science / Tech', institution: 'Institute of Technology', graduationYear: '2028', gpa: '9.0 / 10' },
      ],
    }));
  };

  const handleRemoveEducation = (index: number) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const handleEducationChange = (index: number, field: string, value: string) => {
    setResumeData((prev) => {
      const updated = [...prev.education];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, education: updated };
    });
  };

  // Experience handlers
  const handleAddExperience = () => {
    setResumeData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: 'Acme Systems Ltd.', role: 'Frontend Engineer', duration: '2023 - 2024', description: 'Built dynamic user interfaces and connected REST API endpoints.' },
      ],
    }));
  };

  const handleRemoveExperience = (index: number) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  const handleExperienceChange = (index: number, field: string, value: string) => {
    setResumeData((prev) => {
      const updated = [...prev.experience];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, experience: updated };
    });
  };

  // Skills
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && !resumeData.skills.includes(newSkill.trim())) {
      setResumeData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  // AI objective booster
  const handleAiOptimizeObjective = () => {
    setAiGenerating(true);
    setTimeout(() => {
      setResumeData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          careerObjective: 'Results-driven software engineer with demonstrated expertise in modern React architectures, TypeScript, and high-throughput systems. Dedicated to delivering high-impact, ATS-optimized technical solutions with exceptional performance and code hygiene.',
        },
      }));
      setAiGenerating(false);
    }, 800);
  };

  // Save Draft
  const handleSaveDraft = () => {
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 3000);
  };

  // Print/Download
  const handleDownloadPdf = () => {
    window.print();
  };

  const selectedTemplate = RESUME_TEMPLATES.find((t) => t.id === resumeData.selectedTemplateId) || RESUME_TEMPLATES[0];

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      {/* Toast Notification */}
      {savedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2E1065] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-purple-400 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-semibold">Resume draft saved successfully!</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl shadow-xs border border-gray-100">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-['Outfit']">
              Live Resume Builder
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Fill in your details on the left — your ATS-compliant resume updates in real-time on the right.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setTemplateModalOpen(true)}
              className="bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border border-purple-200 transition-colors flex items-center gap-2"
            >
              <LayoutTemplate className="w-4 h-4" />
              <span>Switch Template</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              className="bg-[#2E1065] hover:bg-[#3B0764] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Two-Column Editor Layout Matching Figma (Resume Bulider.png) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ========================================================= */}
          {/* LEFT COLUMN: Form Inputs & Draft Saving                   */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 space-y-5">
            {/* Section 1: Personal Information */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                    1
                  </div>
                  <h2 className="font-bold text-gray-900 text-base font-['Outfit']">
                    Personal Information
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">Full Name</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.fullName}
                    onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                    placeholder="e.g. N.jahnavi"
                    className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    value={resumeData.personalInfo.email}
                    onChange={(e) => handlePersonalChange('email', e.target.value)}
                    placeholder="e.g. nagaboyinajahnavi999@gmail.com"
                    className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    value={resumeData.personalInfo.phone}
                    onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">Location</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo.location}
                    onChange={(e) => handlePersonalChange('location', e.target.value)}
                    placeholder="e.g. Visakhapatnam, India"
                    className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Career Objective */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                    2
                  </div>
                  <h2 className="font-bold text-gray-900 text-base font-['Outfit']">
                    Career Objective
                  </h2>
                </div>

                <button
                  onClick={handleAiOptimizeObjective}
                  disabled={aiGenerating}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Wand2 className={`w-3.5 h-3.5 ${aiGenerating ? 'animate-spin' : ''}`} />
                  <span>{aiGenerating ? 'Optimizing...' : 'AI Enhance'}</span>
                </button>
              </div>

              <textarea
                rows={3}
                value={resumeData.personalInfo.careerObjective}
                onChange={(e) => handlePersonalChange('careerObjective', e.target.value)}
                placeholder="Briefly state your career aspirations and core strengths..."
                className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl p-3.5 text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500 leading-relaxed"
              />
            </div>

            {/* Section 3: Education */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                    3
                  </div>
                  <h2 className="font-bold text-gray-900 text-base font-['Outfit']">
                    Education
                  </h2>
                </div>
                <button
                  onClick={handleAddEducation}
                  className="text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Degree</span>
                </button>
              </div>

              <div className="space-y-4">
                {resumeData.education.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200 relative space-y-3">
                    {resumeData.education.length > 1 && (
                      <button
                        onClick={() => handleRemoveEducation(idx)}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 p-1"
                        aria-label="Remove education"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-bold text-gray-600">Degree / Specialization</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleEducationChange(idx, 'degree', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-gray-600">University / College</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => handleEducationChange(idx, 'institution', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-gray-600">Graduation Year</label>
                        <input
                          type="text"
                          value={edu.graduationYear}
                          onChange={(e) => handleEducationChange(idx, 'graduationYear', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Experience */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                    4
                  </div>
                  <h2 className="font-bold text-gray-900 text-base font-['Outfit']">
                    Experience & Projects
                  </h2>
                </div>
                <button
                  onClick={handleAddExperience}
                  className="text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role</span>
                </button>
              </div>

              <div className="space-y-4">
                {resumeData.experience.map((exp, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200 relative space-y-3">
                    {resumeData.experience.length > 1 && (
                      <button
                        onClick={() => handleRemoveExperience(idx)}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 p-1"
                        aria-label="Remove experience"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-gray-600">Company / Organization</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-gray-600">Role / Title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => handleExperienceChange(idx, 'role', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-bold text-gray-600">Duration</label>
                        <input
                          type="text"
                          value={exp.duration}
                          onChange={(e) => handleExperienceChange(idx, 'duration', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-bold text-gray-600">Description & Accomplishments</label>
                        <textarea
                          rows={2}
                          value={exp.description}
                          onChange={(e) => handleExperienceChange(idx, 'description', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800 leading-relaxed"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5: Skills */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                    5
                  </div>
                  <h2 className="font-bold text-gray-900 text-base font-['Outfit']">
                    Skills & Tech Stack
                  </h2>
                </div>
              </div>

              <form onSubmit={handleAddSkill} className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Next.js, Docker, Python..."
                  className="flex-1 bg-[#F8FAFC] border border-gray-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="bg-[#2E1065] hover:bg-[#3B0764] text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold"
                >
                  Add
                </button>
              </form>

              <div className="flex flex-wrap gap-2 pt-2">
                {resumeData.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-50 text-purple-800 text-xs font-semibold px-3 py-1 rounded-lg border border-purple-100 flex items-center gap-1.5"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-purple-400 hover:text-purple-700 text-sm font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Lavender Save Button Matching Figma (Resume Bulider.png) */}
            <div className="pt-2">
              <button
                onClick={handleSaveDraft}
                className="w-full bg-[#B388EB] hover:bg-[#9B64E6] text-white py-3.5 px-6 rounded-2xl font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                <span>Save Draft</span>
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: Live Formatted Resume in Purple Container   */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 sticky top-24">
            {/* The signature container with lilac purple border matching Figma */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-[#B388EB] space-y-6 print:border-none print:shadow-none print:p-0">
              {/* Header preview row with buttons */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 print:hidden">
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-700">
                  <Eye className="w-4 h-4" />
                  <span>Real-Time Output ({selectedTemplate.name})</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTemplateModalOpen(true)}
                    className="text-[11px] font-bold text-purple-700 hover:text-purple-900 bg-purple-50 px-2.5 py-1 rounded-md"
                  >
                    Switch Style
                  </button>
                </div>
              </div>

              {/* Formatted Resume Body */}
              <div className="space-y-5 text-gray-800 font-sans" id="printable-resume">
                {/* Name & Contact */}
                <div className="text-center pb-4 border-b-2 border-gray-200">
                  <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight font-['Outfit']">
                    {resumeData.personalInfo.fullName || 'Your Full Name'}
                  </h2>
                  <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-gray-600 mt-1">
                    {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                    {resumeData.personalInfo.phone && <span>• {resumeData.personalInfo.phone}</span>}
                    {resumeData.personalInfo.location && <span>• {resumeData.personalInfo.location}</span>}
                  </div>
                </div>

                {/* Career Objective */}
                {resumeData.personalInfo.careerObjective && (
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-0.5">
                      Career Objective
                    </h3>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      {resumeData.personalInfo.careerObjective}
                    </p>
                  </div>
                )}

                {/* Education */}
                {resumeData.education.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-0.5">
                      Education
                    </h3>
                    {resumeData.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-start text-xs">
                        <div>
                          <p className="font-bold text-gray-900">{edu.degree}</p>
                          <p className="text-gray-600">{edu.institution}</p>
                        </div>
                        <span className="text-gray-500 font-medium">{edu.graduationYear}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Experience */}
                {resumeData.experience.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-0.5">
                      Work Experience & Projects
                    </h3>
                    {resumeData.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1 text-xs">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-bold text-gray-900">{exp.role}</span>
                            <span className="text-gray-600"> — {exp.company}</span>
                          </div>
                          <span className="text-gray-500 font-medium">{exp.duration}</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed text-[11.5px]">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Skills */}
                {resumeData.skills.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-0.5">
                      Technical Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {resumeData.skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-gray-100 text-gray-800 text-[11px] font-medium px-2 py-0.5 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Switch Template Modal */}
      {templateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-3xl rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
                Select a Resume Template
              </h3>
              <button
                onClick={() => setTemplateModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
              {RESUME_TEMPLATES.map((t) => (
                <div
                  key={t.id}
                  onClick={() => {
                    setResumeData((prev) => ({ ...prev, selectedTemplateId: t.id }));
                    setTemplateModalOpen(false);
                  }}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    resumeData.selectedTemplateId === t.id
                      ? 'border-purple-600 bg-purple-50/50 shadow-md'
                      : 'border-gray-200 hover:border-purple-300 hover:shadow-xs'
                  }`}
                >
                  <div
                    className="h-24 rounded-xl mb-3 flex items-center justify-center text-white font-bold text-xs"
                    style={{ backgroundColor: t.accentColor }}
                  >
                    {t.name}
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
