export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  seller: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  description: string;
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`;

export const productCategories = [
  "All",
  "Medicines",
  "Equipment",
  "Supplements",
  "Mobility",
  "Devices",
  "First Aid",
  "Baby",
];

export const products: Product[] = [
  { id: "p1", name: "Digital Blood Pressure Monitor", price: 65, category: "Devices", image: img("photo-1584017911766-d451b3d0e843"), seller: "Harmony Pharmacy", rating: 4.7, reviews: 82, inStock: true, description: "Automatic upper-arm blood pressure monitor with memory for 2 users." },
  { id: "p2", name: "Pulse Oximeter", price: 22, category: "Devices", image: img("photo-1583912267550-d6c2ac3196c0"), seller: "VitaLab", rating: 4.6, reviews: 140, inStock: true, description: "Fingertip pulse oximeter with OLED display." },
  { id: "p3", name: "First Aid Kit — Family", price: 35, category: "First Aid", image: img("photo-1603398938378-e54eab446dde"), seller: "Harmony Pharmacy", rating: 4.8, reviews: 54, inStock: true, description: "42-piece family first-aid kit in a durable case." },
  { id: "p4", name: "Folding Wheelchair", price: 220, category: "Mobility", image: img("photo-1583911650428-2f9e5e2c6b12"), seller: "SafeHome Care", rating: 4.5, reviews: 21, inStock: true, description: "Lightweight foldable wheelchair with padded seat." },
  { id: "p5", name: "Adjustable Walking Stick", price: 18, category: "Mobility", image: img("photo-1600959907703-125ba1374a12"), seller: "SafeHome Care", rating: 4.4, reviews: 34, inStock: true, description: "Aluminium walking stick with anti-slip base." },
  { id: "p6", name: "Vitamin D3 5000 IU (90 tabs)", price: 15, category: "Supplements", image: img("photo-1584308666744-24d5c474f2ae"), seller: "Harmony Pharmacy", rating: 4.9, reviews: 210, inStock: true, description: "High-potency vitamin D3 for immunity and bone health." },
  { id: "p7", name: "Omega-3 Fish Oil (120 caps)", price: 22, category: "Supplements", image: img("photo-1607619056574-7b8d3ee536b2"), seller: "Harmony Pharmacy", rating: 4.7, reviews: 172, inStock: true, description: "1000 mg fish oil, molecularly distilled." },
  { id: "p8", name: "Digital Thermometer", price: 8, category: "Devices", image: img("photo-1584515979956-d9f6e5d09982"), seller: "Harmony Pharmacy", rating: 4.6, reviews: 300, inStock: true, description: "Fast-read digital thermometer, fever alarm." },
  { id: "p9", name: "Baby Nasal Aspirator", price: 12, category: "Baby", image: img("photo-1519689680058-324335c77eba"), seller: "Harmony Pharmacy", rating: 4.5, reviews: 47, inStock: true, description: "Gentle silicone bulb nasal aspirator for infants." },
  { id: "p10", name: "Nebulizer Machine", price: 55, category: "Equipment", image: img("photo-1580281657527-47f249e8f4df"), seller: "VitaLab", rating: 4.8, reviews: 62, inStock: false, description: "Compressor nebulizer for asthma and respiratory care." },
  { id: "p11", name: "Glucometer + 50 Strips", price: 45, category: "Devices", image: img("photo-1610725664285-7c57e6eeac3f"), seller: "Harmony Pharmacy", rating: 4.7, reviews: 88, inStock: true, description: "Complete blood glucose monitoring starter kit." },
  { id: "p12", name: "Compression Stockings", price: 28, category: "Mobility", image: img("photo-1616671276441-2f2c277b8bf6"), seller: "SafeHome Care", rating: 4.6, reviews: 41, inStock: true, description: "Graduated compression stockings, knee-high." },
  { id: "p13", name: "Paracetamol 500 mg (30 tabs)", price: 3, category: "Medicines", image: img("photo-1587854692152-cbe660dbde88"), seller: "Harmony Pharmacy", rating: 4.9, reviews: 502, inStock: true, description: "OTC pain and fever relief." },
  { id: "p14", name: "Hand Sanitizer 500 ml", price: 6, category: "First Aid", image: img("photo-1584744646570-1cf76fd28f74"), seller: "Harmony Pharmacy", rating: 4.7, reviews: 190, inStock: true, description: "70% alcohol hand sanitizer." },
  { id: "p15", name: "Sterile Gauze Pads (100pk)", price: 9, category: "First Aid", image: img("photo-1603398938378-e54eab446dde"), seller: "Harmony Pharmacy", rating: 4.8, reviews: 66, inStock: true, description: "Individually wrapped sterile gauze pads." },
  { id: "p16", name: "Baby Formula Stage 1", price: 24, category: "Baby", image: img("photo-1544553866-4d1cd0c0ecb0"), seller: "Harmony Pharmacy", rating: 4.6, reviews: 78, inStock: true, description: "Infant formula for 0-6 months." },
  { id: "p17", name: "Adult Diapers (Large, 20pk)", price: 18, category: "Baby", image: img("photo-1583912371929-2b5e40cb0f7f"), seller: "SafeHome Care", rating: 4.5, reviews: 52, inStock: true, description: "Ultra-absorbent adult diapers, large." },
  { id: "p18", name: "Portable Oxygen Concentrator", price: 750, category: "Equipment", image: img("photo-1580281657527-47f249e8f4df"), seller: "VitaLab", rating: 4.9, reviews: 12, inStock: true, description: "5L portable oxygen concentrator." },
  { id: "p19", name: "Wound Dressing Kit", price: 20, category: "First Aid", image: img("photo-1603398938378-e54eab446dde"), seller: "Harmony Pharmacy", rating: 4.7, reviews: 40, inStock: true, description: "Sterile wound care dressing kit." },
  { id: "p20", name: "Iron + Folic Acid (60 tabs)", price: 11, category: "Supplements", image: img("photo-1584308666744-24d5c474f2ae"), seller: "Harmony Pharmacy", rating: 4.8, reviews: 130, inStock: true, description: "Pregnancy support iron and folic acid supplement." },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
