// Comprehensive Mock Database for Aura Optica Internal Ops

export const mockBranches = [
  { id: 1, name: "Soho Studio", address: "42 Mercer St, NY", manager: "Rachel Adams", instruments: 6, staff: 8, appointmentsToday: 14 },
  { id: 2, name: "Brooklyn Loft", address: "185 Wythe Ave, BK", manager: "Marcus Vance", instruments: 5, staff: 6, appointmentsToday: 11 },
  { id: 3, name: "Beverly Hills Atelier", address: "430 N Camden Dr, LA", manager: "Sofia Castillo", instruments: 5, staff: 5, appointmentsToday: 9 }
];

export const mockStaff = [
  { id: "S101", name: "Dr. Evelyn Ross", role: "Ophthalmologist", branch: "Soho Studio", spec: ["Cataract", "Refractive Surgery"], status: "Available", patientsThisWeek: 28, image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&q=80" },
  { id: "S102", name: "Dr. Marcus Lin", role: "Optometrist", branch: "Brooklyn Loft", spec: ["Contact Lenses", "Dry Eye Management"], status: "In Session", patientsThisWeek: 34, image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&q=80" },
  { id: "S103", name: "Dr. Clara Vance", role: "Ophthalmologist", branch: "Beverly Hills Atelier", spec: ["Glaucoma", "Laser Vision Correction"], status: "Available", patientsThisWeek: 22, image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?w=150&q=80" },
  { id: "S104", name: "Lucas Sterling", role: "Ophthalmic Tech", branch: "Soho Studio", spec: ["Wavefront Scan", "Visual Field Testing"], status: "Available", patientsThisWeek: 45, image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&q=80" },
  { id: "S105", name: "Elena Rostova", role: "Lead Optician", branch: "Soho Studio", spec: ["Frame Selection", "Custom Axis Calibration"], status: "Off", patientsThisWeek: 0, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80" },
  { id: "S106", name: "Aria Kim", role: "Clinic Coordinator", branch: "Brooklyn Loft", spec: ["Patient Intake", "Billing Operations"], status: "Available", patientsThisWeek: 12, image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80" }
];

export const mockPatients = [
  {
    id: "P001",
    name: "Clarissa Vance",
    age: 28,
    gender: "Female",
    phone: "(212) 555-0199",
    email: "clarissa.v@designstudio.com",
    insurance: "BlueShield #BS-98831",
    referredBy: "Self-referred",
    complaint: "Heavy eye fatigue, dry eyes around 4 PM daily.",
    lastVisit: "2026-06-12",
    nextAppointment: "2026-07-24 11:00 AM",
    doctor: "Dr. Marcus Lin",
    status: "Follow-up Required",
    vitals: { bps: "120/80", intraocularPressure: "14 mmHg", visualAcuity: "20/30 L, 20/20 R" },
    prescription: { sphere: "-2.25 L, -2.50 R", cylinder: "-0.50 L, -0.75 R", axis: "175° L, 180° R", type: "Blue-Light Reflection Matrix", date: "2026-06-12" },
    history: [
      { date: "2026-06-12", type: "Wavefront Diagnostics", doctor: "Dr. Marcus Lin", notes: "Dry spots noted on cornea. Prescribed Blue-Light Matrix to mitigate dry blink rates." },
      { date: "2025-05-10", type: "Routine Exam", doctor: "Dr. Marcus Lin", notes: "No major changes. Normal IOP." }
    ],
    billing: [
      { invoiceId: "INV-4209", date: "2026-06-12", items: "Consultation + Custom Blue-Light Lens", amount: 238, status: "Paid" }
    ]
  },
  {
    id: "P002",
    name: "Julian Sterling",
    age: 42,
    gender: "Male",
    phone: "(718) 555-0185",
    email: "j.sterling@research.edu",
    insurance: "Aetna Health #AE-7721",
    referredBy: "Dr. Ross (Refractive Lab)",
    complaint: "Microscopic focus blurring. Peripheral haze.",
    lastVisit: "2026-07-10",
    nextAppointment: "2026-07-28 01:30 PM",
    doctor: "Dr. Evelyn Ross",
    status: "Active",
    vitals: { bps: "135/85", intraocularPressure: "19 mmHg", visualAcuity: "20/40 L, 20/40 R" },
    prescription: { sphere: "+1.25 L, +1.00 R", cylinder: "SPH L, -0.25 R", axis: "0° L, 90° R", type: "Precision Optical Core", date: "2026-07-10" },
    history: [
      { date: "2026-07-10", type: "Clinical Eye Test", doctor: "Dr. Evelyn Ross", notes: "Wavefront scan displays minor peripheral distortion. Preparing mapping for core lenses." }
    ],
    billing: [
      { invoiceId: "INV-4230", date: "2026-07-10", items: "Wavefront Exam + Core Lenses", amount: 378, status: "Paid" }
    ]
  },
  {
    id: "P003",
    name: "Elena Rostova",
    age: 35,
    gender: "Female",
    phone: "(310) 555-0430",
    email: "elena@rostova-arch.com",
    insurance: "United Healthcare #UH-2009",
    referredBy: "Self-referred",
    complaint: "Glues reflections, daylight headaches during site visits.",
    lastVisit: "2026-05-15",
    nextAppointment: "2026-08-10 10:00 AM",
    doctor: "Dr. Clara Vance",
    status: "Active",
    vitals: { bps: "115/70", intraocularPressure: "15 mmHg", visualAcuity: "20/20 L, 20/15 R" },
    prescription: { sphere: "-0.75 L, -0.50 R", cylinder: "SPH L, SPH R", axis: "0° L, 0° R", type: "Solar Amber Lens", date: "2026-05-15" },
    history: [
      { date: "2026-05-15", type: "Full Pupil Exam", doctor: "Dr. Clara Vance", notes: "UV sensitivity indicated. Prescribed Amber UV shield lenses." }
    ],
    billing: [
      { invoiceId: "INV-4180", date: "2026-05-15", items: "Full Consultation + Polarized Lens", amount: 290, status: "Paid" }
    ]
  },
  {
    id: "P004",
    name: "Robert Chen",
    age: 63,
    gender: "Male",
    phone: "(212) 555-0812",
    email: "robert.chen@financecorp.net",
    insurance: "Medicare Plan B #MC-88310",
    referredBy: "Dr. Marcus Lin",
    complaint: "Gradual reduction in night vision contrast.",
    lastVisit: "2026-07-15",
    nextAppointment: "2026-07-23 09:30 AM",
    doctor: "Dr. Evelyn Ross",
    status: "Follow-up Required",
    vitals: { bps: "140/90", intraocularPressure: "22 mmHg", visualAcuity: "20/50 L, 20/40 R" },
    prescription: { sphere: "-4.50 L, -4.75 R", cylinder: "-1.25 L, -1.00 R", axis: "85° L, 95° R", type: "Cataract Consultation", date: "2026-07-15" },
    history: [
      { date: "2026-07-15", type: "Intraocular Pressure check", doctor: "Dr. Evelyn Ross", notes: "IOP is 22 mmHg (elevated). Dilated fundus exam shows early lens opacity." }
    ],
    billing: [
      { invoiceId: "INV-4301", date: "2026-07-15", items: "Tonometer IOP scan + Dilated Fundus", amount: 150, status: "Pending" }
    ]
  },
  {
    id: "P005",
    name: "Aria Montgomery",
    age: 19,
    gender: "Female",
    phone: "(718) 555-0455",
    email: "aria.m@columbia.edu",
    insurance: "BlueShield #BS-88371",
    referredBy: "Self-referred",
    complaint: "Progressive difficulty reading classroom boards.",
    lastVisit: "2026-06-20",
    nextAppointment: "2026-07-25 03:00 PM",
    doctor: "Dr. Marcus Lin",
    status: "Active",
    vitals: { bps: "110/72", intraocularPressure: "12 mmHg", visualAcuity: "20/60 L, 20/50 R" },
    prescription: { sphere: "-1.75 L, -1.50 R", cylinder: "-0.25 L, -0.25 R", axis: "180° L, 180° R", type: "Daily Hydra Contacts", date: "2026-06-20" },
    history: [
      { date: "2026-06-20", type: "Contact Lens Fitting", doctor: "Dr. Marcus Lin", notes: "Intake measurements map flat corneal curve. Fitted with Daily Hydra 1-day contacts." }
    ],
    billing: [
      { invoiceId: "INV-4215", date: "2026-06-20", items: "Fitting Exam + 2 Packs Hydra Contacts", amount: 185, status: "Paid" }
    ]
  },
  {
    id: "P006",
    name: "Arthur Pendelton",
    age: 72,
    gender: "Male",
    phone: "(310) 555-0722",
    email: "arthur.p@veterans.org",
    insurance: "VA Health #VH-11029",
    referredBy: "Dr. Clara Vance",
    complaint: "Cataract follow-up check. Vision stabilizer checks.",
    lastVisit: "2026-07-02",
    nextAppointment: "2026-07-27 11:00 AM",
    doctor: "Dr. Clara Vance",
    status: "Active",
    vitals: { bps: "130/80", intraocularPressure: "13 mmHg", visualAcuity: "20/20 L, 20/25 R" },
    prescription: { sphere: "-0.25 L, SPH R", cylinder: "SPH L, SPH R", axis: "0° L, 0° R", type: "Post-op check", date: "2026-07-02" },
    history: [
      { date: "2026-07-02", type: "Post-Op Scan", doctor: "Dr. Clara Vance", notes: "1-month check post cataract surgery. Excellent healing, corneal tissue clear." }
    ],
    billing: [
      { invoiceId: "INV-4252", date: "2026-07-02", items: "Post-operative Corneal Scan", amount: 0, status: "Paid" }
    ]
  }
];

export const mockInstruments = [
  { id: "INS-01", name: "Wavefront Autorefractor", branch: "Soho Studio", serial: "AR-9883-X", status: "Operational", lastServiced: "2026-03-10", nextCalibration: "2026-09-10" },
  { id: "INS-02", name: "Clinical Slit Lamp", branch: "Soho Studio", serial: "SL-1102-Y", status: "Operational", lastServiced: "2026-01-15", nextCalibration: "2026-07-15" }, // Overdue!
  { id: "INS-03", name: "OCT Retinal Scanner", branch: "Soho Studio", serial: "OCT-4493-Z", status: "Needs Calibration", lastServiced: "2025-11-20", nextCalibration: "2026-05-20" }, // Overdue!
  { id: "INS-04", name: "Non-Contact Tonometer", branch: "Brooklyn Loft", serial: "TONO-8821-W", status: "Operational", lastServiced: "2026-04-18", nextCalibration: "2026-10-18" },
  { id: "INS-05", name: "Digital Phoropter Matrix", branch: "Brooklyn Loft", serial: "PHO-3392-A", status: "Under Maintenance", lastServiced: "2026-07-12", nextCalibration: "2026-08-12" },
  { id: "INS-06", name: "Corneal Topographer", branch: "Beverly Hills Atelier", serial: "TOPO-4421-B", status: "Operational", lastServiced: "2026-02-28", nextCalibration: "2026-08-28" },
  { id: "INS-07", name: "Visual Field Analyzer", branch: "Beverly Hills Atelier", serial: "VFA-2291-C", status: "Retired", lastServiced: "2025-06-15", nextCalibration: "2026-01-15" }
];

export const mockInventory = [
  { sku: "FRM-LORA-BLK", name: "Lora Acetate (Charcoal)", category: "Frames", stock: 18, threshold: 5, supplier: "Mazzucchelli Italy", price: 189 },
  { sku: "FRM-AMB-SHD", name: "Solar Amber (Gold Edition)", category: "Frames", stock: 4, threshold: 5, supplier: "Luxottica Group", price: 210 }, // Low Stock!
  { sku: "LNS-BLUE-400", name: "Blue-Light Matrix Coating", category: "Lenses", stock: 85, threshold: 10, supplier: "Hoya Optics", price: 120 },
  { sku: "LNS-UV-ORNG", name: "UV Absorption orange shield", category: "Lenses", stock: 2, threshold: 5, supplier: "Zeiss International", price: 140 }, // Low Stock!
  { sku: "CNT-HYDRA-1D", name: "Daily Hydra Contacts (90 pack)", category: "Contact Lenses", stock: 45, threshold: 8, supplier: "CooperVision", price: 49 },
  { sku: "CNT-BIO-MNTH", name: "Bio-Clear Monthly Lenses", category: "Contact Lenses", stock: 24, threshold: 8, supplier: "Alcon Vision", price: 65 },
  { sku: "SLN-PURE-8OZ", name: "Ocular Hydration drops 8oz", category: "Solutions", stock: 3, threshold: 10, supplier: "Bausch & Lomb", price: 15 } // Low Stock!
];

export const mockOrders = [
  { id: "ORD-1021", patient: "Clarissa Vance", items: "Lora Acetate + Blue-Light Matrix", date: "2026-07-21", amount: 309, status: "Processing", payment: "Paid" },
  { id: "ORD-1022", patient: "Julian Sterling", items: "Aura Core Lens Fitting", date: "2026-07-20", amount: 378, status: "Ready for Pickup", payment: "Paid" },
  { id: "ORD-1023", patient: "Elena Rostova", items: "Solar Amber Polarized", date: "2026-07-19", amount: 290, status: "Shipped", payment: "Paid" },
  { id: "ORD-1024", patient: "Robert Chen", items: "Custom Bifocal Segment", date: "2026-07-18", amount: 150, status: "Processing", payment: "Unpaid" },
  { id: "ORD-1025", patient: "Aria Montgomery", items: "Daily Hydra 1-day (6 boxes)", date: "2026-07-15", amount: 294, status: "Completed", payment: "Paid" }
];

export const mockActivities = [
  { id: 1, time: "10 mins ago", type: "Patient", message: "New patient Aria Montgomery registered intake questionnaire" },
  { id: 2, time: "45 mins ago", type: "Instrument", message: "Instrument OCT Retinal Scanner flagged OVERDUE for service" },
  { id: 3, time: "2 hours ago", type: "Order", message: "Order #ORD-1023 status changed to: Shipped (Tracking #8829)" },
  { id: 4, time: "4 hours ago", type: "Billing", message: "Invoice INV-4209 paid successfully by Clarissa Vance" },
  { id: 5, time: "Yesterday", type: "System", message: "Daily backup completed. Soho database synced to HIPAA server" }
];

export const mockAlerts = [
  { id: "A1", type: "Instrument Calibration", message: "Clinical Slit Lamp (INS-02) is overdue for calibration.", date: "Overdue since 2026-07-15", critical: true },
  { id: "A2", type: "Instrument Calibration", message: "OCT Retinal Scanner (INS-03) is overdue for calibration.", date: "Overdue since 2026-05-20", critical: true },
  { id: "A3", type: "Inventory Warning", message: "Solar Amber (FRM-AMB-SHD) is below reorder threshold (4 left).", date: "Stock check today", critical: false },
  { id: "A4", type: "Inventory Warning", message: "Zeiss UV orange shield lenses are low (2 left).", date: "Stock check today", critical: false }
];
