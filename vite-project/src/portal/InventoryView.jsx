import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { 
  Plus, X, Boxes, Search, AlertTriangle, ArrowRight, RefreshCw, Layers 
} from 'lucide-react';
import { mockInventory } from './mockData';

// Chart Colors
const AMBER = '#B45309';
const SLATE = '#64748b';
const AMBER_LIGHT = '#d97706';
const GRAY_WARM = '#cbd5e1';
const COLORS = [AMBER, AMBER_LIGHT, SLATE, GRAY_WARM];

export default function InventoryView() {
  const [inventory, setInventory] = useState(mockInventory);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRestockModal, setShowRestockModal] = useState(false);
  
  const [newProduct, setNewProduct] = useState({
    sku: "",
    name: "",
    category: "Frames",
    stock: "",
    threshold: "5",
    supplier: "",
    price: ""
  });

  const [restockForm, setRestockForm] = useState({
    sku: mockInventory[0].sku,
    quantity: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.sku || !newProduct.name) return;

    const addedItem = {
      sku: newProduct.sku.toUpperCase(),
      name: newProduct.name,
      category: newProduct.category,
      stock: parseInt(newProduct.stock) || 0,
      threshold: parseInt(newProduct.threshold) || 5,
      supplier: newProduct.supplier || "Global Optics",
      price: parseFloat(newProduct.price) || 0
    };

    setInventory([...inventory, addedItem]);
    setShowAddModal(false);

    // Reset Form
    setNewProduct({
      sku: "",
      name: "",
      category: "Frames",
      stock: "",
      threshold: "5",
      supplier: "",
      price: ""
    });
  };

  const handleRestock = (e) => {
    e.preventDefault();
    const qty = parseInt(restockForm.quantity);
    if (isNaN(qty) || qty <= 0) return;

    const updated = inventory.map(item => {
      if (item.sku === restockForm.sku) {
        return { ...item, stock: item.stock + qty };
      }
      return item;
    });

    setInventory(updated);
    setShowRestockModal(false);
    setRestockForm({ sku: inventory[0].sku, quantity: "" });
  };

  // Aggregation of stock levels by category for Recharts
  const categories = ["Frames", "Lenses", "Contact Lenses", "Solutions"];
  const chartData = categories.map(cat => {
    const total = inventory.filter(item => item.category === cat).reduce((sum, item) => sum + item.stock, 0);
    return { name: cat, stock: total };
  });

  // Filter calculations
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = inventory.filter(item => item.stock <= item.threshold);

  return (
    <div className="p-6 relative min-h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 text-left">
        <div>
          <span className="font-sans text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Retail Warehouse</span>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-800 mt-1">Eyewear & Stock Levels</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowRestockModal(true)}
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-xl shadow-sm transition-all duration-200 flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4 text-brand-accent" />
            <span>Restock SKU</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Grid layouts: Chart & Alerts row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        
        {/* Left Side: Stock by Category Chart */}
        <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-serif text-sm font-bold text-slate-800">Total Stock by Category</h3>
              <p className="text-[10px] font-sans text-slate-400 font-semibold mt-0.5">Aggregated warehouse item counts</p>
            </div>
          </div>
          <div className="h-60 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="stock" fill={AMBER} radius={[4, 4, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Side: Low Stock Warnings panel */}
        <div className="lg:col-span-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm text-left flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-sm font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Low-Stock Warnings</span>
            </h3>
            <p className="text-[10px] font-sans text-slate-400 font-semibold mb-4">Items requiring restock actions</p>

            <div className="space-y-3.5 max-h-[160px] overflow-y-auto pr-1">
              {lowStockItems.length === 0 ? (
                <div className="p-4 text-center text-slate-400 text-xxs font-medium">
                  All items are above reorder thresholds.
                </div>
              ) : (
                lowStockItems.map((item) => (
                  <div key={item.sku} className="flex justify-between items-center text-xs font-sans border-b border-slate-50 pb-2">
                    <div>
                      <p className="font-bold text-slate-700 leading-tight">{item.name}</p>
                      <span className="text-[9px] text-slate-400 block font-mono uppercase tracking-wider">{item.sku}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-red-600 font-bold block">{item.stock} left</span>
                      <span className="text-[8px] text-slate-400 font-semibold block uppercase">Min {item.threshold}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={() => setShowRestockModal(true)}
            className="w-full mt-4 bg-amber-50 hover:bg-amber-100 text-brand-accent text-xxs font-bold uppercase tracking-wider py-3 rounded-lg flex items-center justify-center gap-1.5 border border-brand-sand/50 transition-colors"
          >
            <span>Resolve Low Stock items</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Search Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex flex-wrap gap-4 items-center">
        
        {/* Search */}
        <div className="flex-1 min-w-[200px] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search by product name, SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-xs focus:outline-none text-slate-700 w-full"
          />
        </div>

        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-white border border-slate-200 text-xs text-slate-600 rounded-xl px-3 py-2 focus:outline-none"
        >
          <option value="All">All Categories</option>
          <option value="Frames">Frames</option>
          <option value="Lenses">Lenses</option>
          <option value="Contact Lenses">Contact Lenses</option>
          <option value="Solutions">Solutions</option>
        </select>

      </div>

      {/* Inventory table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-400 font-sans font-semibold uppercase tracking-wider text-[9px] py-3.5">
                <th className="px-6 py-4">SKU Code</th>
                <th className="px-6 py-4">Product Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Supplier</th>
                <th className="px-6 py-4 text-right">Price</th>
                <th className="px-6 py-4 text-right">Stock Level</th>
                <th className="px-6 py-4 text-right">Safety Limit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredInventory.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-16 text-center text-slate-400">
                    <Boxes className="w-10 h-10 mx-auto text-slate-300 stroke-[1.25] mb-2" />
                    <p className="font-semibold text-slate-500">No Products in Inventory</p>
                  </td>
                </tr>
              ) : (
                filteredInventory.map((item) => {
                  const lowStock = item.stock <= item.threshold;
                  return (
                    <tr 
                      key={item.sku} 
                      className={`hover:bg-slate-50 transition-colors duration-150 ${
                        lowStock ? 'bg-red-50/5' : ''
                      }`}
                    >
                      <td className="px-6 py-4 font-mono font-bold text-slate-700 uppercase">{item.sku}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{item.name}</td>
                      <td className="px-6 py-4 text-slate-500 font-medium">{item.category}</td>
                      <td className="px-6 py-4 text-slate-500">{item.supplier}</td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-800">${item.price}</td>
                      <td className={`px-6 py-4 text-right font-bold ${lowStock ? 'text-red-600' : 'text-slate-700'}`}>
                        <div className="flex items-center justify-end gap-1.5">
                          {lowStock && <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                          <span>{item.stock}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-slate-400 font-semibold">{item.threshold}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-md h-max bg-white rounded-3xl p-6 shadow-2xl z-[60] text-left flex flex-col border border-slate-200"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-800">Add New Product SKU</h3>
                  <p className="font-sans text-[10px] text-slate-400 mt-0.5">Register retail eyewear/lenses</p>
                </div>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddProduct} className="space-y-4 font-sans text-xs">
                
                {/* SKU & Name */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">SKU Code</label>
                    <input
                      type="text"
                      name="sku"
                      required
                      value={newProduct.sku}
                      onChange={handleInputChange}
                      placeholder="e.g. FRM-MOD-BRN"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Product Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={newProduct.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Modern Acetate"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                </div>

                {/* Category & Price */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Category</label>
                    <select
                      name="category"
                      value={newProduct.category}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                    >
                      <option value="Frames">Frames</option>
                      <option value="Lenses">Lenses</option>
                      <option value="Contact Lenses">Contact Lenses</option>
                      <option value="Solutions">Solutions</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Unit Price ($)</label>
                    <input
                      type="number"
                      name="price"
                      required
                      value={newProduct.price}
                      onChange={handleInputChange}
                      placeholder="e.g. 199"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                </div>

                {/* Initial Stock & Threshold */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Initial Stock Level</label>
                    <input
                      type="number"
                      name="stock"
                      required
                      value={newProduct.stock}
                      onChange={handleInputChange}
                      placeholder="Quantity"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Reorder Threshold</label>
                    <input
                      type="number"
                      name="threshold"
                      required
                      value={newProduct.threshold}
                      onChange={handleInputChange}
                      placeholder="Min Limit"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                    />
                  </div>
                </div>

                {/* Supplier */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Manufacturer / Supplier</label>
                  <input
                    type="text"
                    name="supplier"
                    value={newProduct.supplier}
                    onChange={handleInputChange}
                    placeholder="e.g. Zeiss International"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 shadow-md"
                >
                  Register SKU in Warehouse
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Restock SKU Modal */}
      <AnimatePresence>
        {showRestockModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRestockModal(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-md h-max bg-white rounded-3xl p-6 shadow-2xl z-[60] text-left flex flex-col border border-slate-200"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-800">Restock Product SKU</h3>
                  <p className="font-sans text-[10px] text-slate-400 mt-0.5">Replenish active inventory counts</p>
                </div>
                <button 
                  onClick={() => setShowRestockModal(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRestock} className="space-y-4 font-sans text-xs">
                
                {/* Select Product */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Select Item SKU</label>
                  <select
                    value={restockForm.sku}
                    onChange={(e) => setRestockForm(prev => ({ ...prev, sku: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-accent text-xs"
                  >
                    {inventory.map(item => (
                      <option key={item.sku} value={item.sku}>
                        {item.name} ({item.sku}) - {item.stock} left
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 block uppercase tracking-wider text-[9px]">Restock Quantity</label>
                  <input
                    type="number"
                    required
                    value={restockForm.quantity}
                    onChange={(e) => setRestockForm(prev => ({ ...prev, quantity: e.target.value }))}
                    placeholder="e.g. 20"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-brand-accent text-xs"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-brand-accent-light text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 shadow-md"
                >
                  Process Restock Shipment
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
