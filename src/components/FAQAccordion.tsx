import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "What services do you offer?",
      answer: "I specialize in data analysis, reporting dashboard creation (Power BI & Excel), data cleaning and preprocessing with Python (Pandas, NumPy), basic machine learning modeling, and database querying (SQL)."
    },
    {
      question: "What is your data analysis workflow?",
      answer: "My workflow starts with clarifying objectives, followed by data extraction and ingestion (SQL/CSVs), detailed data cleaning and processing (Python), exploratory data analysis (EDA) to find trends, and building interactive, user-friendly reports (Power BI) with actionable business insights."
    },
    {
      question: "How do you handle project timelines?",
      answer: "I define milestones early, break down large pipelines into modular components, write clean version-controlled code, and maintain constant updates. I prioritize meeting delivery targets while ensuring data reliability and model validation."
    },
    {
      question: "Can you collaborate with cross-functional teams?",
      answer: "Absolutely! I have strong soft skills and team collaboration experience, enabling me to work alongside product managers, designers, and software engineers to turn analytical findings into business operations."
    },
    {
      question: "What tools and software do you work with?",
      answer: "My core stack includes Python, SQL, MS Excel (advanced formulas & charts), Power BI (DAX & interactive reports), and standard project management environments. I am also constantly learning new tools in modern cloud warehouses (like Snowflake/BigQuery)."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full space-y-4 text-left">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div 
            key={idx}
            className="bg-[#161718] border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/10"
          >
            <button
              onClick={() => toggleFAQ(idx)}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 font-headline-lg font-semibold text-sm sm:text-base text-on-surface hover:text-primary transition-colors cursor-pointer text-left"
            >
              <span>{faq.question}</span>
              <ChevronDown 
                className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
              />
            </button>
            
            {/* Answer container with smooth height transitions */}
            <div 
              className={`transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-40 border-t border-white/5 opacity-100 py-4 px-6' : 'max-h-0 opacity-0 pointer-events-none'
              }`}
            >
              <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
