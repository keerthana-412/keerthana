import React from 'react';

interface Testimonial {
  name: string;
  role: string;
  comment: string;
}

export const TestimonialSlider: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: "Prof. Sridhar M.",
      role: "Academic Advisor, Rathinam College",
      comment: "Keerthana displays exceptional analytical clarity. Her work on Python-based data cleaning pipelines is thorough and consistently yields highly accurate results."
    },
    {
      name: "Vijay Kumar",
      role: "Project Mentor, Coimbatore Tech Labs",
      comment: "Keerthana built a Sales Data Analysis dashboard that simplified our forecasting. Her command of SQL and Power BI modeling is top-tier for an entry-level analyst."
    },
    {
      name: "Anjali Sharma",
      role: "Data Science Lead",
      comment: "Working with Keerthana was excellent. She translated raw Excel spreadsheets into a dynamic, structured Power BI report with impressive attention to detail."
    },
    {
      name: "Rajesh S.",
      role: "Operations Manager",
      comment: "Keerthana's road accident analysis dashboard provided us with immediately actionable findings regarding safety bottlenecks. Outstanding visualization skills."
    }
  ];

  return (
    <div className="w-full relative overflow-hidden py-4 select-none">
      {/* Testimonials horizontal scroll wrapper */}
      <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x snap-mandatory">
        {testimonials.map((t, idx) => (
          <div 
            key={idx}
            className="snap-center shrink-0 w-[280px] sm:w-[320px] bg-[#161718] border border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-primary/20 transition-all text-left shadow-lg"
          >
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant italic leading-relaxed mb-6">
              "{t.comment}"
            </p>
            <div>
              <div className="h-px bg-white/5 my-3"></div>
              <h4 className="font-headline-lg font-bold text-sm text-on-surface">
                {t.name}
              </h4>
              <p className="font-label-sm text-[10px] text-primary tracking-wider uppercase mt-0.5">
                {t.role}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Scroll Tip Indicator */}
      <div className="flex justify-center gap-1.5 mt-2 opacity-30 text-[10px] font-label-mono text-on-surface-variant">
        <span>← Swipe to explore testimonials →</span>
      </div>
    </div>
  );
};
