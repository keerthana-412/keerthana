import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

interface TimelineItem {
  title: string;
  institution: string;
  duration: string;
  metrics: string;
  details: string;
}

export const Timeline: React.FC = () => {
  const education: TimelineItem[] = [
    {
      title: "B.Sc. Information Technology",
      institution: "Rathinam College of Arts & Science, Coimbatore",
      duration: "2023 - 2026",
      metrics: "Academic CGPA: 8.32 / 10",
      details: "Specialized in Python programming, relational database queries (SQL), statistics, and corporate office automation suites."
    },
    {
      title: "Higher Secondary Course (HSC)",
      institution: "Velammal Matric Hr Sec School, Surandai",
      duration: "2022 - 2023",
      metrics: "Percentage Obtained: 87.5%",
      details: "Core subjects in Mathematics, Physics, Chemistry, and Computer Science."
    },
    {
      title: "Secondary School Leaving Certificate (SSLC)",
      institution: "Velammal Matric Hr Sec School, Surandai",
      duration: "2020 - 2021",
      metrics: "Percentage Obtained: 95.8%",
      details: "Completed school curriculum with distinction in Science and Mathematics."
    }
  ];

  return (
    <div className="w-full text-left space-y-8">
      {/* Section Header */}
      <div>
        <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">Academic Journey</span>
        <h2 className="font-display-lg text-3xl sm:text-4xl text-on-surface mt-2 mb-3">
          Education &amp; Experience Timeline
        </h2>
        <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-xl">
          A summary of my academic history, milestones, and courses in Information Technology and Analytics.
        </p>
      </div>

      {/* Timeline List */}
      <div className="relative border-l border-white/5 ml-4 pl-6 sm:pl-8 space-y-8 py-2">
        {education.map((item, idx) => (
          <div key={idx} className="relative">
            {/* Timeline node dot */}
            <div className="absolute -left-[35px] sm:-left-[43px] top-1 w-6 h-6 rounded-full bg-[#161718] border-2 border-primary flex items-center justify-center shadow-lg">
              <GraduationCap className="w-3 h-3 text-primary" />
            </div>

            <div className="space-y-2 bg-[#161718] border border-white/5 rounded-2xl p-5 md:p-6 hover:border-primary/20 transition-all">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1.5">
                <div>
                  <h3 className="font-headline-lg font-bold text-sm sm:text-base text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant/80 font-medium">
                    {item.institution}
                  </p>
                </div>
                
                {/* Year Badge */}
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary font-label-mono text-[10px] w-fit font-bold">
                  <Calendar className="w-3 h-3" />
                  {item.duration}
                </span>
              </div>
              
              <div className="flex items-center gap-1.5 text-secondary font-label-mono text-[10px] font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                {item.metrics}
              </div>
              
              <p className="font-body-md text-xs sm:text-sm text-on-surface-variant/80 leading-relaxed pt-1.5">
                {item.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
