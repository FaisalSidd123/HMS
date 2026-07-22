import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, X, ClipboardList, Wrench, ShieldCheck, AlertTriangle, 
  Clock, MapPin, Search, ChevronRight, FileText, User, Hammer
} from 'lucide-react';
import { mockInstruments } from './mockData';

export default function InstrumentsView() {
  const [instruments, setInstruments] = useState(mockInstruments);
  const [selectedInstId, setSelectedInstId] = useState(null);
  const [showLogModal, setShowLogModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Form state for logging service
  const [serviceForm, setServiceForm] = useState({
    instrumentId: mockInstruments[0].id,
    technician: "Rachel Green (Zeiss Tech)",
    type: "Calibration Check",
    notes: "",
    status: "Operational"
  });

  // Listen to Global triggers
  useEffect(() => {
    const handleOpenMaint = () => setShowLogModal(true);
    window.addEventListener('open-maintenance-modal', handleOpenMaint);
    return () => window.removeEventListener('open-maintenance-modal', handleOpenMaint);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setServiceForm(prev => ({ ...prev, [name]: value }));
  };

  const handleLogService = (e) => {
    e.preventDefault();
    const instObj = instruments.find(i => i.id === serviceForm.instrumentId);
    if (!instObj) return;

    const dateToday = new Date().toISOString().split('T')[0];
    
    // Add 6 months for next calibration if status is Operational
    const sixMonthsLater = new Date();
    sixMonthsLater.setMonth(sixMonthsLater.getMonth() + 6);
    const nextCalibString = sixMonthsLater.toISOString().split('T')[0];

    const updatedInstruments = instruments.map(inst => {
      if (inst.id === serviceForm.instrumentId) {
        return {
          ...inst,
          status: serviceForm.status,
          lastServiced: dateToday,
          nextCalibration: serviceForm.status === "Operational" ? nextCalibString : inst.nextCalibration
        };
      }
      return inst;
    });

    setInstruments(updatedInstruments);
    setShowLogModal(false);

    // Reset Form
    setServiceForm({
      instrumentId: mockInstruments[0].id,
      technician: "Rachel Green (Zeiss Tech)",
      type: "Calibration Check",
      notes: "",
      status: "Operational"
    });
  };

  // Helper check if calibration is overdue
  const isOverdue = (dateString) => {
    const today = new Date();
    const calibDate = new Date(dateString);
    return calibDate < today;
  };

  const getStatusBadge = (status, nextCalib) => {
    const overdue = isOverdue(nextCalib) && status !== "Retired";
    
    if (overdue) {
      return (
        <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase animate-pulse flex items-center gap-1 w-max">
          <AlertTriangle className="w-3 h-3 text-red-500" />
          <span>Overdue</span>
        </span>
      );
    }

    switch (status) {
      case "Operational":
        return <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Operational</span>;
      case "Needs Calibration":
        return <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Needs Calibration</span>;
      case "Under Maintenance":
        return <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase animate-pulse">Under Service</span>;
      default:
        return <span className="bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Retired</span>;
    }
  };

  const filteredInstruments = instruments.filter(inst => {
    const matchesSearch = inst.name.toLowerCase().includes(searchQuery.toLowerCase()) || inst.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || inst.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeInst = instruments.find(i => i.id === selectedInstId);

  // Mock service logs for detail view
  const mockServiceLogs = [
    { date: "2026-03-10", tech: "Zeiss Diagnostics Group", action: "Full Optical Realignment", notes: "Lenses polished, refraction focus calibrated to 0.01 diopter." },
    { date: "2025-09-08", tech: "Hoya Service Lab", action: "Firmware Update v4.22", notes: "Wavefront processing engine optimized. Intakes stabilized." }
  ];

  return (
    <div className="p-6 relative min-h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 text-left">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Clinical Equipment</span>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-800 mt-1">Instruments & Calibration</h1>
        </div>
        <button
          onClick={() => setShowLogModal(true)}
          className="bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
        >
          <ClipboardList className="w-4 h-4" />
          <span>Log Maintenance Service</span>
        </button>
      </div>

      {/* Search and filter bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex flex-wrap gap-4 items-center">
        
        {/* Search */}
        <div className="flex-1 min-w-[200px] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search by instrument name, ID, serial..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-xs focus:outline-none text-slate-700 w-full"
          />
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white border border-slate-200 text-xs text-slate-600 rounded-xl px-3 py-2 focus:outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="Operational">Operational</option>
          <option value="Needs Calibration">Needs Calibration</option>
          <option value="Under Maintenance">Under Maintenance</option>
          <option value="Retired">Retired</option>
        </select>

      </div>

      {/* Instruments table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-400 font-sans font-semibold uppercase tracking-wider text-[9px] py-3.5">
                <th className="px-6 py-4">Instrument ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Studio Branch</th>
                <th className="px-6 py-4">Serial Number</th>
                <th className="px-6 py-4">Last Serviced</th>
                <th className="px-6 py-4">Next Calibration</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredInstruments.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-16 text-center text-slate-400">
                    <Wrench className="w-10 h-10 mx-auto text-slate-300 stroke-[1.25] mb-2" />
                    <p className="font-semibold text-slate-500">No Instruments Found</p>
                  </td>
                </tr>
              ) : (
                filteredInstruments.map((inst) => {
                  const overdue = isOverdue(inst.nextCalibration) && inst.status !== "Retired";
                  return (
                    <tr 
                      key={inst.id} 
                      onClick={() => setSelectedInstId(inst.id)}
                      className={`hover:bg-slate-50 transition-colors duration-150 cursor-pointer ${
                        overdue ? 'bg-red-50/5' : ''
                      }`}
                    >
                      <td className="px-6 py-4 font-bold text-slate-700">{inst.id}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{inst.name}</td>
                      <td className="px-6 py-4 text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                          {inst.branch}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-mono">{inst.serial}</td>
                      <td className="px-6 py-4 text-slate-500">{inst.lastServiced}</td>
                      <td className={`px-6 py-4 font-medium ${overdue ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
                        {inst.nextCalibration}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(inst.status, inst.nextCalibration)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <ChevronRight className="w-4 h-4 text-slate-400 inline" />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Instrument Log Detail Drawer */}
      <AnimatePresence>
        {activeInst && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInstId(null)}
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
                <div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-400">{activeInst.id} • Service Records</span>
                  <h2 className="font-serif text-xl font-bold text-slate-800 mt-1">{activeInst.name}</h2>
                  <p className="font-sans text-xxs text-slate-400 mt-1">Serial: {activeInst.serial} • Branch: {activeInst.branch}</p>
                </div>
                <button 
                  onClick={() => setSelectedInstId(null)}
                  className="text-slate-400 hover:text-slate-700 focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Detail body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Status indicator widget */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-center text-xs font-sans">
                  <div>
                    <span className="text-[8px] text-slate-400 uppercase font-bold">Calibration target status</span>
                    <p className="text-slate-600 font-medium mt-1">Next due: {activeInst.nextCalibration}</p>
                  </div>
                  {getStatusBadge(activeInst.status, activeInst.nextCalibration)}
                </div>

                {/* Maintenance Timeline logs */}
                <div>
                  <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1">
                    <Wrench className="w-3.5 h-3.5 text-brand-accent" />
                    <span>Maintenance History Log</span>
                  </h4>
                  <div className="space-y-4">
                    {mockServiceLogs.map((log, idx) => (
                      <div key={idx} className="border-l-2 border-slate-200 pl-4 relative font-sans text-xs pb-2">
                        <div className="absolute -left-1.5 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-400 border border-white" />
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-slate-700">{log.action}</span>
                            <span className="text-[9px] text-slate-400 font-semibold">{log.date}</span>
                          </div>
                          <span className="text-[9px] text-brand-accent font-semibold block">{log.tech}</span>
                          <p className="text-slate-500 leading-relaxed mt-1">{log.notes}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service Contract specs */}
                <div>
                  <h4 className="font-serif text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Warranty & Contract Details</h4>
                  <div className="bg-brand-sand/15 border border-brand-sand/40 rounded-xl p-4 space-y-2 text-xxs uppercase tracking-wider font-semibold text-slate-600 font-sans">
                    <p>Contract type: <b className="text-slate-800">Platinum Care SLA</b></p>
                    <p>Provider: <b className="text-slate-800">Carl Zeiss Meditec Americas</b></p>
                    <p>Coverage End: <b className="text-slate-800">2027-12-31</b></p>
                    <p>Response SLA: <b className="text-slate-800">4 Hours Technical Dispatch</b></p>
                  </div>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Log Maintenance Service Modal */}
      <AnimatePresence>
        {showLogModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogModal(false)}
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
                  <h3 className="font-serif text-lg font-bold text-slate-800">Log Instrument Maintenance</h3>
                  <p className="font-sans text-[10px] text-slate-400 mt-0.5">Record Calibration or Repairs</p>
                </div>
                <button 
                  onClick={() => setShowLogModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleLogService} className="space-y-4 font-sans text-xs">
                
                {/* Select Instrument */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Select Instrument</label>
                  <select
                    name="instrumentId"
                    value={serviceForm.instrumentId}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    {instruments.map(i => (
                      <option key={i.id} value={i.id}>{i.name} ({i.id})</option>
                    ))}
                  </select>
                </div>

                {/* Tech & Service Type */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Technician / Firm</label>
                    <input
                      type="text"
                      name="technician"
                      required
                      value={serviceForm.technician}
                      onChange={handleInputChange}
                      placeholder="e.g. Zeiss Engineer"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Service Type</label>
                    <select
                      name="type"
                      value={serviceForm.type}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                    >
                      <option value="Calibration Check">Calibration Check</option>
                      <option value="Optical Alignment">Optical Alignment</option>
                      <option value="Laser Tuning">Laser Tuning</option>
                      <option value="Hardware Repair">Hardware Repair</option>
                    </select>
                  </div>
                </div>

                {/* Outcome Status */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Post-Service Status</label>
                  <select
                    name="status"
                    value={serviceForm.status}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    <option value="Operational">Operational (Extends calibration 6 months)</option>
                    <option value="Needs Calibration">Needs Calibration</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                    <option value="Retired">Retired</option>
                  </select>
                </div>

                {/* Maintenance Notes */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Service Notes & Logs</label>
                  <textarea
                    name="notes"
                    rows="3"
                    required
                    value={serviceForm.notes}
                    onChange={handleInputChange}
                    placeholder="Specify action taken: e.g. laser calibrated, mirror realigned, lenses cleaned..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 shadow-md"
                >
                  Save Service Entry & Update Instrument Status
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
