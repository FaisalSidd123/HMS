import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserCheck, ShieldCheck, MapPin, Sparkles, BookOpen, Clock, X, ChevronRight, Search 
} from 'lucide-react';
import { mockStaff } from './mockData';

export default function StaffView() {
  const [staff, setStaff] = useState(mockStaff);
  const [selectedStaffId, setSelectedStaffId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusBadge = (status) => {
    switch (status) {
      case "Available":
        return <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Available</span>;
      case "In Session":
        return <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase animate-pulse">In Session</span>;
      default:
        return <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Off Duty</span>;
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case "Ophthalmologist":
        return <span className="bg-slate-900 text-slate-100 px-2 py-0.5 rounded-md text-[8.5px] font-bold uppercase tracking-wider">Ophthalmologist</span>;
      case "Optometrist":
        return <span className="bg-brand-dark text-brand-base px-2 py-0.5 rounded-md text-[8.5px] font-bold uppercase tracking-wider">Optometrist</span>;
      case "Ophthalmic Tech":
        return <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded-md text-[8.5px] font-bold uppercase tracking-wider">Tech Support</span>;
      default:
        return <span className="bg-slate-50 text-slate-500 border border-slate-100 px-2 py-0.5 rounded-md text-[8.5px] font-bold uppercase tracking-wider">Coordination</span>;
    }
  };

  const filteredStaff = staff.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeStaffMember = staff.find(s => s.id === selectedStaffId);

  // Mock schedule times for detail view
  const mockSchedule = [
    { time: "09:00 AM - 10:00 AM", status: "Booked", type: "Clinical Examination" },
    { time: "10:30 AM - 12:00 PM", status: "Booked", type: "Surgery Preparation" },
    { time: "01:00 PM - 02:00 PM", status: "Available", type: "Walk-in Fittings" },
    { time: "02:30 PM - 04:30 PM", status: "Booked", type: "Ocular Follow-up" }
  ];

  return (
    <div className="p-6 relative min-h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 text-left">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Medical Personnel</span>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-800 mt-1">Staff & Physicians Directory</h1>
        </div>
      </div>

      {/* Search bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex items-center">
        <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search by physician name or clinical role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-xs focus:outline-none text-slate-700 w-full"
          />
        </div>
      </div>

      {/* Grid of Staff Card Boards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 items-start">
        {filteredStaff.map((member) => (
          <div 
            key={member.id}
            onClick={() => setSelectedStaffId(member.id)}
            className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between h-56 cursor-pointer relative group text-left"
          >
            {/* Top row */}
            <div>
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-right space-y-1">
                  <span className="text-[9px] font-sans font-bold text-slate-400 uppercase tracking-widest">{member.id}</span>
                  <div>{getStatusBadge(member.status)}</div>
                </div>
              </div>

              {/* Physician Names */}
              <div className="mt-4">
                <h3 className="font-serif text-base font-bold text-slate-800">{member.name}</h3>
                <div className="flex items-center gap-1 text-slate-500 font-sans text-xxs font-semibold mt-1">
                  <MapPin className="w-3 h-3 text-brand-accent" />
                  <span>{member.branch}</span>
                </div>
              </div>
            </div>

            {/* Specialization Tags Row */}
            <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
              <div className="flex flex-wrap gap-1 max-w-[80%]">
                {member.spec.slice(0, 1).map((s, idx) => (
                  <span key={idx} className="bg-slate-50 text-slate-500 border border-slate-200/50 px-2 py-0.5 rounded text-[8.5px] font-semibold">
                    {s}
                  </span>
                ))}
                {member.spec.length > 1 && (
                  <span className="bg-slate-50 text-slate-400 border border-slate-200/50 px-1.5 py-0.5 rounded text-[8px] font-bold">
                    +{member.spec.length - 1}
                  </span>
                )}
              </div>
              
              {/* Role badge */}
              <div>
                {getRoleBadge(member.role)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Staff Detail Drawer */}
      <AnimatePresence>
        {activeStaffMember && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStaffId(null)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-[420px] max-w-full bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col text-left"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                    <img src={activeStaffMember.image} alt={activeStaffMember.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">{activeStaffMember.id} • Clinical Profile</span>
                    <h2 className="font-serif text-lg font-bold text-slate-800 mt-0.5">{activeStaffMember.name}</h2>
                    <p className="font-sans text-xxs text-brand-accent font-bold uppercase tracking-wider">{activeStaffMember.role}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedStaffId(null)}
                  className="text-slate-400 hover:text-slate-700 focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Detail body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Active branch and stats summary */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-center text-xs font-sans">
                  <div>
                    <span className="text-[8px] text-slate-400 uppercase font-bold">Weekly Load Allocation</span>
                    <p className="text-slate-700 font-bold mt-1">{activeStaffMember.patientsThisWeek} active patients this week</p>
                  </div>
                  {getStatusBadge(activeStaffMember.status)}
                </div>

                {/* Specialties */}
                <div>
                  <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">Ophthalmic Specializations</h4>
                  <div className="flex flex-wrap gap-1.5 font-sans">
                    {activeStaffMember.spec.map((s, idx) => (
                      <span key={idx} className="bg-brand-sand/15 text-brand-dark border border-brand-sand/65 px-2.5 py-1 rounded-lg text-xxs font-bold uppercase tracking-wider">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Today's schedule grid */}
                <div>
                  <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Today's Schedule block</h4>
                  <div className="space-y-2.5 font-sans text-xs">
                    {activeStaffMember.status === "Off" ? (
                      <div className="p-4 text-center text-slate-400 text-xxs font-medium bg-slate-50 rounded-xl border border-slate-200">
                        Staff member is off-duty today.
                      </div>
                    ) : (
                      mockSchedule.map((sch, idx) => (
                        <div key={idx} className="border border-slate-200 p-3 rounded-xl flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                          <div className="space-y-0.5">
                            <p className="font-bold text-slate-800">{sch.time}</p>
                            <span className="text-[9px] text-slate-400 font-semibold">{sch.type}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase ${
                            sch.status === 'Booked' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {sch.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Credentials check list */}
                <div>
                  <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Certifications & Licenses</h4>
                  <div className="space-y-1.5 text-xxs uppercase tracking-wider font-semibold text-slate-500 font-sans">
                    <p className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-brand-accent" /> Board Certified (ABO / ABOM)</p>
                    <p className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-brand-accent" /> State Ophthalmology License (#MD-9288)</p>
                    <p className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-brand-accent" /> Federal HIPAA Security certified</p>
                  </div>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
