import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, Plus, X, User, Phone, Mail, Award, CheckCircle, 
  Clock, ShieldAlert, FileText, Receipt, ChevronRight, Activity, ArrowUpRight
} from 'lucide-react';
import { mockPatients, mockStaff } from './mockData';

export default function PatientsView() {
  const [patients, setPatients] = useState(mockPatients);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [doctorFilter, setDoctorFilter] = useState("All");
  
  // Modals / Drawer toggles
  const [showIntakeModal, setShowIntakeModal] = useState(false);
  const [detailTab, setDetailTab] = useState("overview");

  // Form states for New Patient
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "Female",
    phone: "",
    email: "",
    insurance: "",
    referredBy: "",
    complaint: "",
    doctor: mockStaff[0].name
  });

  // Listen to Global Header triggers
  useEffect(() => {
    const handleOpenIntake = () => setShowIntakeModal(true);
    window.addEventListener('open-intake-modal', handleOpenIntake);
    return () => window.removeEventListener('open-intake-modal', handleOpenIntake);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPatient(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterPatient = (e) => {
    e.preventDefault();
    if (!newPatient.name) return;

    const patientId = `P0${patients.length + 1}`;
    const dateToday = new Date().toISOString().split('T')[0];

    const newlyCreated = {
      id: patientId,
      name: newPatient.name,
      age: parseInt(newPatient.age) || 30,
      gender: newPatient.gender,
      phone: newPatient.phone || "(555) 000-0000",
      email: newPatient.email || `${newPatient.name.toLowerCase().replace(" ", "")}@mail.com`,
      insurance: newPatient.insurance || "Self-Pay",
      referredBy: newPatient.referredBy || "Self-referred",
      complaint: newPatient.complaint || "Initial consultation",
      lastVisit: dateToday,
      nextAppointment: "Scheduled soon",
      doctor: newPatient.doctor,
      status: "Active",
      vitals: { bps: "120/80", intraocularPressure: "15 mmHg", visualAcuity: "20/20 L, 20/20 R" },
      prescription: { sphere: "SPH L, SPH R", cylinder: "SPH L, SPH R", axis: "0° L, 0° R", type: "Standard Diagnostic Core", date: dateToday },
      history: [
        { date: dateToday, type: "Intake Consultation", doctor: newPatient.doctor, notes: newPatient.complaint || "Patient registered. Initial intake completed." }
      ],
      billing: [
        { invoiceId: `INV-${4000 + patients.length + 1}`, date: dateToday, items: "Initial Consultation", amount: 150, status: "Paid" }
      ]
    };

    setPatients([newlyCreated, ...patients]);
    setShowIntakeModal(false);
    
    // Reset Form
    setNewPatient({
      name: "",
      age: "",
      gender: "Female",
      phone: "",
      email: "",
      insurance: "",
      referredBy: "",
      complaint: "",
      doctor: mockStaff[0].name
    });
  };

  // Filters calculation
  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || p.status === statusFilter;
    const matchesDoctor = doctorFilter === "All" || p.doctor === doctorFilter;
    return matchesSearch && matchesStatus && matchesDoctor;
  });

  const activePatient = patients.find(p => p.id === selectedPatientId);

  return (
    <div className="p-6 relative min-h-[calc(100vh-4rem)] flex flex-col">
      
      {/* 1. Header controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 text-left">
        <div>
          <span className="font-sans text-[12px] font-medium text-slate-400 tracking-normal block">Patient Records</span>
          <h1 className="font-sans text-[36px] font-bold text-slate-800 mt-1 leading-normal">Directory & Diagnostics</h1>
        </div>
        <button
          onClick={() => setShowIntakeModal(true)}
          className="bg-brand-accent hover:bg-brand-accent-light text-white text-[15px] font-semibold h-[48px] px-6 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5 self-center" />
          <span className="self-center">Register New Patient</span>
        </button>
      </div>

      {/* 2. Search & Filters Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex flex-wrap gap-4 items-center">
        
        {/* Search */}
        <div className="flex-1 min-w-[240px] bg-slate-50 border border-slate-200 rounded-xl px-4 h-[48px] flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0 self-center" />
          <input
            type="text"
            placeholder="Search by patient name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-[15px] font-normal leading-normal focus:outline-none text-slate-700 w-full placeholder-slate-400 self-center"
          />
        </div>

        {/* Doctor Filter */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 h-[48px] self-center">
          <Filter className="w-5 h-5 text-slate-400 shrink-0 self-center" />
          <select
            value={doctorFilter}
            onChange={(e) => setDoctorFilter(e.target.value)}
            className="bg-transparent border-none text-[15px] font-medium text-slate-700 focus:outline-none h-full self-center cursor-pointer pr-4"
          >
            <option value="All">All Doctors</option>
            {mockStaff.filter(s => s.role.includes("Ophthal")).map(s => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 h-[48px] self-center">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent border-none text-[15px] font-medium text-slate-700 focus:outline-none h-full self-center cursor-pointer pr-4"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Follow-up Required">Follow-up Required</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

      </div>

      {/* 3. Patients Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-400 font-sans font-semibold uppercase tracking-wider text-[9px] py-3.5">
                <th className="px-6 py-4">Patient ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Age / Gender</th>
                <th className="px-6 py-4">Last Visit</th>
                <th className="px-6 py-4">Next Appointment</th>
                <th className="px-6 py-4">Assigned Doctor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-16 text-center text-slate-400">
                    <User className="w-10 h-10 mx-auto text-slate-300 stroke-[1.25] mb-2" />
                    <p className="font-semibold text-slate-500">No Patient Records Found</p>
                    <span className="text-[10px] text-slate-400">Adjust filters or search query</span>
                  </td>
                </tr>
              ) : (
                filteredPatients.map((p) => (
                  <tr 
                    key={p.id}
                    onClick={() => { setSelectedPatientId(p.id); setDetailTab("overview"); }}
                    className="hover:bg-slate-50 transition-colors duration-150 cursor-pointer"
                  >
                    <td className="px-6 py-4 font-bold text-brand-accent">{p.id}</td>
                    <td className="px-6 py-4 font-semibold text-slate-800">{p.name}</td>
                    <td className="px-6 py-4 text-slate-500">{p.age} yrs / {p.gender}</td>
                    <td className="px-6 py-4 text-slate-500">{p.lastVisit}</td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{p.nextAppointment}</td>
                    <td className="px-6 py-4 text-slate-500">{p.doctor}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        p.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : p.status === 'Follow-up Required' 
                          ? 'bg-amber-100 text-amber-800' 
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-400 inline" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Sliding Patient Drawer Panel (Framer Motion) */}
      <AnimatePresence>
        {activePatient && (
          <>
            {/* Backdrop Blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPatientId(null)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-[480px] max-w-full bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col text-left"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50">
                <div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">{activePatient.id} • Patient File</span>
                  <h2 className="font-serif text-xl font-bold text-slate-800 mt-1">{activePatient.name}</h2>
                  <p className="font-sans text-xxs text-slate-400 mt-1">Age {activePatient.age} • {activePatient.gender} • Doctor: {activePatient.doctor}</p>
                </div>
                <button 
                  onClick={() => setSelectedPatientId(null)}
                  className="text-slate-400 hover:text-slate-700 focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Tabs */}
              <div className="flex border-b border-slate-100 bg-white">
                {["overview", "history", "prescriptions", "billing"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setDetailTab(tab)}
                    className={`flex-1 py-3 text-center font-sans text-[10px] uppercase tracking-wider font-bold border-b-2 transition-all duration-200 focus:outline-none ${
                      detailTab === tab 
                        ? 'border-brand-accent text-brand-accent' 
                        : 'border-transparent text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* TAB 1: OVERVIEW */}
                {detailTab === "overview" && (
                  <div className="space-y-6">
                    {/* Contact & Insurance Info */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2 text-xs text-slate-600 font-sans">
                      <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-brand-accent" /> {activePatient.phone}</p>
                      <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-brand-accent" /> {activePatient.email}</p>
                      <p className="flex items-center gap-2"><Award className="w-3.5 h-3.5 text-brand-accent" /> Insurance: <b>{activePatient.insurance}</b></p>
                    </div>

                    {/* Vitals snapshot */}
                    <div>
                      <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Clinical Vitals</h4>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-slate-50 p-3 rounded-lg text-center">
                          <span className="text-[8px] font-sans text-slate-400 uppercase font-bold">Blood Pressure</span>
                          <p className="font-serif text-sm font-bold text-slate-700 mt-1">{activePatient.vitals.bps}</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg text-center">
                          <span className="text-[8px] font-sans text-slate-400 uppercase font-bold">Eye Pressure (IOP)</span>
                          <p className="font-serif text-sm font-bold text-slate-700 mt-1">{activePatient.vitals.intraocularPressure}</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg text-center">
                          <span className="text-[8px] font-sans text-slate-400 uppercase font-bold">Visual Acuity</span>
                          <p className="font-serif text-sm font-bold text-slate-700 mt-1">{activePatient.vitals.visualAcuity}</p>
                        </div>
                      </div>
                    </div>

                    {/* Current Prescription snapshot */}
                    <div>
                      <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Active Eyewear Prescription</h4>
                      <div className="bg-brand-sand/15 border border-brand-sand/50 rounded-xl p-4 space-y-3 text-xs font-sans">
                        <div className="grid grid-cols-3 gap-2 border-b border-brand-sand/30 pb-2">
                          <div>
                            <span className="text-[8px] text-slate-400 uppercase font-bold">Sphere (SPH)</span>
                            <p className="font-bold text-slate-700 mt-0.5">{activePatient.prescription.sphere}</p>
                          </div>
                          <div>
                            <span className="text-[8px] text-slate-400 uppercase font-bold">Cylinder (CYL)</span>
                            <p className="font-bold text-slate-700 mt-0.5">{activePatient.prescription.cylinder}</p>
                          </div>
                          <div>
                            <span className="text-[8px] text-slate-400 uppercase font-bold">Axis</span>
                            <p className="font-bold text-slate-700 mt-0.5">{activePatient.prescription.axis}</p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-xxs uppercase tracking-wider font-semibold text-slate-600">
                          <span>Lens type: <b>{activePatient.prescription.type}</b></span>
                          <span className="text-[9px] text-brand-accent">Date: {activePatient.prescription.date}</span>
                        </div>
                      </div>
                    </div>

                    {/* Patient Complaint */}
                    <div>
                      <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Patient Intake Complaint</h4>
                      <p className="font-sans text-xs text-slate-500 leading-relaxed italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                        "{activePatient.complaint}"
                      </p>
                    </div>
                  </div>
                )}

                {/* TAB 2: VISIT HISTORY */}
                {detailTab === "history" && (
                  <div className="space-y-4">
                    {activePatient.history.map((h, i) => (
                      <div key={i} className="flex gap-4 border-l border-slate-200 pl-4 relative pb-4 font-sans text-xs">
                        <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-brand-accent border border-white" />
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-slate-700">{h.type}</span>
                            <span className="text-[9px] text-slate-400 font-semibold">{h.date}</span>
                          </div>
                          <span className="text-[9px] text-brand-accent font-bold uppercase tracking-wider">Clinician: {h.doctor}</span>
                          <p className="text-slate-500 leading-relaxed mt-1">{h.notes}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* TAB 3: PRESCRIPTIONS HIST */}
                {detailTab === "prescriptions" && (
                  <div className="space-y-4">
                    <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-sans uppercase font-bold text-[8px] tracking-wider">
                            <th className="p-3">Date</th>
                            <th className="p-3">Lens Spec</th>
                            <th className="p-3">Lens Model</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-sans text-slate-600">
                          <tr>
                            <td className="p-3">{activePatient.prescription.date}</td>
                            <td className="p-3 font-semibold text-slate-700">{activePatient.prescription.sphere} (Sph)</td>
                            <td className="p-3">{activePatient.prescription.type}</td>
                          </tr>
                          {activePatient.history.filter(h => h.type.includes("Lens")).map((h, i) => (
                            <tr key={i}>
                              <td className="p-3">{h.date}</td>
                              <td className="p-3 font-semibold text-slate-700">-2.00 L, -2.25 R</td>
                              <td className="p-3">Standard Anti-Reflective</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex items-center gap-2 text-xxs text-slate-400 font-semibold uppercase tracking-wider">
                      <ArrowUpRight className="w-3.5 h-3.5 text-brand-accent" />
                      <span>Vision delta: Minor progressive myopia shift noted in left eye</span>
                    </div>
                  </div>
                )}

                {/* TAB 4: BILLING */}
                {detailTab === "billing" && (
                  <div className="space-y-3 font-sans text-xs">
                    {activePatient.billing.map((inv, idx) => (
                      <div key={idx} className="border border-slate-200 p-4 rounded-xl flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800">{inv.invoiceId}</span>
                            <span className="text-[10px] text-slate-400 font-semibold">{inv.date}</span>
                          </div>
                          <p className="text-slate-500 text-xxs leading-none">{inv.items}</p>
                        </div>
                        <div className="text-right space-y-1">
                          <p className="font-bold text-slate-800">${inv.amount}</p>
                          <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase ${
                            inv.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {inv.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 5. Register New Patient Modal */}
      <AnimatePresence>
        {showIntakeModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowIntakeModal(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-lg h-max bg-white rounded-3xl p-6 shadow-2xl z-[60] text-left flex flex-col max-h-[90vh] overflow-y-auto border border-slate-200"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-800">Register New Patient</h3>
                  <p className="font-sans text-[10px] text-slate-400 mt-0.5">Clinical Intake Questionnaire</p>
                </div>
                <button 
                  onClick={() => setShowIntakeModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRegisterPatient} className="space-y-4 font-sans text-xs">
                {/* Name & Age */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Full Patient Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={newPatient.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Age / Gender</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        name="age"
                        required
                        value={newPatient.age}
                        onChange={handleInputChange}
                        placeholder="Age"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                      />
                      <select
                        name="gender"
                        value={newPatient.gender}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 focus:outline-none focus:border-brand-accent text-xs"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Contact: Phone & Email */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      value={newPatient.phone}
                      onChange={handleInputChange}
                      placeholder="(212) 555-0100"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={newPatient.email}
                      onChange={handleInputChange}
                      placeholder="e.g. name@mail.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                </div>

                {/* Insurance & Referrer */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Insurance Provider / ID</label>
                    <input
                      type="text"
                      name="insurance"
                      value={newPatient.insurance}
                      onChange={handleInputChange}
                      placeholder="e.g. Aetna #AE-9881"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Referred By</label>
                    <input
                      type="text"
                      name="referredBy"
                      value={newPatient.referredBy}
                      onChange={handleInputChange}
                      placeholder="Referred by or Self"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                </div>

                {/* Assigned Doctor */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Assigned Physician</label>
                  <select
                    name="doctor"
                    value={newPatient.doctor}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    {mockStaff.filter(s => s.role.includes("Ophthal")).map(s => (
                      <option key={s.id} value={s.name}>{s.name} ({s.role})</option>
                    ))}
                  </select>
                </div>

                {/* Initial Complaint */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Initial Complaint / Symptoms</label>
                  <textarea
                    name="complaint"
                    rows="3"
                    value={newPatient.complaint}
                    onChange={handleInputChange}
                    placeholder="Describe symptoms, blurred vision times, contrast issues..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 shadow-md"
                >
                  Create Patient File & Invoice Intake Fee
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
