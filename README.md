# 🚀 Prep2Ready.AI — AI-Powered Placement Readiness & Mock Interview Simulator

<div align="center">

[![Designed with Figma](https://img.shields.io/badge/Designed_with-Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://figma.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-F05032?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)

<br />

**"Prepare Smart. Impress Strong. Get Placed."**  
*An end-to-end placement acceleration platform engineered from pixel-perfect Figma designs to high-performance React code.*

[Explore Live Demo](https://ais-dev-zl4rkmyjdl5rfxmi4dvld4-846355221770.asia-southeast1.run.app) • [Design System](#-uiux-design-system--figma-craftsmanship) • [Core Features](#-core-features) • [Architecture](#-product-architecture--screens)

</div>

---

## 🎨 UI/UX Design System & Figma Craftsmanship

> **Design Note:** This entire application was prototyped and architected in **Figma** with meticulous attention to visual hierarchy, component-driven modularity, optical spacing, and human-computer interaction principles before being translated 1:1 into clean, type-safe React code.

### 🌟 Design Philosophy & UX Principles
1. **Cognitive Load Reduction**: Clean whitespace, progressive disclosure in multi-step mock setups, and high-contrast typographic hierarchy so students in high-stress interview preparation can focus effortlessly.
2. **Optical Balance & Harmony**: Strict 8-point geometric grid system, mathematical padding ratios (`Outer Padding >= Inner Spacing`), and mathematically calculated nested corner radii (`Inner Radius = Outer Radius - Padding`).
3. **Subtle Motion & Feedback**: Smooth micro-interactions, responsive hover transformations, live audio frequency visualizers, and celebration particle feedback upon interview completion.
4. **Accessible Color Contrast**: WCAG AA compliance (4.5:1 minimum for body text, 3:1 for graphical UI elements and indicators).

---

### 🎨 Color Palette & Design Tokens

| Token Name | Hex Code | Swatch | Usage / Semantic Role |
|:---|:---:|:---:|:---|
| **Deep Velvet** | `#2E1065` | `■` | Primary Brand Color, Hero Headers, High-Impact Action Buttons |
| **Royal Indigo** | `#4C1D95` | `■` | Secondary Gradient Shade, Active State Accents |
| **Electric Purple** | `#7E22CE` | `■` | Vibrant Highlights, Badges, Hover Accents |
| **Oceanic Blue** | `#1E3A8A` | `■` | Analytical Cards, Assessment Hero Banners, Data Visuals |
| **Amber Gold** | `#F59E0B` | `■` | Star Ratings, Badges, Tip Icons, High-Priority Callouts |
| **Emerald Growth** | `#10B981` | `■` | Positive ATS Match Scores, Success Indicators, Verification |
| **Soft Canvas** | `#F4F7FC` | `■` | Eye-safe neutral backdrop for long practice sessions |
| **Surface White** | `#FFFFFF` | `■` | Elevated cards, forms, and interactive containers |

---

### 🔤 Typographic Hierarchy

- **Display & Headings**: `Outfit` — Geometric, confident sans-serif with distinct modern geometry tailored for impactful titles, numbers, and scorecards.
- **Body & Controls**: `Plus Jakarta Sans` — Clean, highly legible sans-serif engineered for digital interfaces, dense forms, and live transcription readability.

```
H1 Display  — 36px/48px — Outfit Bold (Tracking: -0.02em)
H2 Section  — 24px/32px — Outfit SemiBold
H3 Card     — 18px/24px — Outfit Medium
Body Large  — 16px/24px — Plus Jakarta Sans Regular (Line-height: 1.6)
Body Small  — 14px/20px — Plus Jakarta Sans Regular
Caption/Tag — 11px/16px — Plus Jakarta Sans Bold (Tracking: +0.05em, Uppercase)
```

---

## 📱 Product Architecture & Screens

Every screen was designed in **Figma** and implemented with complete functional fidelity:

```
Prep2Ready.AI/
├── 🏠 Home Page (Announcement bar, Hero banner, Core pillars, Recent activity)
├── 📄 Resume Studio
│   ├── Resume Hub (Quick actions, AI toolcards, dynamic sidebar)
│   ├── Live Resume Builder (Split-screen live preview, dynamic form fields, PDF export)
│   ├── Templates Showcase (12+ ATS-compliant categorized templates)
│   ├── AI Resume Assistant (Interactive prompt suggestions, ATS scanner, chat interface)
│   └── Resume Reference Guide (High-impact action verbs, ATS rules checklist)
├── 🎙️ AI Mock Interview Simulator
│   ├── Interview Prep Landing (Domain tracks: SDE, PM, UI/UX, Data Science)
│   ├── 4-Step Setup Flow (Role, Experience, Interview Type, Modality)
│   ├── Active Simulation (Q1–Q5, live camera preview, audio waveform, STAR tips, notepad)
│   ├── Performance Score Report (Composite 0–100 score, 3-pillar breakdown, STAR feedback)
│   └── Performance Dashboard (Historical trends, weak-area analytics, monthly progress)
├── 🏢 Company Directory (Searchable MNC hiring tracks, CTC estimates, round breakdowns)
├── ℹ️ About Us (Smart India Hackathon initiative, mission, partnership portal)
└── 🔐 Auth System (Login & Sign-Up with student onboarding illustrations)
```

---

## ✨ Core Features

### 1. 🤖 Multi-Modal AI Mock Interview Simulator
- **Adaptive Question Flow**: 5-question sequential simulation with role-specific technical and behavioral prompts.
- **Live Video & Audio Feed**: Real-time webcam integration and animated audio frequency visualizers.
- **STAR Methodology Guidance**: On-screen prompts encouraging **Situation, Task, Action, and Result** structuring.
- **Performance Diagnostic Card**: Complete breakdown across Communication, Confidence, and Technical Depth with actionable feedback.

### 2. 📝 Split-Screen Live ATS Resume Builder
- **Real-Time Synchronized Preview**: Instantaneous reflection of personal details, objectives, education, work experience, and skills.
- **Pre-Built Starter Profiles**: Instant one-click loading of benchmark engineering and design resumes.
- **Export Ready**: Clean print-optimized PDF styling for immediate campus drive submissions.

### 3. 💬 AI Placement Chat & ATS Audit
- **Interactive Query Engine**: Instant feedback on bullet points, power verbs, and keyword density.
- **Prompt Library**: Pre-built shortcuts for ATS audits, experience rewriting, and role customization.

### 4. 📊 Placement Analytics & Growth Tracker
- **Readiness Tiers**: Real-time qualification metrics (*Tier 1 Placement Ready*).
- **Skill Proficiency Bars**: Granular tracking across STAR structuring and system design clarity.

---

## 🛠️ Technology Stack

| Layer | Technologies & Libraries |
|:---|:---|
| **Design & Prototyping** | **Figma** (Auto Layout 5.0, Component Variants, Design Tokens) |
| **Frontend Framework** | React 18 + Vite |
| **Language** | TypeScript (Strict Type Safety) |
| **Styling & Design System** | Tailwind CSS (Utility-first, Custom Color Tokens) |
| **Icons & Visuals** | Lucide React |
| **Routing & Navigation** | React Router DOM v6 with Scroll-to-Top behavior |
| **Micro-Interactions** | Canvas Confetti, CSS Keyframe Audio Waveforms |

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js (v18.0 or higher)
- npm or yarn

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/your-username/prep2ready-ai.git

# 2. Navigate to project directory
cd prep2ready-ai

# 3. Install dependencies
npm install

# 4. Start local development server (Port 3000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to experience the platform.

---

## 📐 Figma to Code Workflow

```
[User Journey Mapping] ➔ [Low-Fidelity Wireframes] ➔ [Design System Tokens] 
                                                                ↓
[Production React Code] 🠔 [Interactive UI States] 🠔 [High-Fidelity Figma Prototyping]
```

1. **Design Tokens**: Standardized CSS variables and Tailwind utility mapping for spacing, typography, and elevations.
2. **Component Modularity**: Isolated reusable UI primitives (`Navbar`, `Footer`, `AnnouncementModal`, `ScrollToTop`).
3. **State Management**: Seamless local persistence for active user sessions and saved resume drafts.

---

## 👩‍💻 Designer & Author

Designed and crafted by **N.jahnavi** (`nagaboyinajahnavi999@gmail.com`)  
*Showcasing advanced UI/UX design architecture, design-system-to-code translation, and student-centric placement empowerment.*

<div align="center">

⭐ **If you find this design and project inspiring, consider giving it a star!** ⭐

</div>
