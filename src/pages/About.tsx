import React from 'react';
import { Award, GraduationCap, Award as CertIcon, Mail, Phone } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../components/GlassCard';
import { SkillRing } from '../components/SkillRing';

// Inline LinkedIn icon component to bypass package version differences
const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const About: React.FC = () => {
  
  // Radar data customized to Keerthana's profile
  const radarData = [
    { subject: 'Python (Pandas/NumPy)', A: 85, fullMark: 100 },
    { subject: 'SQL Databases', A: 80, fullMark: 100 },
    { subject: 'Power BI / Excel', A: 92, fullMark: 100 },
    { subject: 'Data Analysis & EDA', A: 88, fullMark: 100 },
    { subject: 'Machine Learning Basics', A: 70, fullMark: 100 },
    { subject: 'Problem Solving', A: 90, fullMark: 100 },
  ];


  const timelineData = [
    {
      period: "2024 - 2027 (Pursuing)",
      role: "B.Sc. in Information Technology (CGPA: 8.32)",
      org: "Rathinam College of Arts & Science, Coimbatore",
      desc: "Gained core IT logic, algorithms, databases, and responsive UI structures. Fusing computational thinking with data tools.",
      type: "edu"
    },
    {
      period: "2024 - Present",
      role: "Student Council Volunteer & Senate Treasurer",
      org: "Rathinam College of Arts & Science",
      desc: "Served as Educational Affairs Deputy Minister and Senate Treasurer. Developed strong leadership qualities, confidence, and team collaboration skills.",
      type: "work"
    },
    {
      period: "2024",
      role: "HSC (Higher Secondary Certificate) - 82%",
      org: "Thirumathi Rukmaniammal Matriculation Higher Secondary School",
      desc: "Completed secondary education with an 82% aggregate.",
      type: "edu"
    }
  ];

  const certifications = [
    { title: "Database Management System", issuer: "NPTEL", link: "#" },
    { title: "Introduction to Internet of Things", issuer: "Coursera", link: "#" },
    { title: "Create Your First Web App (Python/Flask)", issuer: "Coursera", link: "#" },
    { title: "Introduction to Cloud Computing", issuer: "Coursera", link: "#" },
    { title: "Effective Leadership", issuer: "HP Life", link: "#" }
  ];
  const handleDownloadResume = () => {
    alert("Simulating Resume PDF download from IPFS Gateway node. (CID: QmKeerthanaPortfolioResume2026PDFNodeHashX993)");
  };

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 md:px-16 max-w-[1440px] mx-auto w-full flex flex-col relative z-10 mesh-bg">
      
      {/* Page Header */}
      <header className="mb-10 max-w-2xl text-left">
        <h1 className="font-display-lg text-4xl sm:text-5xl text-on-surface mb-3">About &amp; Skills Matrix</h1>
        <p className="font-body-lg text-on-surface-variant text-sm sm:text-base">
          Connecting analytical programming frameworks, data visualization, and leadership capabilities.
        </p>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        
        {/* Left Column: Bio, Certifications, Trajectory Timeline (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Professional Bio */}
          <GlassCard className="border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-6">
              <Award className="w-5 h-5 text-primary" />
              <h2 className="font-headline-lg text-xl text-on-surface">Career Profile</h2>
            </div>
            
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-full md:w-44 h-44 bg-surface-container-high rounded-lg border border-white/10 flex flex-col items-center justify-center text-center p-4">
                <span className="text-4xl mb-2">📊</span>
                <span className="font-display-md text-base text-on-surface font-semibold">Keerthana J</span>
                <span className="font-label-mono text-[10px] text-primary mt-1">Data Analyst</span>
                <span className="font-label-mono text-[9px] text-on-surface-variant/70 mt-0.5">Coimbatore, TN</span>
              </div>
              
              <div className="flex-1 space-y-4">
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  I am an aspiring <strong>Data Analyst</strong> passionate about parsing datasets, extracting actionable metrics, and supporting strategic operations. With a baseline across Python development, SQL querying, and interactive BI reporting, I build interfaces and reports that make business intelligence instantly scannable.
                </p>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Armed with a solid computing foundation from Rathinam College of Arts & Science, I combine dynamic IT logic and analytical principles with tools like Pandas, NumPy, and Power BI. I am constantly learning, growing my stack, and optimizing dashboards.
                </p>
                
                {/* Contact Quick Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-label-mono text-on-surface-variant pt-2">
                  <a href="mailto:keerthanaj.work@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Mail className="w-4 h-4 text-primary" /> keerthanaj.work@gmail.com
                  </a>
                  <a href="tel:+916382893325" className="flex items-center gap-2 hover:text-secondary transition-colors">
                    <Phone className="w-4 h-4 text-secondary" /> +91 6382893325
                  </a>
                  <a href="https://linkedin.com/in/keerthana-j-322039327" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-tertiary transition-colors">
                    <Linkedin className="w-4 h-4 text-tertiary" /> keerthana-j-322039327
                  </a>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2.5 pt-4">
                  <button 
                    onClick={handleDownloadResume}
                    className="px-5 py-2 bg-primary-container text-on-primary-container hover:bg-inverse-primary rounded-full font-label-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    IPFS Resume CID
                  </button>
                  <a 
                    href="https://linkedin.com/in/keerthana-j-322039327"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 bg-surface-container-high/60 hover:bg-surface-container-highest border border-white/10 rounded-full font-label-mono text-xs text-on-surface transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Linkedin className="w-3.5 h-3.5" /> LinkedIn Profile
                  </a>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Certifications (Bento style) */}
          <GlassCard className="border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-6">
              <CertIcon className="w-5 h-5 text-secondary" />
              <h2 className="font-headline-lg text-xl text-on-surface">Certifications &amp; Credentials</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {certifications.map((cert, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-surface-container-high/30 border border-white/5 hover:border-secondary/20 transition-all flex items-start justify-between">
                  <div>
                    <h4 className="font-headline-md text-sm text-on-surface font-semibold">{cert.title}</h4>
                    <p className="text-[10px] text-on-surface-variant/80 font-label-mono mt-0.5">{cert.issuer}</p>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary font-label-mono">Verified</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Timeline / Trajectory */}
          <GlassCard className="border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-8">
              <GraduationCap className="w-5 h-5 text-tertiary" />
              <h2 className="font-headline-lg text-xl text-on-surface">Education &amp; Leadership</h2>
            </div>
            
            <div className="relative border-l border-white/10 ml-3 pl-6 space-y-8">
              {timelineData.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline icon dot */}
                  <span className={`absolute -left-[33px] top-1 p-1 rounded-full border-4 border-surface-container-high
                    ${item.type === 'work' ? 'bg-secondary' : 'bg-primary'}`}>
                  </span>
                  
                  <span className="font-label-mono text-[10px] text-on-surface-variant/80 block mb-1">
                    {item.period}
                  </span>
                  
                  <div className="space-y-1">
                    <h3 className="font-headline-lg text-base md:text-lg text-on-surface font-semibold">
                      {item.role}
                    </h3>
                    <p className="text-xs text-primary font-medium">
                      {item.org}
                    </p>
                  </div>
                  
                  <p className="text-on-surface-variant text-xs leading-relaxed mt-2.5">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Skills Radar & Stack Rings (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Domain Expertise Radar */}
          <GlassCard className="border-white/10 p-6 h-[400px] flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">radar</span>
              <h2 className="font-headline-lg text-lg text-on-surface font-semibold">Expertise Profile</h2>
            </div>
            
            {/* Chart */}
            <div className="w-full h-[280px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="rgba(255, 255, 255, 0.1)" />
                  <PolarAngleAxis dataKey="subject" stroke="#c6c5d7" fontSize={8} />
                  <Radar 
                    name="Skills" 
                    dataKey="A" 
                    stroke="#c0c1ff" 
                    fill="#c0c1ff" 
                    fillOpacity={0.25} 
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Technical Proficiency Rings */}
          <GlassCard className="border-white/10 p-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-6">
              <span className="material-symbols-outlined text-secondary text-xl">code</span>
              <h2 className="font-headline-lg text-lg text-on-surface font-semibold">Core Stack</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-y-6 gap-x-2">
              <SkillRing percent={90} label="Power BI / Excel" colorClass="stroke-primary" />
              <SkillRing percent={85} label="Python (Pandas)" colorClass="stroke-secondary" />
              <SkillRing percent={80} label="SQL Databases" colorClass="stroke-tertiary" />
              <SkillRing percent={85} label="Data Prep & EDA" colorClass="stroke-primary" />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
