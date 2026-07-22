import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, Calendar, Activity, Boxes, 
  UserCheck, Receipt, BarChart3, Settings, Bell, Search, 
  Plus, LogOut, ChevronLeft, ChevronRight, AlertTriangle, Info, MapPin
} from 'lucide-react';

import DashboardView from './DashboardView';
import PatientsView from './PatientsView';
import AppointmentsView from './AppointmentsView';
import InstrumentsView from './InstrumentsView';
import InventoryView from './InventoryView';
import StaffView from './StaffView';
import BillingView from './BillingView';
import ReportsView from './ReportsView';
import SettingsView from './SettingsView';
import { mockAlerts } from './mockData';

export default function PortalShell() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(mockAlerts);
  const [unreadCount, setUnreadCount] = useState(mockAlerts.length);

  // Quick Action Modal states (passed to specific views if needed)
  const [openIntakeModal, setOpenIntakeModal] = useState(false);
  const [openAppointmentModal, setOpenAppointmentModal] = useState(false);
  const [openMaintenanceModal, setOpenMaintenanceModal] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'instruments', label: 'Instruments', icon: Activity, alertCount: notifications.filter(a => a.critical).length },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'staff', label: 'Medical Staff', icon: UserCheck },
    { id: 'billing', label: 'Orders & Billing', icon: Receipt },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleLogout = () => {
    window.location.hash = '';
  };

  const handleClearNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const triggerIntake = () => {
    setActiveTab('patients');
    // We delay slightly so the component mounts
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('open-intake-modal'));
    }, 50);
  };

  const triggerAppointment = () => {
    setActiveTab('appointments');
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('open-appointment-modal'));
    }, 50);
  };

  const triggerMaintenance = () => {
    setActiveTab('instruments');
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('open-maintenance-modal'));
    }, 50);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-800 font-sans selection:bg-brand-accent selection:text-white">
      
      {/* 1. Left Fixed Sidebar */}
      <aside 
        className={`bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col justify-between transition-all duration-300 shrink-0 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div>
          {/* Logo Brand Header */}
          <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800">
            {!sidebarCollapsed ? (
              <span className="font-sans text-[15px] font-bold text-slate-100 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
                Aura <span className="text-brand-accent-light">Optica Portal</span>
              </span>
            ) : (
              <span className="mx-auto w-3.5 h-3.5 rounded-full bg-brand-accent animate-pulse" />
            )}
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-slate-500 hover:text-slate-300 focus:outline-none hidden md:block"
            >
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Nav Menu */}
          <nav className="p-3 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setShowNotifications(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-[15px] font-medium leading-normal transition-all duration-200 relative group focus:outline-none ${
                    isActive 
                      ? 'bg-brand-accent text-white font-medium' 
                      : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0 self-center" />
                  
                  {!sidebarCollapsed && (
                    <span className="truncate self-center">{item.label}</span>
                  )}

                  {/* Red Alert Pill (for Instruments Calibration) */}
                  {item.alertCount > 0 && !sidebarCollapsed && (
                    <span className="absolute right-4 bg-red-600 text-white font-sans text-[12px] font-medium px-2 py-0.5 rounded-full animate-pulse self-center">
                      {item.alertCount}
                    </span>
                  )}

                  {/* Tooltip for Collapsed Sidebar */}
                  {sidebarCollapsed && (
                    <div className="absolute left-full ml-4 px-3 py-2 bg-slate-950 text-white text-[12px] font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 shadow-md whitespace-nowrap">
                      {item.label}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Exit & Sign out footer */}
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-[15px] font-medium text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors duration-200 focus:outline-none"
          >
            <LogOut className="w-5 h-5 shrink-0 self-center" />
            {!sidebarCollapsed && <span className="self-center">Return to Site</span>}
          </button>
        </div>
      </aside>

      {/* 2. Main Portal Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Topbar */}
        <header className="h-[72px] bg-white border-b border-slate-200 flex items-center justify-between px-6 z-40 relative shadow-sm">
          {/* Left search */}
          <div className="flex items-center gap-3 w-72 bg-slate-50 border border-slate-200 rounded-xl px-4 h-[48px] self-center">
            <Search className="w-5 h-5 text-slate-400 shrink-0 self-center" />
            <input 
              type="text" 
              placeholder="Search patients, instruments, SKU..." 
              className="bg-transparent border-none text-[15px] font-normal leading-normal focus:outline-none text-slate-700 w-full placeholder-slate-400 self-center"
            />
          </div>

          {/* Right widgets */}
          <div className="flex items-center gap-6">
            
            {/* Quick Actions Dropdown */}
            <div className="relative group">
              <button className="flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-light text-white text-[15px] font-semibold h-[48px] px-6 rounded-xl shadow-sm transition-colors duration-200">
                <Plus className="w-5 h-5 self-center" />
                <span className="self-center">Quick Add</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto py-1.5 text-left text-[15px] font-medium text-slate-700">
                <button onClick={triggerAppointment} className="w-full px-4 py-2.5 hover:bg-slate-50 transition-colors duration-150 flex items-center gap-2">
                  <span>New Appointment</span>
                </button>
                <button onClick={triggerIntake} className="w-full px-4 py-2.5 hover:bg-slate-50 transition-colors duration-150 flex items-center gap-2">
                  <span>Register Patient</span>
                </button>
                <button onClick={triggerMaintenance} className="w-full px-4 py-2.5 hover:bg-slate-50 transition-colors duration-150 flex items-center gap-2">
                  <span>Log Instrument Service</span>
                </button>
              </div>
            </div>

            {/* Notification Bell */}
            <div className="relative flex items-center">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="text-slate-500 hover:text-slate-800 transition-colors duration-200 relative focus:outline-none flex items-center justify-center h-[48px] w-[48px]"
              >
                <Bell className="w-5 h-5 self-center" />
                {unreadCount > 0 && (
                  <span className="absolute top-[8px] right-[8px] w-4 h-4 bg-red-500 text-white font-sans text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Overlay List */}
              {showNotifications && (
                <div className="absolute right-0 top-full mt-3 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 max-h-96 overflow-y-auto py-2">
                  <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <span className="font-sans text-[15px] font-semibold text-slate-800">Ops Alerts</span>
                    <button 
                      onClick={() => { setNotifications([]); setUnreadCount(0); }}
                      className="text-[12px] font-medium text-brand-accent hover:underline"
                    >
                      Clear All
                    </button>
                  </div>

                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 text-[15px] font-normal">
                      No active diagnostic or inventory alerts.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {notifications.map((alert) => (
                        <div key={alert.id} className="p-3 text-left hover:bg-slate-50 transition-colors duration-150 flex gap-2">
                          {alert.critical ? (
                            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                          ) : (
                            <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-0.5">
                            <p className="text-[15px] font-medium text-slate-700 leading-normal">{alert.message}</p>
                            <span className="text-[12px] text-slate-400 block font-medium mt-1">{alert.date}</span>
                            <button
                              onClick={() => handleClearNotification(alert.id)}
                              className="text-[12px] font-medium text-slate-400 hover:text-brand-accent underline pt-1 block"
                            >
                              Resolve
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Profile Avatar Card */}
            <div className="flex items-center gap-3 border-l border-slate-200 pl-6 h-[48px] select-none self-center">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&q=80" 
                alt="Clinic Ops Admin Profile" 
                className="w-8 h-8 rounded-full border border-slate-200 object-cover self-center"
              />
              <div className="hidden md:flex flex-col justify-center text-left">
                <p className="text-[15px] font-medium text-slate-700 leading-tight">Admin Console</p>
                <span className="text-[12px] text-brand-accent font-medium uppercase tracking-[0.5px] mt-0.5">Soho Branch</span>
              </div>
            </div>

          </div>
        </header>

        {/* Content Render Outlet */}
        <main className="flex-1 overflow-y-auto bg-slate-50">
          {activeTab === 'dashboard' && <DashboardView setActiveTab={setActiveTab} />}
          {activeTab === 'patients' && <PatientsView />}
          {activeTab === 'appointments' && <AppointmentsView />}
          {activeTab === 'instruments' && <InstrumentsView />}
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab === 'staff' && <StaffView />}
          {activeTab === 'billing' && <BillingView />}
          {activeTab === 'reports' && <ReportsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
      
    </div>
  );
}
