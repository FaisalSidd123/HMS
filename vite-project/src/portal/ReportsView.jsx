import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, Cell
} from 'recharts';
import {
  BarChart3, Calendar, Download, RefreshCw, FileSpreadsheet, ArrowUpRight
} from 'lucide-react';
import { mockBranches } from './mockData';
import { AnimatePresence } from 'framer-motion';

// Chart Colors
const AMBER = '#B45309';
const SLATE = '#64748b';
const AMBER_LIGHT = '#d97706';
const GRAY_WARM = '#cbd5e1';
const COLORS = [AMBER, AMBER_LIGHT, SLATE, GRAY_WARM];

export default function ReportsView() {
  const [dateRange, setDateRange] = useState("30"); // "7", "30", "180"
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // Mock patient registration growth over time
  const patientGrowthData = [
    { label: 'Jan', patients: 120 },
    { label: 'Feb', patients: 145 },
    { label: 'Mar', patients: 180 },
    { label: 'Apr', patients: 210 },
    { label: 'May', patients: 248 },
    { label: 'Jun', patients: 310 },
    { label: 'Jul', patients: 345 }
  ];

  // Mock lens types utilization
  const lensUtilizationData = [
    { name: 'Blue-Light Shield', count: 145 },
    { name: 'Precision Core', count: 120 },
    { name: 'Solar Amber', count: 85 },
    { name: 'Hydra Contacts', count: 210 }
  ];

  // Revenue by branch from mockBranches
  const branchRevenueData = mockBranches.map((b, i) => ({
    name: b.name.split(" ")[0],
    revenue: b.appointmentsToday * 180 // average consult rate
  }));

  const handleExport = () => {
    setIsExporting(true);
    setExportSuccess(false);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="p-6 space-y-6 text-left">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Clinic Analytics</span>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-800 mt-1">Reports & Performance</h1>
        </div>

        {/* Controls: Date Picker & Export */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-200/60 p-1 rounded-xl flex border border-slate-200">
            <button
              onClick={() => setDateRange("7")}
              className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase tracking-wider transition-all ${dateRange === "7" ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setDateRange("30")}
              className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase tracking-wider transition-all ${dateRange === "30" ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              30 Days
            </button>
            <button
              onClick={() => setDateRange("180")}
              className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase tracking-wider transition-all ${dateRange === "180" ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              6 Months
            </button>
          </div>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
          >
            {isExporting ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{isExporting ? "Exporting..." : "Export Dataset"}</span>
          </button>
        </div>
      </div>

      {/* Export Success Toast notification banner */}
      <AnimatePresence>
        {exportSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-green-50 border border-green-200 p-4 rounded-xl flex items-center gap-3 text-xs text-green-800 font-sans shadow-sm"
          >
            <FileSpreadsheet className="w-5 h-5 text-green-600 shrink-0" />
            <div>
              <span className="font-bold">Export Complete</span>
              <p className="text-[10px] text-green-700 mt-0.5">HIPAA compliant Excel spreadsheet downloaded successfully.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid: 3 main report charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Chart 1: Patient Growth (Line Chart) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <h3 className="font-serif text-sm font-bold text-slate-800 mb-6">Patient Registrations Growth</h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={patientGrowthData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="patients" stroke={AMBER} strokeWidth={2.5} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Revenue by Branch (Bar Chart) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <h3 className="font-serif text-sm font-bold text-slate-800 mb-6">Revenue Estimate by Branch</h3>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchRevenueData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  formatter={(value) => `$${value}`}
                />
                <Bar dataKey="revenue" fill={AMBER_LIGHT} radius={[4, 4, 0, 0]} barSize={32}>
                  {branchRevenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Most Prescribed Lens Types (Full-width Bar Chart) */}
        <div className="lg:col-span-12 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <h3 className="font-serif text-sm font-bold text-slate-800 mb-6">Lens Prescription Frequencies</h3>
          <div className="h-60 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lensUtilizationData} layout="vertical" margin={{ top: 5, right: 10, left: 30, bottom: 0 }}>
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="count" fill={AMBER} radius={[0, 4, 4, 0]} barSize={24}>
                  {lensUtilizationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
