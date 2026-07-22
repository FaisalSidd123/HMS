import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { 
  CalendarRange, Users, Receipt, AlertTriangle, ArrowUpRight, ArrowDownRight, 
  Plus, Calendar, ShieldCheck, Heart, UserPlus, ClipboardList, ShieldAlert
} from 'lucide-react';
import { mockPatients, mockInstruments, mockOrders, mockActivities, mockStaff } from './mockData';

// Chart Colors
const AMBER = '#B45309';
const SLATE = '#64748b';
const AMBER_LIGHT = '#d97706';
const GRAY_WARM = '#cbd5e1';
const COLORS = [AMBER, AMBER_LIGHT, SLATE, GRAY_WARM];

export default function DashboardView({ setActiveTab }) {
  
  // Calculate Dashboard Metrics
  const activePatients = mockPatients.length;
  const pendingOrders = mockOrders.filter(o => o.status !== "Completed").length;
  const instrumentsNeedingCalib = mockInstruments.filter(i => i.status !== "Operational").length;

  // Chart Data: Appointment Volume (This Week)
  const apptVolumeData = [
    { day: 'Mon', appointments: 18 },
    { day: 'Tue', appointments: 24 },
    { day: 'Wed', appointments: 29 },
    { day: 'Thu', appointments: 32 },
    { day: 'Fri', appointments: 28 },
    { day: 'Sat', appointments: 15 },
    { day: 'Sun', appointments: 4 }
  ];

  // Chart Data: Appointment Types Breakdown
  const apptTypeData = [
    { name: 'Routine Exam', value: 35 },
    { name: 'Lens Fitting', value: 20 },
    { name: 'Surgery Consult', value: 15 },
    { name: 'Follow-Up Checks', value: 30 }
  ];

  // Upcoming Procedures/Surgeries (Ophthalmology focus)
  const upcomingSurgeries = [
    { patient: "Robert Chen", procedure: "Phacoemulsification (Cataract)", date: "2026-07-23 09:30 AM", doctor: "Dr. Evelyn Ross", status: "Pre-Op Prep" },
    { patient: "Arthur Pendelton", procedure: "Corneal Cross-linking (CXL)", date: "2026-07-27 11:00 AM", doctor: "Dr. Clara Vance", status: "Confirmed" }
  ];

  const handleTriggerIntake = () => {
    window.dispatchEvent(new CustomEvent('open-intake-modal'));
  };

  const handleTriggerAppt = () => {
    window.dispatchEvent(new CustomEvent('open-appointment-modal'));
  };

  const handleTriggerMaint = () => {
    window.dispatchEvent(new CustomEvent('open-maintenance-modal'));
  };

  return (
    <div className="p-6 space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <div>
          <span className="font-sans text-[12px] uppercase tracking-normal text-slate-400 font-medium block">Internal Operations</span>
          <h1 className="font-sans text-[36px] font-bold text-slate-800 mt-1 leading-normal">Dashboard Overview</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[15px] text-slate-500 font-medium leading-normal">Soho Center Ops Panel</span>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
        </div>
      </div>

      {/* 1. KPI Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        
        {/* KPI 1: Today's Appointments */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[12px] font-sans text-slate-400 font-medium leading-normal">Today's Visits</span>
              <h3 className="text-[36px] font-sans font-bold text-slate-800 mt-2 leading-none">34</h3>
            </div>
            <div className="bg-brand-accent/15 p-2 rounded-xl text-brand-accent flex items-center justify-center">
              <CalendarRange className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-[12px] font-sans text-green-600 font-medium leading-normal">
            <ArrowUpRight className="w-4 h-4" />
            <span>+12.4% vs last week</span>
          </div>
        </div>

        {/* KPI 2: Active Patients */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[12px] font-sans text-slate-400 font-medium leading-normal">Active Patients</span>
              <h3 className="text-[36px] font-sans font-bold text-slate-800 mt-2 leading-none">{activePatients}</h3>
            </div>
            <div className="bg-brand-accent/15 p-2 rounded-xl text-brand-accent flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-[12px] font-sans text-green-600 font-medium leading-normal">
            <ArrowUpRight className="w-4 h-4" />
            <span>+8.2% registered growth</span>
          </div>
        </div>

        {/* KPI 3: Pending Orders */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[12px] font-sans text-slate-400 font-medium leading-normal">Pending Orders</span>
              <h3 className="text-[36px] font-sans font-bold text-slate-800 mt-2 leading-none">{pendingOrders}</h3>
            </div>
            <div className="bg-brand-accent/15 p-2 rounded-xl text-brand-accent flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-[12px] font-sans text-slate-500 font-medium leading-normal">
            <span>In production labs</span>
          </div>
        </div>

        {/* KPI 4: Instruments Alert */}
        <div className={`bg-white border p-6 rounded-2xl shadow-sm flex flex-col justify-between ${
          instrumentsNeedingCalib > 0 ? 'border-red-200 bg-red-50/10' : 'border-slate-200'
        }`}>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[12px] font-sans text-slate-400 font-medium leading-normal">Needs Calibration</span>
              <h3 className={`text-[36px] font-sans font-bold mt-2 leading-none ${
                instrumentsNeedingCalib > 0 ? 'text-red-600' : 'text-slate-800'
              }`}>{instrumentsNeedingCalib}</h3>
            </div>
            <div className={`p-2 rounded-xl flex items-center justify-center ${
              instrumentsNeedingCalib > 0 ? 'bg-red-100 text-red-600' : 'bg-brand-accent/15 text-brand-accent'
            }`}>
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-[12px] font-sans text-red-600 font-medium leading-normal">
            <span>2 Overdue Instruments</span>
          </div>
        </div>

      </div>

      {/* 2. Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        
        {/* Left Chart: Weekly Appointment Volume */}
        <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-sans text-[24px] font-semibold text-slate-800 leading-normal">Weekly Visit Volume</h3>
              <p className="text-[12px] font-sans text-slate-400 font-medium mt-1 leading-normal">Total patients examined this week</p>
            </div>
            <span className="text-[12px] font-sans font-medium uppercase tracking-[0.5px] text-slate-400 leading-normal">July 2026</span>
          </div>
          <div className="h-72 w-full text-[13px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={apptVolumeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="appointments" fill={AMBER} radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Chart: Appointment Types Breakdown */}
        <div className="lg:col-span-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-sans text-[24px] font-semibold text-slate-800 leading-normal">Appointment Types</h3>
              <p className="text-[12px] font-sans text-slate-400 font-medium mt-1 leading-normal">Clinical reason percentages</p>
            </div>
          </div>
          <div className="h-60 w-full flex justify-center items-center text-[13px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={apptTypeData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {apptTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" iconSize={6} wrapperStyle={{ fontSize: '12px', fontWeight: '500' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 3. Recent Activity & Surgery Schedules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Upcoming Surgeries table */}
        <div className="lg:col-span-7 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm text-left flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-sans text-[24px] font-semibold text-slate-800 leading-normal">Upcoming Surgical Procedures</h3>
                <p className="text-[12px] font-sans text-slate-400 font-medium mt-1 leading-normal">Ophthalmology surgical calendar</p>
              </div>
              <button 
                onClick={() => setActiveTab('appointments')}
                className="text-[12px] font-semibold text-brand-accent hover:underline leading-normal"
              >
                Full Calendar
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[15px] border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-sans font-medium uppercase tracking-[0.5px] text-[13px]">
                    <th className="text-left pb-4">Patient</th>
                    <th className="text-left pb-4">Procedure</th>
                    <th className="text-left pb-4">Date / Time</th>
                    <th className="text-left pb-4">Surgeon</th>
                    <th className="text-right pb-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                  {upcomingSurgeries.map((s, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors duration-150 h-[64px]">
                      <td className="py-4 font-semibold text-slate-800 align-middle">{s.patient}</td>
                      <td className="py-4 text-slate-500 align-middle">{s.procedure}</td>
                      <td className="py-4 text-slate-500 font-medium align-middle">{s.date}</td>
                      <td className="py-4 text-slate-500 align-middle">{s.doctor}</td>
                      <td className="py-4 text-right align-middle">
                        <span className="px-2 py-1 rounded-full text-[12px] font-medium uppercase bg-amber-100 text-amber-800 inline-block text-center min-w-[90px]">
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Operations Quick Actions & Activity Log */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-6">
          
          {/* Quick Actions Panel */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm text-left">
            <h3 className="font-sans text-[24px] font-semibold text-slate-800 mb-6 leading-normal">Operations Actions</h3>
            <div className="grid grid-cols-3 gap-3">
              <button 
                onClick={handleTriggerAppt}
                className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-100 hover:border-brand-accent/50 hover:bg-brand-accent/5 transition-all duration-200 group"
              >
                <div className="bg-brand-accent/15 group-hover:bg-brand-accent text-brand-accent group-hover:text-white p-2.5 rounded-xl transition-colors duration-200 mb-2 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <span className="text-[12px] font-sans font-medium text-slate-600 leading-normal">New Appt</span>
              </button>
              <button 
                onClick={handleTriggerIntake}
                className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-100 hover:border-brand-accent/50 hover:bg-brand-accent/5 transition-all duration-200 group"
              >
                <div className="bg-brand-accent/15 group-hover:bg-brand-accent text-brand-accent group-hover:text-white p-2.5 rounded-xl transition-colors duration-200 mb-2 flex items-center justify-center">
                  <UserPlus className="w-5 h-5" />
                </div>
                <span className="text-[12px] font-sans font-medium text-slate-600 leading-normal">New Patient</span>
              </button>
              <button 
                onClick={handleTriggerMaint}
                className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-100 hover:border-brand-accent/50 hover:bg-brand-accent/5 transition-all duration-200 group"
              >
                <div className="bg-brand-accent/15 group-hover:bg-brand-accent text-brand-accent group-hover:text-white p-2.5 rounded-xl transition-colors duration-200 mb-2 flex items-center justify-center">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <span className="text-[12px] font-sans font-medium text-slate-600 leading-normal">Log Service</span>
              </button>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm text-left">
            <h3 className="font-sans text-[24px] font-semibold text-slate-800 mb-6 leading-normal">Operations Log</h3>
            <div className="space-y-4">
              {mockActivities.map((act) => (
                <div key={act.id} className="flex gap-3 text-[15px] leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2.5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-slate-600 font-sans text-[15px] font-normal leading-normal">{act.message}</p>
                    <span className="text-[12px] text-slate-400 font-medium block mt-1 leading-normal">{act.time} • {act.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
