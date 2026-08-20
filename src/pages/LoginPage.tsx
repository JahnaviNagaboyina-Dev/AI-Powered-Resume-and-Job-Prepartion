import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Mail, Lock, ArrowRight, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: { name: string; email: string; avatar?: string }) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>('Jeevamani@example.com');
  const [password, setPassword] = useState<string>('password123');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      onLoginSuccess({
        name: email.split('@')[0] || 'Jeevamani',
        email: email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      });
      setLoading(false);
      navigate('/');
    }, 600);
  };

  return (
    <div className="min-h-[85vh] bg-[#F4F7FC] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12">
        {/* Left Illustration Column Matching Figma (login page.png) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#7E22CE] p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <span className="text-xl font-bold tracking-tight font-['Outfit']">
                Prep2Ready<span className="text-purple-300">.AI</span>
              </span>
            </div>
            <h2 className="text-2xl font-extrabold font-['Outfit'] mt-6 leading-tight">
              Prepare Smart.<br />Impress Strong.<br />Get placed.
            </h2>
            <p className="text-xs text-purple-200 leading-relaxed">
              Log in to access your saved resume templates, detailed mock interview history, and customized company tracks.
            </p>
          </div>

          <div className="pt-8 relative z-10">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-xs space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Over 25,000 students placed</span>
              </div>
              <p className="text-[11px] text-purple-200">
                Join our national AI-driven readiness community today.
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-gray-900 font-['Outfit']">
              Welcome Back
            </h3>
            <p className="text-xs text-gray-500">
              Enter your credentials to continue your placement preparation.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-gray-700">Password</label>
                <a href="#forgot" className="text-xs text-purple-700 hover:text-purple-900 font-semibold">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded-sm focus:ring-purple-500"
              />
              <label htmlFor="remember-me" className="ml-2 text-xs text-gray-600 font-medium">
                Keep me signed in on this device
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2E1065] hover:bg-[#3B0764] text-white py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Signing in...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Social Sign-in */}
          <div className="space-y-4 pt-2">
            <div className="relative flex items-center justify-center">
              <div className="border-t border-gray-200 w-full"></div>
              <span className="bg-white px-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider relative">
                Or continue with
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onLoginSuccess({
                    name: 'Google Student',
                    email: 'student@gmail.com',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
                  });
                  navigate('/');
                }}
                className="flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 py-2.5 rounded-xl text-xs font-bold text-gray-700 transition-colors"
              >
                <span>Google</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onLoginSuccess({
                    name: 'LinkedIn Candidate',
                    email: 'candidate@linkedin.com',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
                  });
                  navigate('/');
                }}
                className="flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 py-2.5 rounded-xl text-xs font-bold text-gray-700 transition-colors"
              >
                <span>LinkedIn</span>
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-purple-700 hover:text-purple-900 font-bold">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
