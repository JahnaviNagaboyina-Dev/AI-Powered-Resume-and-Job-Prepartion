import React from 'react';
import { X, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AnnouncementModal: React.FC<AnnouncementModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-purple-100 animate-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
          <Sparkles className="w-6 h-6" />
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 font-['Outfit']">
          Welcome to Prep2Ready.AI
        </h3>
        <p className="text-purple-600 font-medium text-sm mt-1">
          Prepare Smart. Impress Strong. Get placed.
        </p>

        <div className="mt-4 space-y-3 text-sm text-gray-600">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              <strong>Real-Time AI Resume Builder:</strong> Create professional, ATS-optimized resumes with live instant formatting.
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              <strong>Dynamic Mock Interview Simulator:</strong> Practice with realistic video and audio interviews with real-time feedback.
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              <strong>Company Specific Training:</strong> Access questions and hiring patterns for Google, Microsoft, TCS, Adobe, Intel, and more.
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            to="/mock-interview-setup"
            onClick={onClose}
            className="flex-1 bg-[#2E1065] hover:bg-[#3B0764] text-white py-3 px-4 rounded-xl font-semibold text-center text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
          >
            Start Free Practice
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-5 rounded-xl font-semibold text-sm transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
