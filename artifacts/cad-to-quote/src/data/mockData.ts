export const DASHBOARD_STATS = {
  totalQuotes: 24,
  avgCost: 1240,
  commonMaterial: "Aluminum 6061",
  quotesThisMonth: 6,
};

export const COST_BREAKDOWN = [
  { name: "Material", value: 420, color: "hsl(var(--chart-1))" },
  { name: "Machining", value: 380, color: "hsl(var(--chart-2))" },
  { name: "Setup", value: 85, color: "hsl(var(--chart-3))" },
  { name: "Overhead", value: 115, color: "hsl(var(--chart-4))" },
];

export const DETECTED_FEATURES = {
  holes: 4,
  pockets: 2,
  surfaceFinishComplexity: "Medium",
  geometryScore: 7.2,
};

export const DFM_SUGGESTIONS = [
  {
    id: 1,
    title: "Reduce pocket depth",
    description: "The internal pocket on the bottom face exceeds a 4:1 depth-to-diameter ratio, requiring specialized tooling.",
    savings: 65,
    severity: "High",
  },
  {
    id: 2,
    title: "Use standard tolerance",
    description: "Tolerances of ±0.001\" on non-critical faces are increasing machining time. Standard ±0.005\" recommended.",
    savings: 180,
    severity: "High",
  },
  {
    id: 3,
    title: "Combine hole patterns",
    description: "Using identical thread pitches for the top flange and side mounts reduces tool changes.",
    savings: 45,
    severity: "Medium",
  },
  {
    id: 4,
    title: "Simplify surface finish",
    description: "Specifying Ra 32 globally instead of Ra 16 where not mechanically required.",
    savings: 95,
    severity: "Medium",
  },
  {
    id: 5,
    title: "Optimize material choice",
    description: "If weight is not strictly critical, switching from Titanium to Aluminum 7075 drastically reduces cost.",
    savings: 120,
    severity: "Low",
  },
];

export const HISTORY_DATA = [
  { id: "QT-1029", fileName: "bracket_v2.step", material: "Aluminum 6061", quantity: 50, cost: 1250, date: "2023-10-24", status: "Completed" },
  { id: "QT-1028", fileName: "housing_main.stl", material: "Steel 304", quantity: 10, cost: 3400, date: "2023-10-22", status: "In Production" },
  { id: "QT-1027", fileName: "motor_mount.step", material: "Titanium", quantity: 5, cost: 4100, date: "2023-10-18", status: "Completed" },
  { id: "QT-1026", fileName: "sensor_clip.step", material: "Nylon 12", quantity: 200, cost: 850, date: "2023-10-15", status: "Completed" },
  { id: "QT-1025", fileName: "base_plate.iges", material: "Aluminum 7075", quantity: 25, cost: 1600, date: "2023-10-10", status: "Draft" },
  { id: "QT-1024", fileName: "heat_sink.step", material: "Copper", quantity: 15, cost: 2150, date: "2023-10-05", status: "Completed" },
  { id: "QT-1023", fileName: "enclosure_top.step", material: "ABS", quantity: 100, cost: 1100, date: "2023-09-28", status: "Completed" },
];

export const CHAT_MESSAGES = [
  { role: "ai", content: "Hello! I'm your CAD quoting assistant. Upload a model or ask me about manufacturing costs." },
  { role: "user", content: "Why is the machining cost so high on the motor mount?" },
  { role: "ai", content: "I detected a deep pocket on the bottom face that requires a custom long-reach end mill. If you reduce the depth by 5mm, it would save approximately $120 per part." },
];
