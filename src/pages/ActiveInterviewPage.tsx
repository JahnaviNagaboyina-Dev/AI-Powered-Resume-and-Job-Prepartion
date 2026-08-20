import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Camera,
  CameraOff,
  Mic,
  MicOff,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Lightbulb,
  Video,
  Volume2,
  RotateCcw,
  Zap,
  Bot,
} from 'lucide-react';
import { MOCK_INTERVIEW_QUESTIONS } from '../data/mockData';

export const ActiveInterviewPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  const [currentAnswer, setCurrentAnswer] = useState<string>('');
  const [seconds, setSeconds] = useState<number>(30);
  const [isRecording, setIsRecording] = useState<boolean>(true);
  const [cameraActive, setCameraActive] = useState<boolean>(true);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const interviewConfig = location.state || {
    role: 'Software Engineer',
    level: 'Entry Level',
    type: 'Behavioral',
    mode: 'Video Interview',
  };

  const currentQ = MOCK_INTERVIEW_QUESTIONS[currentQuestionIndex] || MOCK_INTERVIEW_QUESTIONS[0];
  const totalQuestions = MOCK_INTERVIEW_QUESTIONS.length;
  const progressPercent = Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100);

  // Timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // WebCam setup if permitted
  useEffect(() => {
    let stream: MediaStream | null = null;
    if (cameraActive && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: false })
        .then((s) => {
          stream = s;
          setCameraStream(s);
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
        })
        .catch(() => {
          // Fallback to simulated camera feed
          setCameraStream(null);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [cameraActive]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextQuestion = () => {
    // Save current answer
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: currentAnswer || currentQ.modelAnswer,
    }));

    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setCurrentAnswer('');
      setSeconds(30); // reset timer per question matching Figma
    } else {
      // Trigger celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Complete interview and navigate to performance report
      navigate('/performance-report', {
        state: {
          role: interviewConfig.role,
          answers: userAnswers,
        },
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* ========================================================= */}
        {/* TOP PROGRESS & TIMER BAR MATCHING FIGMA (Q1.png - Q5.png) */}
        {/* ========================================================= */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-sm">
              {currentQuestionIndex + 1}/{totalQuestions}
            </div>
            <div className="flex-1 sm:w-64">
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-1">
                <span>Progress</span>
                <span className="text-purple-700">{progressPercent}%</span>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#2E1065] text-white px-4 py-2 rounded-2xl font-mono text-sm font-bold shadow-xs">
              <Clock className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>{formatTimer(seconds)}</span>
            </div>

            <span className="text-xs bg-purple-50 text-purple-800 font-bold px-3 py-1.5 rounded-xl border border-purple-200">
              {interviewConfig.role} • {interviewConfig.type}
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* QUESTION BANNER & TIP MATCHING FIGMA                      */}
        {/* ========================================================= */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 space-y-4">
          <div className="flex items-center gap-3">
            <span className="bg-purple-100 text-purple-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {currentQ.category}
            </span>
            <span className="text-xs text-gray-400 font-medium">Question {currentQuestionIndex + 1} of {totalQuestions}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 font-['Outfit'] leading-snug">
            "{currentQ.question}"
          </h2>

          {/* Tip Banner with Lavender background matching Figma */}
          <div className="bg-[#FAF5FF] border border-purple-200 rounded-2xl p-4 flex items-start gap-3 text-purple-900 text-xs sm:text-sm">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-purple-950">{currentQ.tip}</span>
              <p className="text-xs text-purple-700">Mention concrete actions, metrics, and key takeaways for higher scoring.</p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* TWO COLUMN INTERACTION: Camera Video Feed + Answer Area   */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Video Feed & Media Controls */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#0F0C20] rounded-3xl overflow-hidden shadow-xl border border-purple-900/40 relative aspect-video flex items-center justify-center">
              {/* If camera active & stream available */}
              {cameraStream ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover transform -scale-x-100"
                />
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white p-6">
                  <div className="w-24 h-24 rounded-full bg-purple-900/60 border-2 border-purple-400/40 flex items-center justify-center mb-3">
                    <Bot className="w-12 h-12 text-purple-300" />
                  </div>
                  <p className="font-bold text-sm text-purple-200">AI Interactive Evaluator</p>
                  <p className="text-xs text-gray-400 mt-1">Listening & analyzing speech delivery...</p>
                </div>
              )}

              {/* Status Pills */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                  REC
                </span>
                <span className="bg-black/60 backdrop-blur-md text-white text-[10px] px-2.5 py-1 rounded-full border border-white/20">
                  AI STAR Parser Active
                </span>
              </div>

              {/* Waveform visualizer simulation when recording */}
              {isRecording && (
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-purple-300 font-medium">Mic Audio:</span>
                    <div className="flex items-end gap-1 h-4">
                      {[40, 75, 100, 60, 90, 50, 80, 45, 95, 70, 85].map((h, i) => (
                        <div
                          key={i}
                          className="w-1 bg-purple-400 rounded-full animate-pulse"
                          style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
                        ></div>
                      ))}
                    </div>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-bold">Good Audio Clarity</span>
                </div>
              )}
            </div>

            {/* Media toggles */}
            <div className="flex items-center justify-center gap-3 bg-white p-3.5 rounded-2xl border border-gray-200 shadow-xs">
              <button
                type="button"
                onClick={() => setIsRecording(!isRecording)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isRecording
                    ? 'bg-purple-100 text-purple-800 border border-purple-200'
                    : 'bg-red-100 text-red-700 border border-red-200'
                }`}
              >
                {isRecording ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                <span>{isRecording ? 'Mute Mic' : 'Unmute Mic'}</span>
              </button>

              <button
                type="button"
                onClick={() => setCameraActive(!cameraActive)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  cameraActive
                    ? 'bg-purple-100 text-purple-800 border border-purple-200'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {cameraActive ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
                <span>{cameraActive ? 'Disable Camera' : 'Enable Camera'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Answer Transcription / Notepad & Next Button */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-sm font-['Outfit']">
                  Your Spoken / Written Response
                </h3>
                <span className="text-[11px] text-gray-500 font-medium">Live Transcription</span>
              </div>

              <textarea
                rows={6}
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Start speaking or type your answer here... AI is listening to your STAR structure and technical vocabulary."
                className="w-full bg-[#F8FAFC] border border-gray-200 rounded-2xl p-4 text-xs sm:text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500 leading-relaxed"
              />

              {/* Key terms checklist */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  Recommended Keywords for this Question:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentQ.idealKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="bg-purple-50 text-purple-700 text-[10px] font-semibold px-2.5 py-0.5 rounded-md border border-purple-100"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="w-full bg-[#2E1065] hover:bg-[#3B0764] text-white py-3.5 px-6 rounded-2xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>{currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'Submit & View Report'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
