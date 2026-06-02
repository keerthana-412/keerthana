export interface ChartDataPoint {
  name: string; // date or category label
  value?: number;
  secondaryVal?: number;
  volume?: number;
  risk?: number;
  returnVal?: number;
  size?: number;
  category?: string;
}

export interface Dataset {
  id: string;
  name: string;
  growth: string;
  trend: 'up' | 'down';
  historyData: ChartDataPoint[];
  volumeData: ChartDataPoint[];
  riskData: ChartDataPoint[];
}

export const datasetsData: Dataset[] = [
  {
    id: "sales",
    name: "Sales Performance Metrics",
    growth: "+15.2%",
    trend: "up",
    historyData: [
      { name: "Jan", value: 12000 },
      { name: "Feb", value: 14500 },
      { name: "Mar", value: 13900 },
      { name: "Apr", value: 16100 },
      { name: "May", value: 18200 },
      { name: "Jun", value: 21500 },
      { name: "Jul", value: 19800 }
    ],
    volumeData: [
      { name: "South Region", value: 45 },
      { name: "North Region", value: 38 },
      { name: "East Region", value: 52 },
      { name: "West Region", value: 29 },
      { name: "Central Region", value: 33 }
    ],
    riskData: [
      { name: "Technology", risk: 25, returnVal: 65, size: 800, category: "Premium Products" },
      { name: "Office Supplies", risk: 10, returnVal: 35, size: 1200, category: "Bulk Items" },
      { name: "Furniture Sales", risk: 40, returnVal: 48, size: 500, category: "Large Shipping" },
      { name: "Apparel Sales", risk: 18, returnVal: 28, size: 600, category: "Direct Fashion" },
      { name: "Kitchenware Suite", risk: 15, returnVal: 30, size: 400, category: "Home Utility" }
    ]
  },
  {
    id: "portfolio-traffic",
    name: "Portfolio Traffic Analytics",
    growth: "+32.8%",
    trend: "up",
    historyData: [
      { name: "Week 1", value: 120 },
      { name: "Week 2", value: 185 },
      { name: "Week 3", value: 240 },
      { name: "Week 4", value: 310 },
      { name: "Week 5", value: 420 },
      { name: "Week 6", value: 580 },
      { name: "Week 7", value: 650 }
    ],
    volumeData: [
      { name: "Home Section", value: 650 },
      { name: "Portfolio Tab", value: 580 },
      { name: "Tools Grid", value: 420 },
      { name: "Experience", value: 310 },
      { name: "Data Lab", value: 480 },
      { name: "Contact Hub", value: 220 }
    ],
    riskData: [
      { name: "Desktop Users", risk: 12, returnVal: 55, size: 850, category: "Large Screens" },
      { name: "Tablet Users", risk: 8, returnVal: 28, size: 300, category: "Medium Viewports" },
      { name: "Mobile Users", risk: 22, returnVal: 72, size: 1100, category: "Responsive Flex" },
      { name: "GitHub Referrals", risk: 5, returnVal: 45, size: 400, category: "Dev Traffic" },
      { name: "LinkedIn Clicks", risk: 4, returnVal: 60, size: 950, category: "Professional Traffic" }
    ]
  }
];
