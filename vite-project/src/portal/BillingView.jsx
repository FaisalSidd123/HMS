import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Receipt, Search, X, ChevronRight, FileText, CheckCircle2, 
  Clock, CreditCard, ArrowRight, Printer, Download
} from 'lucide-react';
import { mockOrders } from './mockData';

// Chart Colors
const AMBER = '#B45309';

export default function BillingView() {
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Chart Data: Revenue Over Time (Last 6 Months)
  const revenueData = [
    { month: 'Feb', revenue: 14800 },
    { month: 'Mar', revenue: 16200 },
    { month: 'Apr', revenue: 15900 },
    { month: 'May', revenue: 19100 },
    { month: 'Jun', revenue: 22400 },
    { month: 'Jul', revenue: 24800 }
  ];

  // Helper status color coding
  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Completed</span>;
      case "Shipped":
        return <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Shipped</span>;
      case "Ready for Pickup":
        return <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase">Ready</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase animate-pulse">Processing</span>;
    }
  };

  const getPaymentBadge = (payStatus) => {
    return payStatus === "Paid"
      ? <span className="text-green-600 font-bold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Paid</span>
      : <span className="text-amber-600 font-bold flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Pending</span>;
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.patient.toLowerCase().includes(searchQuery.toLowerCase()) || o.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeOrder = orders.find(o => o.id === selectedOrderId);

  // Line item breakdown calculator for active order invoice
  const subtotal = activeOrder ? Math.floor(activeOrder.amount * 0.92) : 0;
  const tax = activeOrder ? activeOrder.amount - subtotal : 0;

  return (
    <div className="p-6 relative min-h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 text-left">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Financial Operations</span>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-800 mt-1">Orders & Invoicing</h1>
        </div>
      </div>

      {/* Grid: Revenue Line chart */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm mb-6">
        <div className="flex justify-between items-center mb-6">
          <div className="text-left">
            <h3 className="font-serif text-sm font-bold text-slate-800">Monthly Earning Growth</h3>
            <p className="text-[10px] font-sans text-slate-400 font-semibold mt-0.5">Aggregated clinical fees and optical retail sales</p>
          </div>
          <span className="text-xs font-bold text-brand-accent">$113.2k H1 Total</span>
        </div>
        <div className="h-44 w-full text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                labelStyle={{ fontWeight: 'bold' }}
              />
              <Line type="monotone" dataKey="revenue" stroke={AMBER} strokeWidth={2.5} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex flex-wrap gap-4 items-center">
        
        {/* Search */}
        <div className="flex-1 min-w-[200px] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search by patient name, order ID..."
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
          <option value="All">All Order Statuses</option>
          <option value="Processing">Processing</option>
          <option value="Ready for Pickup">Ready for Pickup</option>
          <option value="Shipped">Shipped</option>
          <option value="Completed">Completed</option>
        </select>

      </div>

      {/* Orders table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-400 font-sans font-semibold uppercase tracking-wider text-[9px] py-3.5">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Patient Client</th>
                <th className="px-6 py-4">Ordered Items</th>
                <th className="px-6 py-4">Order Date</th>
                <th className="px-6 py-4 text-right">Invoice total</th>
                <th className="px-6 py-4 text-right">Payment Status</th>
                <th className="px-6 py-4">Shipment Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-16 text-center text-slate-400">
                    <Receipt className="w-10 h-10 mx-auto text-slate-300 stroke-[1.25] mb-2" />
                    <p className="font-semibold text-slate-500">No Orders Logged</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => (
                  <tr 
                    key={o.id}
                    onClick={() => setSelectedOrderId(o.id)}
                    className="hover:bg-slate-50 transition-colors duration-150 cursor-pointer"
                  >
                    <td className="px-6 py-4 font-bold text-slate-700">{o.id}</td>
                    <td className="px-6 py-4 font-semibold text-slate-800">{o.patient}</td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{o.items}</td>
                    <td className="px-6 py-4 text-slate-400 font-semibold">{o.date}</td>
                    <td className="px-6 py-4 text-right font-bold text-slate-800">${o.amount}</td>
                    <td className="px-6 py-4 text-right font-semibold">
                      <div className="flex items-center justify-end gap-1.5">{getPaymentBadge(o.payment)}</div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(o.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[10px] font-sans text-brand-accent hover:underline font-bold">View Invoice</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Detail Modal Overlay */}
      <AnimatePresence>
        {activeOrder && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderId(null)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-md h-max bg-white rounded-3xl p-6 shadow-2xl z-[60] text-left border border-slate-200"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-brand-accent" />
                  <div>
                    <h3 className="font-serif text-base font-bold text-slate-800">Invoice: {activeOrder.id}</h3>
                    <p className="font-sans text-[9px] text-slate-400 mt-0.5">Date: {activeOrder.date} • HIPAA Standard</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedOrderId(null)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Patient and details */}
              <div className="space-y-4 font-sans text-xs">
                
                {/* Bill To */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between items-start">
                  <div>
                    <span className="text-[8px] text-slate-400 uppercase font-bold block">Billed Client</span>
                    <span className="font-bold text-slate-800 block mt-0.5">{activeOrder.patient}</span>
                    <span className="text-xxs text-slate-400 mt-0.5">Internal ID check completed</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-slate-400 uppercase font-bold block">Payment State</span>
                    <div className="mt-0.5">{getPaymentBadge(activeOrder.payment)}</div>
                  </div>
                </div>

                {/* Line Items table */}
                <div>
                  <span className="text-[8px] text-slate-400 uppercase font-bold block mb-2">Item Breakdown</span>
                  <div className="border border-slate-200 rounded-lg overflow-hidden text-xxs">
                    <div className="grid grid-cols-6 bg-slate-50 p-2 font-bold text-slate-400 uppercase border-b border-slate-200">
                      <div className="col-span-4">Item & Description</div>
                      <div className="col-span-2 text-right">Total Fee</div>
                    </div>
                    <div className="p-2.5 divide-y divide-slate-100 text-slate-600 font-sans">
                      <div className="grid grid-cols-6 py-1.5">
                        <div className="col-span-4 font-semibold text-slate-800">{activeOrder.items}</div>
                        <div className="col-span-2 text-right font-semibold">${subtotal}</div>
                      </div>
                      <div className="grid grid-cols-6 py-1.5 text-slate-400">
                        <div className="col-span-4">Ophthalmic Medical Tax (8%)</div>
                        <div className="col-span-2 text-right">${tax}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-6 bg-slate-50/50 p-2.5 font-bold text-slate-800 border-t border-slate-100 text-[11px]">
                      <div className="col-span-4 uppercase tracking-wider">Total Billed</div>
                      <div className="col-span-2 text-right">${activeOrder.amount}</div>
                    </div>
                  </div>
                </div>

                {/* Method */}
                <div className="flex justify-between items-center text-xxs uppercase tracking-wider font-semibold text-slate-400 border-t border-slate-100 pt-3">
                  <span className="flex items-center gap-1">
                    <CreditCard className="w-3.5 h-3.5 text-slate-500" />
                    Credit Card Visa Ending **4298
                  </span>
                  <span>Auth #8831-A</span>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <button className="flex items-center justify-center gap-1.5 border border-slate-200 hover:bg-slate-50 p-2.5 rounded-lg text-xxs uppercase font-bold tracking-wider text-slate-600 transition-colors">
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Receipt</span>
                  </button>
                  <button className="flex items-center justify-center gap-1.5 bg-brand-accent hover:bg-brand-accent-light text-white p-2.5 rounded-lg text-xxs uppercase font-bold tracking-wider transition-colors">
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
