export interface Project {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  techStack: string[];
  summary: string;
  imageAlt: string;
  imageUrl: string;
  difficultyColor: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: {
    problem: string;
    methodology: string;
    results: string;
    metrics: string[];
  };
}

export const projectsData: Project[] = [
  {
    id: "sales-dashboard",
    title: "Sales Performance Analysis Dashboard",
    level: "Intermediate",
    techStack: ["Power BI", "Microsoft Excel", "SQL", "Data Viz"],
    summary: "Developed an interactive sales analysis dashboard to track and visualize business performance, sales trends, customer behavior, and product profitability.",
    imageAlt: "Interactive sales performance dashboard visual showing growth trends.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiivPwXh7jdBVMJmUxWz2F7_CdsksPkX3LA7unud7FpYhYxBTSMebOmfSc4CdlQD9JRRXKWR8m54Msu7o0mLSxyZbV7GTc5pujtj2QsGJjTUEF2ds2pd8XmsNbE_IFkvM3XmxkSdyEPvQRH2DseoE1BsexCP32dfE8xsAL23_1cthLXVSk4ARfP4HE92j2PdQ3wpLunwhGKJFnKbvgW8hkIfP8PS0i3ODKqbdFOuZwywmJopvK3IkymSHjRrt-_mtj46_ioP7c3Jw",
    difficultyColor: "text-primary border-primary/30 bg-primary/10",
    githubUrl: "https://github.com/keerthana-j-322039327/sales-data-analysis",
    caseStudy: {
      problem: "Business managers and stakeholders lacked an interactive, real-time method to track sales trends, customer behavior, regional performance, and product profitability across raw transactional records.",
      methodology: "Collected and cleaned raw sales data using Excel. Performed data preprocessing and schema transformation. Structured database records and created interactive dashboards and visualizations in Power BI. Monitored key KPIs (total sales, profit, customer count, monthly growth) using charts, slicers, and filters for dynamic reporting.",
      results: "Improved understanding of business performance through visual analytics and generated actionable insights for better decision-making.",
      metrics: ["Sales trend analysis by month and year", "Region-wise profit comparison", "Top-selling products analytics", "Customer purchase insights"]
    }
  },
  {
    id: "personal-portfolio",
    title: "Responsive Personal Portfolio Website",
    level: "Beginner",
    techStack: ["HTML5", "CSS3", "VS Code", "GitHub"],
    summary: "Developed a responsive personal portfolio website using HTML and CSS to showcase profile details, skills, projects, certifications, and contact info.",
    imageAlt: "Responsive personal portfolio website showcased across multiple dev screens.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwsFXQLtkfXPzZAjMJZGXXWT-KRzvNGBvO0suT6J0XQSZWpiAjTztavSgCfD0YlSdlbDJyhAgHPEZWa1fqR_hPnmAyfWYsN1fBl_dTbAsAi9wx6APFzt8JrLyoU5KuDxyQAv9bOAcEziYiZXgkjqz10grIknTquVydKQ--LAX-YuVdyROqSdvLI0kpyst_XQNZBCwEtawWa-kD4lCrMOjATuXWrjQVa_ImhobxWzNw_QSEAWuAcz_tEURu0aWg8ywOQ2WlOUP2Ee0",
    difficultyColor: "text-secondary border-secondary/30 bg-secondary/10",
    githubUrl: "https://github.com/keerthana-j-322039327/personal-portfolio",
    caseStudy: {
      problem: "Needed to showcase professional skills, certifications, and profile details on a clean, modern user interface. The layout had to be fully responsive for mobile, tablet, and desktop viewports while keeping webpage structure lightweight.",
      methodology: "Designed the webpage structure using semantic HTML5. Styled components and created responsive layouts using CSS3 Flexbox and Grid. Added CSS animations, transition hooks, and hover effects to improve user engagement.",
      results: "Built a responsive personal portfolio website using HTML and CSS with modern UI design, responsive layouts, and interactive styling to showcase skills, projects, and certifications.",
      metrics: ["Responsive web design (mobile, tablet, desktop)", "Navigation bar with smooth section alignment", "Stylish UI using CSS animations & hover effects"]
    }
  }
];
