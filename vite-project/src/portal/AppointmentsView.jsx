import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar as CalendarIcon, List, Plus, X, Search, Filter, AlertTriangle, 
  CheckCircle2, Clock, MapPin, Sparkles, User, UserCheck
} from 'lucide-react';
import { mockPatients, mockStaff } from './mockData';

// Initial appointments log
const initialAppointments = [
  { id: "APT-201", patient: "Clarissa Vance", patientId: "P001", doctor: "Dr. Marcus Lin", type: "Lens Fitting", date: "2026-07-24", time: "11:00 AM", branch: "Soho Studio", status: "Confirmed" },
  { id: "APT-202", patient: "Julian Sterling", patientId: "P002", doctor: "Dr. Evelyn Ross", type: "Routine Exam", date: "2026-07-28", time: "01:30 PM", branch: "Brooklyn Loft", status: "Confirmed" },
  { id: "APT-203", patient: "Elena Rostova", patientId: "P003", doctor: "Dr. Clara Vance", type: "Surgery Consult", date: "2026-08-10", time: "10:00 AM", branch: "Beverly Hills Atelier", status: "Pending" },
  { id: "APT-204", patient: "Robert Chen", patientId: "P004", doctor: "Dr. Evelyn Ross", type: "Surgery Consult", date: "2026-07-23", time: "09:30 AM", branch: "Soho Studio", status: "Confirmed" },
  { id: "APT-205", patient: "Aria Montgomery", patientId: "P005", doctor: "Dr. Marcus Lin", type: "Lens Fitting", date: "2026-07-25", time: "03:00 PM", branch: "Brooklyn Loft", status: "Confirmed" },
  { id: "APT-206", patient: "Arthur Pendelton", patientId: "P006", doctor: "Dr. Clara Vance", type: "Follow-Up Checks", date: "2026-07-27", time: "11:00 AM", branch: "Beverly Hills Atelier", status: "Confirmed" }
];

export default function AppointmentsView() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [viewMode, setViewMode] = useState("calendar"); // "calendar" or "list"
  const [showBookModal, setShowBookModal] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [doctorFilter, setDoctorFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  // Form Booking states
  const [bookingForm, setBookingForm] = useState({
    patientId: mockPatients[0].id,
    doctor: mockStaff[0].name,
    type: "Routine Exam",
    date: "2026-07-23",
    time: "09:30 AM", // default triggers conflict on Ross!
    branch: "Soho Studio",
    notes: ""
  });

  const [conflictWarning, setConflictWarning] = useState(false);

  // Listen to Global triggers
  useEffect(() => {
    const handleOpenAppt = () => setShowBookModal(true);
    window.addEventListener('open-appointment-modal', handleOpenAppt);
    return () => window.removeEventListener('open-appointment-modal', handleOpenAppt);
  }, []);

  // Conflict double-booking detection
  useEffect(() => {
    // Check if another appointment exists for the same doctor, date, and time
    const hasConflict = appointments.some(appt => 
      appt.doctor === bookingForm.doctor &&
      appt.date === bookingForm.date &&
      appt.time === bookingForm.time &&
      appt.status !== "Cancelled"
    );
    setConflictWarning(hasConflict);
  }, [bookingForm.doctor, bookingForm.date, bookingForm.time, appointments]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateAppointment = (e) => {
    e.preventDefault();
    const patObj = mockPatients.find(p => p.id === bookingForm.patientId);
    if (!patObj) return;

    const newAppt = {
      id: `APT-${200 + appointments.length + 1}`,
      patient: patObj.name,
      patientId: patObj.id,
      doctor: bookingForm.doctor,
      type: bookingForm.type,
      date: bookingForm.date,
      time: bookingForm.time,
      branch: bookingForm.branch,
      status: "Confirmed"
    };

    setAppointments([...appointments, newAppt]);
    setShowBookModal(false);
    
    // Reset Form
    setBookingForm({
      patientId: mockPatients[0].id,
      doctor: mockStaff[0].name,
      type: "Routine Exam",
      date: "2026-07-23",
      time: "09:30 AM",
      branch: "Soho Studio",
      notes: ""
    });
  };

  // Filter calculations
  const filteredAppointments = appointments.filter(appt => {
    const matchesSearch = appt.patient.toLowerCase().includes(searchQuery.toLowerCase()) || appt.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDoctor = doctorFilter === "All" || appt.doctor === doctorFilter;
    const matchesType = typeFilter === "All" || appt.type === typeFilter;
    return matchesSearch && matchesDoctor && matchesType;
  });

  // Week days for calendar grid
  const weekDays = [
    { name: "Mon", date: "Jul 20" },
    { name: "Tue", date: "Jul 21" },
    { name: "Wed", date: "Jul 22" },
    { name: "Thu", date: "Jul 23" },
    { name: "Fri", date: "Jul 24" },
    { name: "Sat", date: "Jul 25" }
  ];

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

  // Helper to color-code tags
  const getTypeColor = (type) => {
    switch (type) {
      case "Routine Exam": return "bg-slate-100 text-slate-700 border-slate-200";
      case "Lens Fitting": return "bg-blue-50 text-blue-700 border-blue-100";
      case "Surgery Consult": return "bg-amber-50 text-amber-800 border-brand-sand";
      case "Follow-Up Checks": return "bg-green-50 text-green-700 border-green-100";
      default: return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="p-6 relative min-h-[calc(100vh-4rem)] flex flex-col">
      
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 text-left">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Clinic Schedule</span>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-800 mt-1">Calendar & Bookings</h1>
        </div>
        <div className="flex items-center gap-4">
          {/* Calendar/List View toggle */}
          <div className="bg-slate-200/60 p-1.5 rounded-xl flex items-center gap-1 border border-slate-200 shadow-inner">
            <button
              onClick={() => setViewMode("calendar")}
              className={`p-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 focus:outline-none ${
                viewMode === 'calendar' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Calendar</span>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200 focus:outline-none ${
                viewMode === 'list' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List View</span>
            </button>
          </div>

          <button
            onClick={() => setShowBookModal(true)}
            className="bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Appointment</span>
          </button>
        </div>
      </div>

      {/* 2. Filters Log bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex flex-wrap gap-4 items-center">
        
        {/* Search */}
        <div className="flex-1 min-w-[200px] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search by patient name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-xs focus:outline-none text-slate-700 w-full"
          />
        </div>

        {/* Doctor Filter */}
        <select
          value={doctorFilter}
          onChange={(e) => setDoctorFilter(e.target.value)}
          className="bg-white border border-slate-200 text-xs text-slate-600 rounded-xl px-3 py-2 focus:outline-none"
        >
          <option value="All">All Doctors</option>
          {mockStaff.filter(s => s.role.includes("Ophthal")).map(s => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
        </select>

        {/* Visit Type Filter */}
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-white border border-slate-200 text-xs text-slate-600 rounded-xl px-3 py-2 focus:outline-none"
        >
          <option value="All">All Visit Types</option>
          <option value="Routine Exam">Routine Exam</option>
          <option value="Lens Fitting">Lens Fitting</option>
          <option value="Surgery Consult">Surgery Consult</option>
          <option value="Follow-Up Checks">Follow-Up Checks</option>
        </select>

      </div>

      {/* 3. CALENDAR SCHEDULER GRID MOCKUP */}
      {viewMode === "calendar" && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-[500px]">
          
          {/* Week Calendar header */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 divide-x divide-slate-100 font-sans text-center">
            {/* Corner Cell */}
            <div className="p-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center">
              Time
            </div>
            {weekDays.map((day, idx) => (
              <div key={idx} className="p-3">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">{day.name}</span>
                <span className="block text-xs font-bold text-slate-700 mt-0.5">{day.date}</span>
              </div>
            ))}
          </div>

          {/* Schedule Slots */}
          <div className="flex-1 grid grid-cols-7 divide-x divide-slate-100 relative min-h-[400px]">
            {/* Time Grid Header Column */}
            <div className="flex flex-col divide-y divide-slate-100 font-sans text-slate-400 font-semibold text-[10px] text-center">
              {timeSlots.map((time, idx) => (
                <div key={idx} className="flex-1 flex items-center justify-center p-2 min-h-[55px] border-b border-slate-100 bg-slate-50/30">
                  {time}
                </div>
              ))}
            </div>

            {/* Days Calendar cells with absolute styled mock cards */}
            {/* Mon, Tue, Wed, Thu, Fri, Sat Columns */}
            {weekDays.map((day, dayIdx) => {
              // Get appointments matching this day's date
              const dateString = `2026-07-${day.date.split(" ")[1]}`;
              const dayAppts = filteredAppointments.filter(appt => appt.date === dateString);

              return (
                <div key={dayIdx} className="flex flex-col relative divide-y divide-slate-100/50 bg-white min-h-[400px]">
                  {timeSlots.map((time, timeIdx) => {
                    const matchedAppt = dayAppts.find(appt => appt.time === time);
                    return (
                      <div key={timeIdx} className="flex-1 min-h-[55px] relative group p-1 flex items-stretch">
                        {matchedAppt ? (
                          <div className={`flex-1 rounded-lg border p-1.5 text-left flex flex-col justify-between shadow-sm transition-all duration-200 hover:shadow-md ${getTypeColor(matchedAppt.type)}`}>
                            <div>
                              <div className="flex justify-between items-start">
                                <span className="font-sans font-bold text-[9px] truncate max-w-[80%]">{matchedAppt.patient}</span>
                                <span className="text-[7px] font-bold uppercase opacity-60 shrink-0">{matchedAppt.id}</span>
                              </div>
                              <p className="text-[7.5px] font-medium opacity-75 leading-none mt-0.5">{matchedAppt.type}</p>
                            </div>
                            <div className="flex justify-between items-center text-[7px] opacity-75 font-sans mt-1 leading-none">
                              <span className="truncate max-w-[60%]">{matchedAppt.doctor}</span>
                              <span className="font-bold">{matchedAppt.branch.split(" ")[0]}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex-1 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-50/80 rounded-lg flex items-center justify-center border border-dashed border-slate-200 cursor-pointer">
                            <Plus className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. LIST LOG VIEW */}
      {viewMode === "list" && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-400 font-sans font-semibold uppercase tracking-wider text-[9px] py-3.5">
                  <th className="px-6 py-4">Appointment ID</th>
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Attending Doctor</th>
                  <th className="px-6 py-4">Visit Type</th>
                  <th className="px-6 py-4">Date & Time</th>
                  <th className="px-6 py-4">Studio Branch</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans">
                {filteredAppointments.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="p-16 text-center text-slate-400">
                      <CalendarIcon className="w-10 h-10 mx-auto text-slate-300 stroke-[1.25] mb-2" />
                      <p className="font-semibold text-slate-500">No Appointments Logged</p>
                    </td>
                  </tr>
                ) : (
                  filteredAppointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-slate-50 transition-colors duration-150">
                      <td className="px-6 py-4 font-bold text-slate-700">{appt.id}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {appt.patient}
                        <span className="text-[10px] text-slate-400 font-normal block">{appt.patientId}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-semibold">{appt.doctor}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold border ${getTypeColor(appt.type)}`}>
                          {appt.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">{appt.date} • {appt.time}</td>
                      <td className="px-6 py-4 text-slate-500 flex items-center gap-1.5 pt-4">
                        <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                        <span>{appt.branch}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                          appt.status === 'Confirmed' 
                            ? 'bg-green-100 text-green-800' 
                            : appt.status === 'Pending' 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {appt.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. Booking appointment modal */}
      <AnimatePresence>
        {showBookModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBookModal(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-md h-max bg-white rounded-3xl p-6 shadow-2xl z-[60] text-left flex flex-col max-h-[90vh] overflow-y-auto border border-slate-200"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-800">Book Clinical Appointment</h3>
                  <p className="font-sans text-[10px] text-slate-400 mt-0.5">Scheduling and Operations Board</p>
                </div>
                <button 
                  onClick={() => setShowBookModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateAppointment} className="space-y-4 font-sans text-xs">
                
                {/* Patient Select */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Select Patient</label>
                  <select
                    name="patientId"
                    value={bookingForm.patientId}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    {mockPatients.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                    ))}
                  </select>
                </div>

                {/* Doctor Select */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Attending Doctor</label>
                  <select
                    name="doctor"
                    value={bookingForm.doctor}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    {mockStaff.filter(s => s.role.includes("Ophthal")).map(s => (
                      <option key={s.id} value={s.name}>{s.name} ({s.role})</option>
                    ))}
                  </select>
                </div>

                {/* Visit Type & Location */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Visit Type</label>
                    <select
                      name="type"
                      value={bookingForm.type}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                    >
                      <option value="Routine Exam">Routine Exam</option>
                      <option value="Lens Fitting">Lens Fitting</option>
                      <option value="Surgery Consult">Surgery Consult</option>
                      <option value="Follow-Up Checks">Follow-Up Checks</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Studio Branch</label>
                    <select
                      name="branch"
                      value={bookingForm.branch}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                    >
                      <option value="Soho Studio">Soho Studio</option>
                      <option value="Brooklyn Loft">Brooklyn Loft</option>
                      <option value="Beverly Hills Atelier">Beverly Hills</option>
                    </select>
                  </div>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={bookingForm.date}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Time Slot</label>
                    <select
                      name="time"
                      value={bookingForm.time}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    >
                      {timeSlots.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Double-Booking Warning Alert */}
                {conflictWarning && (
                  <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl flex gap-2.5 text-[10.5px] text-red-700 leading-normal animate-pulse">
                    <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                    <div>
                      <span className="font-bold block">Double-Booking Conflict Warning</span>
                      <span>{bookingForm.doctor} is already booked on {bookingForm.date} at {bookingForm.time}. Selecting this time will result in an operational overlap.</span>
                    </div>
                  </div>
                )}

                {/* Clinical Notes */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Clinical Scheduling Notes</label>
                  <textarea
                    name="notes"
                    rows="2"
                    value={bookingForm.notes}
                    onChange={handleInputChange}
                    placeholder="Specify dilation requests, translation needs, or wheelchair support..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={conflictWarning}
                  className={`w-full text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl shadow-md transition-all duration-200 ${
                    conflictWarning 
                      ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                      : 'bg-brand-accent hover:bg-brand-accent-light'
                  }`}
                >
                  Confirm Appointment Schedule
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
