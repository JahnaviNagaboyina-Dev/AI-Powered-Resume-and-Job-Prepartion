import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Search,
  Building2,
  MapPin,
  Briefcase,
  Users,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { COMPANIES_DATA } from '../data/mockData';

export const CompaniesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>('All');

  const roles = [
    'All',
    'UI/UX designer',
    'Graphic Designer',
    'AI Specialist',
    'Animation',
    'Creative Writer',
    'Business Analyst',
    'Finance',
    'Marketing',
    'Software Engineer',
  ];

  const filteredCompanies = COMPANIES_DATA.filter((comp) => {
    const matchesSearch =
      comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole =
      selectedRole === 'All' ||
      comp.rolesAvailable.some((r) => r.toLowerCase() === selectedRole.toLowerCase());

    return matchesSearch && matchesRole;
  });

  const handlePracticeForCompany = (companyName: string) => {
    navigate('/mock-interview-setup', {
      state: {
        company: companyName,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1 rounded-full text-xs font-semibold text-purple-200">
              <Building2 className="w-3.5 h-3.5 text-amber-300" />
              <span>Campus & Placement Directory</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight">
              Companies & Tailored Prep
            </h1>
            <p className="text-xs sm:text-sm text-purple-100 max-w-xl">
              Explore hiring criteria, typical interview rounds, and launch role-specific AI mock interviews for top companies.
            </p>
          </div>

          <div className="w-full md:w-80">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search companies, locations..."
                className="w-full bg-white text-gray-900 placeholder-gray-400 rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm shadow-md focus:outline-hidden focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Role Filter Chips Matching Figma (companies.png) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                selectedRole === role
                  ? 'bg-[#2E1065] text-white shadow-xs'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        {/* Company Cards Grid Matching Figma (companies.png) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCompanies.map((comp) => (
            <div
              key={comp.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Banner image */}
                <div className="h-40 w-full overflow-hidden relative bg-gray-100">
                  <img
                    src={comp.bannerImage}
                    alt={comp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Location badge on image */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-white/20">
                    <MapPin className="w-3.5 h-3.5 text-amber-300" />
                    <span>{comp.location}</span>
                  </div>

                  {/* Open positions badge */}
                  <div className="absolute top-3 right-3 bg-white/90 text-purple-900 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
                    {comp.openPositions}+ Positions
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-gray-900 font-['Outfit']">
                    {comp.name}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                    {comp.description}
                  </p>

                  {/* Available Roles Chips */}
                  <div className="pt-2">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                      Hiring Roles:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {comp.rolesAvailable.map((r) => (
                        <span
                          key={r}
                          className="bg-purple-50 text-purple-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-purple-100"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => handlePracticeForCompany(comp.name)}
                  className="w-full bg-[#2E1065] hover:bg-[#3B0764] text-white py-3 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors group-hover:shadow-md"
                >
                  <span>Practice for {comp.name}</span>
                  <ArrowRight className="w-4 h-4 text-purple-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
