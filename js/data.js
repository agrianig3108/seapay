const billData = {
  pln: {
    "512345678901": { name: "Agriani Guningsih", address: "Tangerang, Banten", period: "Desember 2026", amount: 245000, fine: 0, dueDate: "20 Des 2026", power: "1300 VA" },
    "512345678902": { name: "Devi Astriani", address: "Pamulang, Tangsel", period: "Desember 2026", amount: 412500, fine: 15000, dueDate: "20 Des 2026", power: "2200 VA" },
    "512345678903": { name: "Enjelika Dinda Rahmawati", address: "Serpong, Banten", period: "Desember 2026", amount: 185000, fine: 0, dueDate: "20 Des 2026", power: "900 VA" },
    "512345678904": { name: "Selvia Anita Sihombing", address: "Ciputat, Tangsel", period: "Desember 2026", amount: 680000, fine: 25000, dueDate: "20 Des 2026", power: "3500 VA" },
    "512345678905": { name: "Puji Rizkawati", address: "Cikupa, Tangerang", period: "Desember 2026", amount: 310000, fine: 0, dueDate: "20 Des 2026", power: "1300 VA" }
  },
  pdam: {
    "8801122334": { name: "Akmal Aji Saputra", address: "Tangerang, Banten", period: "Desember 2026", amount: 85000, fine: 0, dueDate: "25 Des 2026", usage: "18 m³" },
    "8801122335": { name: "Yudistira Yogendra", address: "Karawaci, Tangerang", period: "Desember 2026", amount: 120000, fine: 10000, dueDate: "25 Des 2026", usage: "24 m³" },
    "8801122336": { name: "Kururu", address: "BSD City, Tangsel", period: "Desember 2026", amount: 97500, fine: 0, dueDate: "25 Des 2026", usage: "20 m³" }
  },
  internet: {
    "122334455667": { name: "Agriani Guningsih", address: "Tangerang - IndiHome 50Mbps", period: "Desember 2026", amount: 375000, fine: 0, dueDate: "22 Des 2026" },
    "122334455668": { name: "Akmal Aji Saputra", address: "Jakarta - Biznet Home 100Mbps", period: "Desember 2026", amount: 420000, fine: 20000, dueDate: "22 Des 2026" },
    "122334455669": { name: "Yudistira Yogendra", address: "Tangsel - MyRepublic 30Mbps", period: "Desember 2026", amount: 265000, fine: 0, dueDate: "22 Des 2026" }
  },
  seminar: {
    "SEM2026TI01": { name: "Agriani Guningsih", address: "Seminar Nasional AI & Cloud - Unpam", period: "28 Des 2026", amount: 75000, fine: 0, dueDate: "26 Des 2026" },
    "EVT2026WEB2": { name: "Devi Astriani", address: "Workshop Frontend Modern 2026", period: "30 Des 2026", amount: 125000, fine: 0, dueDate: "28 Des 2026" },
    "CONF2026DEV": { name: "Kururu", address: "Indonesia Developer Conference", period: "10 Jan 2027", amount: 250000, fine: 0, dueDate: "05 Jan 2027" }
  }
};

const sppData = {
  "231011403007": {
    name: "Agriani Guningsih",
    major: "Teknik Informatika - Universitas Pamulang",
    semester: "2026/2027 Ganjil",
    items: [
      { id: 1, code: "986248962486431", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 300000, status: "paid" },
      { id: 2, code: "986248962486432", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 300000, status: "paid" },
      { id: 3, code: "986248962486433", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 300000, status: "unpaid" },
      { id: 4, code: "986248962486438", desc: "Tagihan UTS | Semester 20261", amount: 250000, status: "unpaid" },
      { id: 5, code: "986248962486435", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 300000, status: "unpaid" },
      { id: 6, code: "986248962486436", desc: "Praktikum Pemrograman Web", amount: 150000, status: "unpaid" },
      { id: 7, code: "986248962486437", desc: "Tagihan UAS | Semester 20261", amount: 250000, status: "unpaid" }
    ]
  },
  "231011403008": {
    name: "Enjelika Dinda Rahmawati",
    major: "Teknik Informatika - Universitas Pamulang",
    semester: "2026/2027 Ganjil",
    items: [
      { id: 1, code: "886248962486101", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 300000, status: "paid" },
      { id: 2, code: "886248962486102", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 300000, status: "unpaid" },
      { id: 3, code: "886248962486103", desc: "Tagihan UTS | Semester 20261", amount: 250000, status: "unpaid" },
      { id: 4, code: "886248962486104", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 300000, status: "unpaid" },
      { id: 5, code: "886248962486105", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 300000, status: "unpaid" },
      { id: 6, code: "886248962486106", desc: "Tagihan UAS | Semester 20261", amount: 250000, status: "unpaid" }
    ]
  },
  "231011403009": {
    name: "Selvia Anita Sihombing",
    major: "Sistem Informasi - Universitas Pamulang",
    semester: "2026/2027 Ganjil",
    items: [
      { id: 1, code: "776248962486201", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 320000, status: "paid" },
      { id: 2, code: "776248962486202", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 320000, status: "paid" },
      { id: 3, code: "776248962486203", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 320000, status: "paid" },
      { id: 4, code: "776248962486204", desc: "Tagihan UTS | Semester 20261", amount: 250000, status: "unpaid" },
      { id: 5, code: "776248962486205", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 320000, status: "unpaid" },
      { id: 6, code: "776248962486206", desc: "Tagihan UAS | Semester 20261", amount: 250000, status: "unpaid" }
    ]
  }
};

const providers = [
  { id: "telkomsel", name: "Telkomsel", color: "#E11D48", prefixes: ["0811", "0812", "0813", "0821", "0822", "0852", "0853"] },
  { id: "xl", name: "XL Axiata", color: "#0284C7", prefixes: ["0817", "0818", "0819", "0859", "0877", "0878"] },
  { id: "indosat", name: "Indosat Ooredoo", color: "#EAB308", prefixes: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"] },
  { id: "tri", name: "Tri (3)", color: "#7C3AED", prefixes: ["0895", "0896", "0897", "0898", "0899"] },
  { id: "smartfren", name: "Smartfren", color: "#DB2777", prefixes: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"] },
  { id: "axis", name: "Axis", color: "#9333EA", prefixes: ["0831", "0832", "0833", "0838"] }
];

const pulsaNominals = [10000, 25000, 50000, 100000, 200000];
const dataPackages = [
  { id: "p1", name: "Combo Sakti 10 GB / 30 Hari", price: 45000 },
  { id: "p2", name: "Internet Max 25 GB / 30 Hari", price: 78000 },
  { id: "p3", name: "Super Kuota 50 GB / 30 Hari", price: 120000 },
  { id: "p4", name: "Paket Pelajar 15 GB / 30 Hari", price: 35000 }
];