import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  LayoutTemplate,
  CheckCircle2,
  ArrowRight,
  Eye,
  Filter,
  Star,
  Download,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/mockData';
import { ResumeTemplate } from '../types';

export const TemplatesPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [previewTemplate, setPreviewTemplate] = useState<ResumeTemplate | null>(null);

  const categories = ['All', 'Minimal', 'Creative', 'Professional', 'Academic', 'Corporate', 'Modern'];

  const filteredTemplates = selectedCategory === 'All'
    ? RESUME_TEMPLATES
    : RESUME_TEMPLATES.filter((t) => t.category.toLowerCase() === selectedCategory.toLowerCase());

  const handleUseTemplate = (templateId: string) => {
    navigate('/resume-builder');
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header Matching Figma (Templates.png) */}
        <div className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1 rounded-full text-xs font-semibold text-purple-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>News & Updates</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight">
              Choose a Resume Template
            </h1>
            <p className="text-xs sm:text-sm text-purple-100 max-w-xl">
              ATS-tested, recruiter-approved layouts crafted to pass automated screenings and present your qualifications cleanly.
            </p>
          </div>

          <button
            onClick={() => navigate('/resume-builder')}
            className="bg-white text-[#2E1065] hover:bg-purple-50 px-6 py-3 rounded-full font-bold text-sm shadow-lg transition-transform hover:scale-105 whitespace-nowrap"
          >
            Create from Scratch
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#2E1065] text-white shadow-xs'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 12-Card Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              {/* Top stylized document simulation */}
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-center relative">
                <div
                  className="w-full h-56 rounded-2xl p-4 shadow-sm border border-gray-200 flex flex-col justify-between overflow-hidden relative"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  {/* Decorative color bar */}
                  <div
                    className="h-2 rounded-full w-1/3 mb-2"
                    style={{ backgroundColor: template.accentColor }}
                  ></div>

                  {/* Header mock */}
                  <div className="space-y-1">
                    <div className="h-3 w-1/2 bg-gray-800 rounded-sm"></div>
                    <div className="h-2 w-1/3 bg-gray-300 rounded-sm"></div>
                  </div>

                  {/* Body columns */}
                  <div className="grid grid-cols-3 gap-2 my-2">
                    <div className="space-y-1.5 col-span-1 border-r border-gray-100 pr-1">
                      <div className="h-2 w-full bg-gray-200 rounded-xs"></div>
                      <div className="h-2 w-4/5 bg-gray-200 rounded-xs"></div>
                      <div className="h-2 w-full bg-gray-200 rounded-xs"></div>
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <div className="h-2 w-full bg-gray-200 rounded-xs"></div>
                      <div className="h-2 w-5/6 bg-gray-200 rounded-xs"></div>
                      <div className="h-2 w-full bg-gray-200 rounded-xs"></div>
                      <div className="h-2 w-4/6 bg-gray-200 rounded-xs"></div>
                    </div>
                  </div>

                  {/* Footer tags mock */}
                  <div className="flex gap-1">
                    <div className="h-3 w-8 bg-purple-100 rounded-xs"></div>
                    <div className="h-3 w-10 bg-purple-100 rounded-xs"></div>
                    <div className="h-3 w-6 bg-purple-100 rounded-xs"></div>
                  </div>

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4 backdrop-blur-2xs">
                    <button
                      onClick={() => setPreviewTemplate(template)}
                      className="bg-white/90 hover:bg-white text-gray-900 p-2.5 rounded-xl font-bold text-xs shadow-md"
                      title="Quick Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleUseTemplate(template.id)}
                      className="bg-[#2E1065] hover:bg-[#3B0764] text-white px-3.5 py-2.5 rounded-xl font-bold text-xs shadow-md"
                    >
                      Use Template
                    </button>
                  </div>
                </div>
              </div>

              {/* Template details */}
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm font-['Outfit']">
                      {template.author}
                    </h3>
                    <p className="text-xs text-purple-700 font-semibold">{template.role}</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                    {template.category}
                  </span>
                </div>

                <p className="text-xs text-gray-500 line-clamp-2">
                  {template.description}
                </p>

                <button
                  onClick={() => handleUseTemplate(template.id)}
                  className="w-full mt-2 bg-gray-50 hover:bg-purple-50 text-[#2E1065] border border-gray-200 hover:border-purple-300 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Select & Edit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900 font-['Outfit']">{previewTemplate.name}</h3>
                <p className="text-xs text-gray-500">{previewTemplate.role}</p>
              </div>
              <button
                onClick={() => setPreviewTemplate(null)}
                className="text-gray-400 hover:text-gray-700 font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">{previewTemplate.description}</p>

            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center space-y-3">
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: previewTemplate.accentColor }}
              >
                {previewTemplate.author.charAt(0)}
              </div>
              <h4 className="font-bold text-gray-900">{previewTemplate.author}</h4>
              <p className="text-xs text-gray-600">{previewTemplate.role}</p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setPreviewTemplate(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setPreviewTemplate(null);
                  handleUseTemplate(previewTemplate.id);
                }}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#2E1065] hover:bg-[#3B0764]"
              >
                Use This Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
