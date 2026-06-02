import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ZAxis } from 'recharts';
import { Download, PlayCircle } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { datasetsData } from '../data/datasets';
import type { Dataset } from '../data/datasets';

export const DataLab: React.FC = () => {
  const [activeDatasetId, setActiveDatasetId] = useState('sales');
  const [activeDataset, setActiveDataset] = useState<Dataset>(datasetsData[0]);
  const [timeRange, setTimeRange] = useState<'1W' | '1M' | '1Y'>('1W');
  
  // Real-time SQL Pipeline State
  const [currentQuery, setCurrentQuery] = useState<string>('SELECT SUM(sales) FROM store_sales WHERE region = \'South\';');
  const [currentLatency, setCurrentLatency] = useState<number>(12.4);
  const [currentRows, setCurrentRows] = useState<string>('1,450 rows parsed');
  const [latencyHistory, setLatencyHistory] = useState<{ time: string; latency: number }[]>([]);
  const [livePulse, setLivePulse] = useState(false);

  useEffect(() => {
    const selected = datasetsData.find(d => d.id === activeDatasetId);
    if (selected) {
      setActiveDataset(selected);
    }
  }, [activeDatasetId]);

  // Live SQL query pipeline simulation loop
  useEffect(() => {
    const mockQueries = [
      { q: "SELECT SUM(profit) FROM store_sales WHERE category = 'Technology';", r: "800 records parsed" },
      { q: "SELECT AVG(order_value) FROM transactions WHERE channel = 'Online';", r: "1,200 records parsed" },
      { q: "SELECT COUNT(DISTINCT customer_id) FROM customer_demographics;", r: "3,500 records parsed" },
      { q: "SELECT SUM(page_views) FROM visitor_logs WHERE section = 'Portfolio';", r: "580 records parsed" },
      { q: "SELECT AVG(duration_seconds) FROM user_sessions WHERE device = 'Mobile';", r: "1,100 records parsed" },
      { q: "SELECT region, SUM(sales) FROM regional_transactions GROUP BY region;", r: "5 records parsed" },
      { q: "SELECT count(*) FROM sales_records WHERE order_date >= '2026-01-01';", r: "18,200 records parsed" }
    ];

    const cyclePipeline = () => {
      const idx = Math.floor(Math.random() * mockQueries.length);
      const latency = parseFloat((5 + Math.random() * 25).toFixed(1));
      
      setCurrentQuery(mockQueries[idx].q);
      setCurrentLatency(latency);
      setCurrentRows(mockQueries[idx].r);
      setLivePulse(true);
      setTimeout(() => setLivePulse(false), 500);

      const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setPriceHistory(prev => {
        const next = [...prev, { time: timeLabel, latency }];
        if (next.length > 10) next.shift(); // Keep last 10 ticks
        return next;
      });
    };

    // Keep helper hook signature matching Recharts mapping
    const setPriceHistory = (fn: (prev: { time: string; latency: number }[]) => { time: string; latency: number }[]) => {
      setLatencyHistory(prev => fn(prev));
    };

    cyclePipeline();
    const interval = setInterval(cyclePipeline, 4000);
    return () => clearInterval(interval);
  }, []);

  // CSV Downloader
  const downloadCSV = () => {
    const headers = ['Label/Category', 'Index Value', 'Volume Value', 'Group Category'];
    const rows = activeDataset.historyData.map((hist, idx) => {
      const vol = activeDataset.volumeData[idx] || { name: 'N/A', value: 0 };
      const risk = activeDataset.riskData[idx] || { name: 'N/A', returnVal: 0, category: 'N/A' };
      return [hist.name, hist.value, vol.value, risk.category];
    });

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeDataset.id}_dashboard_data.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadPNG = () => {
    alert("Triggering SVG canvas capture. In production, this compiles the active DOM chart node to a downloadable PNG file via html2canvas.");
  };

  // Custom tooltips
  const CustomLineTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface-container-high/90 backdrop-blur-md border border-outline-variant px-3.5 py-2.5 rounded-lg shadow-xl text-left">
          <p className="font-label-mono text-[10px] text-on-surface-variant mb-1">{payload[0].payload.name}</p>
          <p className="font-body-md text-sm text-primary font-bold">
            Value: {payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomScatterTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-surface-container-high/90 backdrop-blur-md border border-outline-variant px-3.5 py-2.5 rounded-lg shadow-xl text-left">
          <p className="font-headline-lg text-xs text-on-surface font-bold mb-1">{data.name}</p>
          <p className="text-[10px] text-on-surface-variant font-label-mono">Category: {data.category}</p>
          <div className="h-px bg-white/10 my-1.5"></div>
          <p className="font-label-sm text-xs text-primary">KPI Rating: {data.returnVal}%</p>
          <p className="font-label-sm text-xs text-secondary mt-0.5">Interaction Weight: {data.risk}/100</p>
          <p className="font-label-sm text-xs text-on-surface-variant mt-0.5">Records Parsed: {data.size}K</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full relative z-10 text-left flex flex-col space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
        <div>
          <span className="font-label-mono text-xs uppercase tracking-widest text-primary font-bold">Interactive Sandbox</span>
          <h2 className="font-display-lg text-3xl sm:text-4xl text-on-surface mt-2 mb-3">Data Lab Workspace</h2>
          <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-xl">
            An interactive sandboxed BI workstation presenting linked indicators and raw data exports.
          </p>
        </div>
        
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Status Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-outline-variant bg-[#161718]/80 backdrop-blur-md text-xs">
            <span className={`w-2 h-2 rounded-full bg-secondary ${livePulse ? 'scale-150 animate-ping' : ''} transition-all duration-300`}></span>
            <span className="text-secondary font-label-mono uppercase tracking-wider font-semibold">Live Query Engine Active</span>
          </div>

          {/* Dataset Selector */}
          <select 
            value={activeDatasetId}
            onChange={(e) => setActiveDatasetId(e.target.value)}
            className="bg-surface-container-high/60 backdrop-blur-md border border-outline-variant/60 text-on-surface text-xs font-semibold rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
          >
            {datasetsData.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          {/* Export Controls */}
          <button 
            onClick={downloadCSV}
            title="Export Dataset as CSV"
            className="p-2 rounded-lg bg-surface-container/50 backdrop-blur-md border border-outline-variant/50 hover:bg-surface-container-high/50 transition-colors text-on-surface cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>
          <button 
            onClick={downloadPNG}
            title="Export Chart as PNG"
            className="p-2 rounded-lg bg-surface-container/50 backdrop-blur-md border border-outline-variant/50 hover:bg-surface-container-high/50 transition-colors text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm block">image</span>
          </button>
        </div>
      </div>

      {/* Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart (Line Plot) - Spans 2 Columns */}
        <GlassCard className="lg:col-span-2 flex flex-col justify-between h-[450px] border-white/10 p-6 text-left">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-label-sm text-xs text-on-surface-variant uppercase tracking-widest">{activeDataset.name} Index</h2>
              <div className="font-display-lg text-2xl md:text-3xl text-on-surface mt-1 flex items-center gap-2 font-bold">
                {activeDataset.growth}
                <span className="text-sm font-body-md inline-flex items-center text-secondary">
                  ▲ Upward Trend
                </span>
              </div>
            </div>
            {/* Time controls */}
            <div className="flex gap-1.5 select-none bg-surface-container/50 p-1 rounded-lg border border-white/5">
              {(['1W', '1M', '1Y'] as const).map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 rounded-md text-[10px] font-label-mono transition-all cursor-pointer ${timeRange === range ? 'bg-primary-container text-on-primary-container font-bold' : 'text-on-surface-variant hover:text-on-surface'}`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Chart Wrapper */}
          <div className="flex-grow w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeDataset.historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a35" opacity={0.3} />
                <XAxis dataKey="name" stroke="#c6c5d7" fontSize={10} tickLine={false} />
                <YAxis stroke="#c6c5d7" fontSize={10} tickLine={false} width={40} />
                <Tooltip content={<CustomLineTooltip />} cursor={{ stroke: 'rgba(145, 75, 241, 0.2)', strokeWidth: 1 }} />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#c08cff" 
                  strokeWidth={2}
                  dot={{ r: 4, stroke: '#914bf1', strokeWidth: 1, fill: '#161718' }}
                  activeDot={{ r: 6, stroke: '#c08cff', strokeWidth: 2, fill: '#914bf1' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Side panel statistics */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          
          {/* Volume Profile (Bar Chart) */}
          <GlassCard className="flex-grow flex flex-col justify-between h-[213px] border-white/10 p-5 text-left">
            <h2 className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest mb-4">Volume Frequency Map</h2>
            <div className="w-full h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activeDataset.volumeData}>
                  <XAxis dataKey="name" stroke="#908fa0" fontSize={9} tickLine={false} />
                  <Tooltip cursor={{ fill: 'rgba(145, 75, 241, 0.1)' }} />
                  <Bar 
                    dataKey="value" 
                    fill="url(#barGrad)" 
                    radius={[4, 4, 0, 0]}
                  />
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#914bf1" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#914bf1" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Risk Allocation (Scatter / Bubble Plot) */}
          <GlassCard className="flex-grow flex flex-col justify-between h-[213px] border-white/10 p-5 text-left">
            <h2 className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest mb-4">Risk / Reward Vector</h2>
            <div className="w-full h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: -25 }}>
                  <XAxis type="number" dataKey="risk" name="risk" stroke="#908fa0" fontSize={8} unit="%" />
                  <YAxis type="number" dataKey="returnVal" name="return" stroke="#908fa0" fontSize={8} unit="%" />
                  <ZAxis type="number" dataKey="size" range={[60, 300]} />
                  <Tooltip content={<CustomScatterTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Assets" data={activeDataset.riskData} fill="#ffb955" shape="circle" fillOpacity={0.6} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* SQL Execution Log Sparkline monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        
        {/* Real-time Query String Logger */}
        <GlassCard className="lg:col-span-1 border-white/10 flex flex-col justify-between p-5 min-h-[160px]">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-mono text-[10px] text-on-surface-variant uppercase tracking-widest">Active SQL Execution Log</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
            </div>
            
            {/* Visual SQL Syntax Block */}
            <pre className="p-3 bg-[#101112] rounded-xl border border-white/5 font-label-mono text-[10px] text-[#4ce086] overflow-x-auto select-all leading-normal whitespace-pre-wrap mt-2 min-h-[50px]">
              {currentQuery}
            </pre>
          </div>
          
          <div className="flex items-center justify-between text-on-surface-variant text-[9px] font-label-mono pt-3 border-t border-white/5 mt-3">
            <span className="flex items-center gap-1"><PlayCircle className="w-3.5 h-3.5 text-primary" /> Status: 200 OK</span>
            <span>{currentRows}</span>
          </div>
        </GlassCard>

        {/* Live Sparkline Chart for latency */}
        <GlassCard className="lg:col-span-2 border-white/10 flex flex-col justify-between p-5 min-h-[160px]">
          <div className="flex justify-between items-center mb-2">
            <span className="font-label-mono text-[10px] text-on-surface-variant uppercase tracking-widest">SQL Latency Monitor</span>
            <span className="font-label-mono text-[10px] text-secondary font-bold">Latency: {currentLatency} ms</span>
          </div>
          
          <div className="w-full h-[70px]">
            {latencyHistory.length > 1 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={latencyHistory}>
                  <Tooltip labelClassName="text-background" />
                  <Line 
                    type="monotone" 
                    dataKey="latency" 
                    stroke="#914bf1" 
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-on-surface-variant font-label-mono">
                Running mock compiler telemetry...
              </div>
            )}
          </div>
          
          <div className="text-[9px] text-on-surface-variant/70 font-label-mono flex justify-between border-t border-white/5 pt-2 mt-2">
            <span>Aggregated query logs: {latencyHistory.length}/10 ticks</span>
            <span>Latency Range: {latencyHistory.length > 0 ? `${Math.min(...latencyHistory.map(h => h.latency))}ms - ${Math.max(...latencyHistory.map(h => h.latency))}ms` : 'N/A'}</span>
          </div>
        </GlassCard>
      </div>

    </div>
  );
};
