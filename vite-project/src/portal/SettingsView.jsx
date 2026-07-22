import React, { useState } from 'react';
import { 
  Settings, User, MapPin, Bell, Shield, Check, X, Save 
} from 'lucide-react';

export default function SettingsView() {
  const [profile, setProfile] = useState({
    name: "Dr. Evelyn Ross",
    email: "e.ross@auraoptica.com",
    branch: "Soho Studio",
    language: "English (US)"
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Role permissions database mockup
  const rolePermissions = [
    { role: "Ophthalmologist", patientWrite: true, prescribe: true, serviceLog: true, restock: false, billing: true },
    { role: "Optometrist", patientWrite: true, prescribe: true, serviceLog: true, restock: false, billing: true },
    { role: "Ophthalmic Tech", patientWrite: true, prescribe: false, serviceLog: true, restock: true, billing: false },
    { role: "Lead Optician", patientWrite: false, prescribe: false, serviceLog: false, restock: true, billing: true },
    { role: "Clinic Coordinator", patientWrite: true, prescribe: false, serviceLog: false, restock: true, billing: true }
  ];

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="p-6 space-y-6 text-left max-w-4xl">
      
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 font-bold block">System Config</span>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-800 mt-1">Portal Settings</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left side: Profile & General settings */}
        <div className="md:col-span-6 space-y-6">
          
          {/* Clinic Profile Form */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-serif text-sm font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <User className="w-4 h-4 text-brand-accent" />
              <span>User Profile & Branch</span>
            </h3>
            
            <form onSubmit={handleSave} className="space-y-4 font-sans text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 block uppercase tracking-wider text-[9px]">Administrative Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 block uppercase tracking-wider text-[9px]">HIPAA Registered Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block uppercase tracking-wider text-[9px]">Active Branch</label>
                  <select
                    value={profile.branch}
                    onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    <option value="Soho Studio">Soho Studio</option>
                    <option value="Brooklyn Loft">Brooklyn Loft</option>
                    <option value="Beverly Hills Atelier">Beverly Hills</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block uppercase tracking-wider text-[9px]">System Language</label>
                  <select
                    value={profile.language}
                    onChange={(e) => setProfile({ ...profile, language: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    <option value="English (US)">English (US)</option>
                    <option value="Spanish">Spanish</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
                {savedSuccess ? (
                  <span className="text-xxs text-green-600 font-bold uppercase tracking-wider">Changes saved successfully</span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md transition-all duration-200 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Profile</span>
                </button>
              </div>
            </form>
          </div>

          {/* Alert trigger preferences */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-serif text-sm font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <Bell className="w-4 h-4 text-brand-accent" />
              <span>Operations Alert Triggers</span>
            </h3>
            
            <div className="space-y-3 font-sans text-xs text-slate-600">
              <label className="flex items-center justify-between cursor-pointer">
                <span>Notify when stock count is below threshold</span>
                <input type="checkbox" defaultChecked className="accent-brand-accent rounded w-4 h-4" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Flag instruments within 14 days of calibration due</span>
                <input type="checkbox" defaultChecked className="accent-brand-accent rounded w-4 h-4" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Send SMS appointment updates to patients</span>
                <input type="checkbox" defaultChecked className="accent-brand-accent rounded w-4 h-4" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Encrypt diagnostic records export to Excel</span>
                <input type="checkbox" defaultChecked className="accent-brand-accent rounded w-4 h-4" />
              </label>
            </div>
          </div>

        </div>

        {/* Right side: HIPAA role permissions table */}
        <div className="md:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-serif text-sm font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <Shield className="w-4 h-4 text-brand-accent" />
              <span>HIPAA Role & Access Matrix</span>
            </h3>
            
            <p className="text-[10px] font-sans text-slate-400 font-semibold leading-relaxed">
              Granular access logs mapping staff capabilities. Role classifications follow standard EHR/EMR privacy guidelines.
            </p>

            <div className="overflow-x-auto border border-slate-100 rounded-xl">
              <table className="w-full text-left text-xxs font-sans">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[8px]">
                    <th className="p-3">Role</th>
                    <th className="p-3 text-center">Prescribe</th>
                    <th className="p-3 text-center">Services</th>
                    <th className="p-3 text-center">Billing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {rolePermissions.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="p-3 font-bold text-slate-700">{row.role}</td>
                      <td className="p-3 text-center">
                        {row.prescribe ? <Check className="w-3.5 h-3.5 text-green-600 mx-auto" /> : <X className="w-3.5 h-3.5 text-red-500 mx-auto" />}
                      </td>
                      <td className="p-3 text-center">
                        {row.serviceLog ? <Check className="w-3.5 h-3.5 text-green-600 mx-auto" /> : <X className="w-3.5 h-3.5 text-red-500 mx-auto" />}
                      </td>
                      <td className="p-3 text-center">
                        {row.billing ? <Check className="w-3.5 h-3.5 text-green-600 mx-auto" /> : <X className="w-3.5 h-3.5 text-red-500 mx-auto" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
