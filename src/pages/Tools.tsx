import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { Database, Terminal, BarChart2, FileSpreadsheet, Cpu, MessageSquare } from 'lucide-react';

interface ToolItem {
  name: string;
  category: string;
  description: string;
  icon: React.ReactNode;
}

export const Tools: React.FC = () => {
  const tools: ToolItem[] = [
    {
      name: "Python",
      category: "Pandas & NumPy",
      description: "Data manipulation, automated cleaning scripts, statistical analysis, and machine learning model preprocessing.",
      icon: <Terminal className="w-5 h-5 text-primary" />
    },
    {
      name: "SQL",
      category: "Database Querying",
      description: "Writing optimized queries, utilizing JOINs, subqueries, and window functions to aggregate datasets.",
      icon: <Database className="w-5 h-5 text-primary" />
    },
    {
      name: "Power BI",
      category: "BI & Modeling",
      description: "Building interactive corporate dashboards, writing DAX expressions, and modeling data connections.",
      icon: <BarChart2 className="w-5 h-5 text-primary" />
    },
    {
      name: "MS Excel",
      category: "Data Analysis Suite",
      description: "Utilizing pivot tables, VLOOKUP/XLOOKUP formulas, Power Query pipelines, and forecasting sheets.",
      icon: <FileSpreadsheet className="w-5 h-5 text-primary" />
    },
    {
      name: "ML Algorithms",
      category: "Basics of ML",
      description: "Familiarity with foundational supervised learning algorithms (Linear Regression, Decision Trees, Classification).",
      icon: <Cpu className="w-5 h-5 text-primary" />
    },
    {
      name: "Data Storytelling",
      category: "Business Insight",
      description: "Fusing technical reports with simple business strategies, communicating metrics to stakeholders.",
      icon: <MessageSquare className="w-5 h-5 text-primary" />
    }
  ];

  return (
    <div className="w-full text-left space-y-8">
      {/* Section Header */}
      <div>
        <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">Toolbox</span>
        <h2 className="font-display-lg text-3xl sm:text-4xl text-on-surface mt-2 mb-3">
          Top-Tier Tools for Exceptional Results
        </h2>
        <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-xl">
          Leveraging modern database, visualization, and scripting frameworks to transform raw figures into actionable insights.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map((t, idx) => (
          <GlassCard 
            key={idx}
            hoverEffect
            className="p-5 flex gap-4 items-start bg-[#161718] border-white/5 glow-border hover:border-primary/30"
          >
            {/* Tool Icon */}
            <div className="p-3 bg-surface-container rounded-xl shrink-0">
              {t.icon}
            </div>
            
            {/* Tool Details */}
            <div className="space-y-1">
              <h3 className="font-headline-lg font-bold text-sm sm:text-base text-on-surface">
                {t.name}
              </h3>
              <p className="font-label-mono text-[10px] text-primary tracking-wider uppercase">
                {t.category}
              </p>
              <p className="font-body-md text-xs text-on-surface-variant/80 leading-relaxed pt-1.5">
                {t.description}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
