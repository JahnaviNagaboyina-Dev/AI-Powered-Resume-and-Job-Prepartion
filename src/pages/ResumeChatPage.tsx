import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Send,
  Paperclip,
  Mic,
  FileText,
  Download,
  CheckCircle2,
  AlertTriangle,
  Zap,
  TrendingUp,
  LayoutDashboard,
  FolderKanban,
  SlidersHorizontal,
  RefreshCw,
  Copy,
  ChevronRight,
  UploadCloud,
} from 'lucide-react';
import { ChatMessage } from '../types';

export const ResumeChatPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat' | 'resumes' | 'score' | 'settings'>('chat');
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [uploadedFileName, setUploadedFileName] = useState<string>('Deepika_Desetti_Resume.pdf');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Hello Deepika! I have analyzed your uploaded resume. Your overall ATS score is 88/100. I found 3 key optimization areas to boost your recruiter callback rate for Software Engineering roles.',
      timestamp: '10:30 AM',
      resumePreview: {
        name: 'Deepika Desetti',
        role: 'Full Stack Web Developer & CS Undergrad',
        details: 'Education: B.Tech CSE (GPA: 8.9) | Top Skills: React, Node.js, TypeScript, PostgreSQL',
      },
    },
    {
      id: '2',
      sender: 'user',
      text: 'Can you improve the bullet points under my internship project to make them more impactful for product companies?',
      timestamp: '10:32 AM',
    },
    {
      id: '3',
      sender: 'ai',
      text: 'Here is an optimized STAR-based version of your project bullet points:\n\n• Engineered a real-time analytics dashboard with React 19 & Tailwind CSS, reducing data rendering latency by 32%.\n• Designed and implemented 15+ secure RESTful endpoints using Express.js and PostgreSQL with 99.8% uptime.\n• Implemented automated CI/CD pipelines via GitHub Actions, reducing release cycle time from 3 days to 45 minutes.',
      timestamp: '10:33 AM',
    },
  ]);

  const quickPrompts = [
    'Optimize for Google SDE role',
    'Calculate exact ATS keyword match',
    'Strengthen action verbs in Experience',
    'Format for high-impact single page',
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputPrompt;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = "I have updated your resume recommendations. Your ATS score increased to 92/100 after aligning the action verbs and quantifiable metrics!";
      if (text.toLowerCase().includes('google') || text.toLowerCase().includes('sde')) {
        aiReply = "For Google's SDE role, I added high-priority distributed systems keywords: 'Concurrency, Data Structures & Algorithms, Unit Testing, Microservices, RESTful API'. Make sure to emphasize algorithmic complexity (O(N)) in your project bullets.";
      } else if (text.toLowerCase().includes('ats') || text.toLowerCase().includes('score')) {
        aiReply = "ATS Audit Breakdown:\n• Format & Readability: 96/100 (Clean single column hierarchy)\n• Keyword Density: 89/100\n• Quantifiable Metrics: 86/100\n• Contact & Header verification: 100/100";
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC]">
      {/* ------------------------------------------------------------- */}
      {/* SUB-NAVIGATION TABS MATCHING FIGMA (Upload.png)                 */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 sm:space-x-8 overflow-x-auto scrollbar-none py-3">
            {[
              { id: 'dashboard', label: '📊 Dashboard' },
              { id: 'chat', label: '🤖 AI Chat ✔' },
              { id: 'resumes', label: '📁 My Resumes' },
              { id: 'score', label: '📈 Resume Score' },
              { id: 'settings', label: '⚙ Settings' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#2E1065] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ========================================================= */}
          {/* LEFT PANEL: Chat Window & Interactions                     */}
          {/* ========================================================= */}
          <div className="lg:col-span-8 flex flex-col bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden h-[750px]">
            {/* Chat Header */}
            <div className="p-4 sm:p-5 border-b border-gray-100 bg-[#FAF5FF] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#581C87] text-white flex items-center justify-center shadow-xs">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base font-['Outfit']">
                    Prep2Ready AI Resume Assistant
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Active • Neural Parser v4.2</span>
                  </div>
                </div>
              </div>

              {/* Uploaded File Chip */}
              <div className="hidden sm:flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-semibold text-purple-900 shadow-2xs">
                <FileText className="w-4 h-4 text-purple-600" />
                <span>{uploadedFileName}</span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.sender === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                      msg.sender === 'user'
                        ? 'bg-[#2E1065] text-white'
                        : 'bg-purple-100 text-[#581C87]'
                    }`}
                  >
                    {msg.sender === 'user' ? 'You' : <Bot className="w-4 h-4" />}
                  </div>

                  <div className="max-w-xl space-y-2">
                    <div
                      className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#2E1065] text-white rounded-tr-xs shadow-xs'
                          : 'bg-[#F8FAFC] text-gray-800 rounded-tl-xs border border-gray-200 shadow-2xs'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>

                    {/* Resume Card Preview Component inside AI Message */}
                    {msg.resumePreview && (
                      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-2xl p-4 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-purple-700" />
                            <span className="font-bold text-gray-900 text-xs">{msg.resumePreview.name}</span>
                          </div>
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            ATS Score: 88%
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-600">{msg.resumePreview.details}</p>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => handleSendMessage("Apply recommended improvements directly to my draft")}
                            className="bg-[#581C87] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-xs hover:bg-[#4C1D95] transition-colors"
                          >
                            Apply Improvements
                          </button>
                        </div>
                      </div>
                    )}

                    <span className="text-[10px] text-gray-400 block px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs text-purple-700 bg-purple-50 p-3 rounded-2xl w-fit">
                  <Bot className="w-4 h-4 animate-spin" />
                  <span>AI Assistant is analyzing keywords...</span>
                </div>
              )}
            </div>

            {/* Quick Prompts Bar */}
            <div className="px-4 py-2 border-t border-gray-100 bg-[#FAF5FF]/50 flex items-center gap-2 overflow-x-auto scrollbar-none">
              <span className="text-[11px] font-bold text-purple-900 uppercase tracking-wider shrink-0">
                Suggested:
              </span>
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSendMessage(prompt)}
                  className="bg-white hover:bg-purple-100 text-purple-900 border border-purple-200 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Chat Input Bar */}
            <div className="p-3 sm:p-4 border-t border-gray-200 bg-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => handleSendMessage("Upload new document version")}
                  className="p-2.5 rounded-xl text-gray-500 hover:text-purple-700 hover:bg-purple-50 transition-colors"
                  title="Attach Resume"
                >
                  <Paperclip className="w-5 h-5" />
                </button>

                <input
                  type="text"
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  placeholder="Ask AI to optimize keywords, improve bullet points, or check ATS score..."
                  className="flex-1 bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />

                <button
                  type="submit"
                  className="bg-[#2E1065] hover:bg-[#3B0764] text-white p-2.5 sm:px-5 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-xs"
                >
                  <span className="hidden sm:inline">Send</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT PANEL: Live Resume Score & Recommendations           */}
          {/* ========================================================= */}
          <div className="lg:col-span-4 space-y-6">
            {/* Score Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900 text-base font-['Outfit']">
                  ATS Score Analysis
                </h3>
                <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2.5 py-1 rounded-full">
                  High Match
                </span>
              </div>

              {/* Radial circle representation */}
              <div className="flex items-center justify-center py-4">
                <div className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 p-1 flex items-center justify-center shadow-lg">
                  <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold text-gray-900 font-['Outfit']">88</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">out of 100</span>
                  </div>
                </div>
              </div>

              {/* Breakdown metrics */}
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between font-semibold text-gray-700 mb-1">
                    <span>Keyword Match</span>
                    <span className="text-purple-700">85%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-gray-700 mb-1">
                    <span>Readability & Formatting</span>
                    <span className="text-emerald-700">95%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-gray-700 mb-1">
                    <span>Impact & Action Verbs</span>
                    <span className="text-amber-700">82%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actionable Checklist */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-3">
              <h4 className="font-bold text-gray-900 text-sm font-['Outfit']">
                Suggested Improvements
              </h4>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-gray-700 p-2.5 bg-purple-50/50 rounded-xl border border-purple-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Add metrics (% latency, load times) to your college project descriptions.</span>
                </div>

                <div className="flex items-start gap-2 text-gray-700 p-2.5 bg-amber-50/50 rounded-xl border border-amber-100">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Include "Docker" and "CI/CD" in Technical Skills to meet 100% role match.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
