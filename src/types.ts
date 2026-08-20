export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  careerObjective: string;
}

export interface EducationInfo {
  degree: string;
  institution: string;
  graduationYear: string;
  gpa?: string;
}

export interface ExperienceInfo {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: EducationInfo[];
  experience: ExperienceInfo[];
  skills: string[];
  selectedTemplateId: string;
}

export interface ResumeTemplate {
  id: string;
  name: string;
  role: string;
  category: string;
  accentColor: string;
  description: string;
  author: string;
  previewUrl?: string;
}

export interface JobRole {
  id: string;
  name: string;
  iconName: string;
  description: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  bannerImage: string;
  description: string;
  location: string;
  rolesAvailable: string[];
  openPositions: number;
}

export interface InterviewQuestion {
  id: number;
  category: 'Behavioral' | 'Technical' | 'Situational' | 'Mixed';
  question: string;
  tip: string;
  modelAnswer: string;
  idealKeywords: string[];
}

export interface QuestionFeedback {
  questionId: number;
  questionText: string;
  category: string;
  userResponse: string;
  scoreOutOf5: number;
  feedback: string;
}

export interface InterviewPerformance {
  overallScore: number;
  communicationScore: number;
  confidenceScore: number;
  technicalScore: number;
  strengths: string[];
  improvements: string[];
  questionAnalysis: QuestionFeedback[];
}

export interface RecentInterviewRecord {
  id: string;
  role: string;
  type: string;
  date: string;
  score: number;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  resumePreview?: {
    name: string;
    role: string;
    details: string;
  };
  attachmentLink?: {
    title: string;
    url: string;
  };
}
