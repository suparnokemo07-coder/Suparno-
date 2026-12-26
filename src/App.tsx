import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  ShoppingCart,
  Search,
  CheckCircle2,
  ChevronRight,
  Bot,
  Building2,
  Award,
  X,
  Plus,
  Minus,
  Trash2,
  Send,
  Factory,
  ArrowUpRight,
  HelpCircle,
  Menu,
  Package,
  Smartphone,
  Wrench,
  Globe,
  Layers,
  ExternalLink
} from 'lucide-react';
import WorkshopMap, { LocationTarget } from './components/WorkshopMap';

const LOGO_URL =
  '/assets/aistudio/Screenshot_2026-12-07-16-37-56-930_com.whatsapp-edit_1796701319823_1796717693242_1796717739890_1796719360254_1796779889138_1796953369306_1796953388635_1796959690719_1796961696513_1797828757122_1797835206549_c841d8a9.jpg';
const PRINCIPALS_WALL_URL = '/assets/aistudio/IMG_20261208_140132_f4a7cf7b.jpg';
const CUSTOMERS_WALL_URL = '/assets/aistudio/IMG_20261208_140155_801b7c5d.jpg';

const COMPANY_INFO = {
  name: 'PT. Sampurna Sistem Indonesia',
  slogan: 'Automation of your problem',
  building: 'Scientia Business Park, Tower II Lantai 2',
  street: 'Jl. Boulevard Gading Serpong Blok O/2, Serpong, Tangerang - Banten',
  workshopTitle: 'Workshop & Technical Center PT. Sampurna Sistem Indonesia',
  workshopAddress: 'Jl. Jambu, RT.002/RW.006, Buaran Indah, Kec. Tangerang, Kota Tangerang, Banten 15119',
  workshopPlusCode: 'RM93+QH Buaran Indah, Kota Tangerang, Banten',
  workshopMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Jambu+Buaran+Indah+Tangerang+15119+RM93%2BQH',
  officeMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Scientia+Business+Park+Tower+2+Gading+Serpong+Tangerang',
  phone: '(021)-55717989',
  whatsapp: '085773435238',
  whatsappUrl: 'https://wa.me/6285773435238',
  email: 'suparnokemo07@gmail.com'
};

const LOCATION_TARGETS: Record<'workshop' | 'office', LocationTarget> = {
  workshop: {
    id: 'workshop',
    label: 'Workshop',
    title: COMPANY_INFO.workshopTitle,
    address: COMPANY_INFO.workshopAddress,
    plusCode: COMPANY_INFO.workshopPlusCode,
    searchQuery: 'Jl. Jambu, Buaran Indah, Kec. Tangerang, Kota Tangerang, Banten 15119',
    mapsUrl: COMPANY_INFO.workshopMapsUrl
  },
  office: {
    id: 'office',
    label: 'Kantor Pusat',
    title: `Kantor Pusat · ${COMPANY_INFO.name}`,
    address: `${COMPANY_INFO.building}, ${COMPANY_INFO.street}`,
    searchQuery: 'Scientia Business Park Tower 2 Gading Serpong Tangerang Banten',
    mapsUrl: COMPANY_INFO.officeMapsUrl
  }
};

interface Product {
  id: string;
  name: string;
  model: string;
  category: string;
  image: string;
  power: string;
  capacity: string;
  precision: string;
  dimensions: string;
  warranty: string;
  origin: string;
  description: string;
  features: string[];
}

interface CartItem {
  product: Product;
  quantity: number;
}

const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Fully Automatic High-Speed Carton Sealer',
    model: 'SSI-CS 500 Pro',
    category: 'Carton Sealer',
    image: '/assets/aistudio/IMG_20240712_094701_752_b1281d03.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'GURKI Standard',
    description:
      'Mesin penyegel kardus (carton sealer) otomatis dengan sistem pelipatan flap atas otomatis. Dirancang untuk lini pengemasan akhir di pabrik makanan, minuman, farmasi, dan logistik.',
    features: [
      'Automatic Top & Bottom Flap Folding',
      'Siemens PLC Controller dengan Touch Screen HMI',
      'Mekanisme Penggantian Lakban Cepat (48–72 mm)',
      'Ketinggian & Lebar Kerja Dapat Disesuaikan'
    ]
  },
  {
    id: 'prod-2',
    name: 'High-Speed Automatic Carton Erector',
    model: 'SSI-CE 1200 FormMaster',
    category: 'Carton Erector',
    image: '/assets/aistudio/IMG_20250725_140457_007_2826fb8b.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'Germany & Taiwan Technology',
    description:
      'Mesin pembentuk kardus otomatis (carton erector) yang mengambil lembaran karton, membuka, melipat bagian bawah, dan menyegelnya secara presisi sebelum masuk ke jalur pengisian produk.',
    features: [
      'Kapasitas Magazine Hingga 150 Lembar Karton',
      'Sistem Pengambilan Vacuum Suction Cup',
      'Pelipatan & Penyegelan Bawah Otomatis',
      'Sensor Alarm Stok Karton Menipis'
    ]
  },
  {
    id: 'prod-3',
    name: 'VFFS Multi-Lane Bag Making & Filling Machine',
    model: 'SSI-BM 4000 PackPro',
    category: 'Bag Making',
    image: '/assets/aistudio/IMG_20260415_105350_2_ccda83b2.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'Japan & Indonesia',
    description:
      'Mesin pembuat kantong dan pengisi vertikal (Bag Making & Filling) untuk produk bubuk, granulat, permen, dan snack. Membentuk kantong dari roll film plastik otomatis dengan segel kedap udara.',
    features: [
      'Kompatibel Film PE, OPP/PE, PET/AL/PE',
      'Sabuk Penarik Film Berpenggerak Servo Kecepatan Tinggi',
      'Integrasi Date Coder & Opsi Nitrogen Flushing',
      'Material Kontak Food-Grade Stainless Steel 304'
    ]
  },
  {
    id: 'prod-4',
    name: 'High-Speed Horizontal Flow Wrapping Machine',
    model: 'SSI-HW 300 MasterWrap',
    category: 'Wrapping',
    image: '/assets/aistudio/IMG_20261211_151230_ae5a92c3.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'Taiwan Precision',
    description:
      'Mesin pembungkus horizontal (flow wrapper) berkecepatan tinggi untuk produk permen, biskuit, roti, dan barang padat lainnya dengan hasil kemasan bantal (pillow pack) yang rapi.',
    features: [
      'Kontrol Tiga Motor Servo untuk Sinkronisasi Maksimal',
      'Memori Resep Layar Sentuh untuk 100 Produk',
      'Fungsi Proteksi Anti-Potong Produk',
      'Rangka Stainless Steel Tahan Korosi'
    ]
  },
  {
    id: 'prod-5',
    name: 'Industrial Hard Candy Cleanroom Depositing Line',
    model: 'SSI-HC 500 CleanLine',
    category: 'Hard Candy & Gummy',
    image: '/assets/aistudio/IMG_20260921_171928_7c6b6100.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'TG MACHINE Standard',
    description:
      'Lini produksi mesin pembuat permen hard candy otomatis standar ruang bersih (cleanroom). Dilengkapi pemasakan kontinu, servo depositor presisi, rantai modular higienis, hingga cooling tunnel.',
    features: [
      'Sistem Pemasakan Kontinu Micro-Film Vacuum',
      'Mendukung Permen Dual-Color & Center-Filled',
      'Servo Depositor Presisi dengan Pelumasan Otomatis',
      'Panel Kontrol PLC Terpusat & Bodi Stainless 304'
    ]
  },
  {
    id: 'prod-6',
    name: 'Multi-Nozzle Hard Candy Forming & Depositing Unit',
    model: 'SSI-HC 300 NozzlePro',
    category: 'Hard Candy & Gummy',
    image: '/assets/aistudio/IMG_20260903_140156_9cf14289.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'TG MACHINE / JY Standard',
    description:
      'Unit pencetak dan penuang (multi-nozzle depositor) khusus permen hard candy berkapasitas menengah-tinggi dengan sistem pipa pemanas bertekanan dan manometer kontrol terintegrasi.',
    features: [
      'Manifold Multi-Nozzle Presisi Anti-Tetes',
      'Kontrol Tekanan & Suhu Sirup Gula Akurat',
      'Konstruksi Full Stainless Steel Food-Grade',
      'Mudah Dibersihkan & Dirawat di Lini Pabrik'
    ]
  },
  {
    id: 'prod-7',
    name: 'Automatic Gummy Starch Mogul & Depositing Unit',
    model: 'SSI-GM 200 Depositor',
    category: 'Hard Candy & Gummy',
    image: '/assets/aistudio/IMG-20260729-WA0035_1795447267173_955ea3fa.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'TG MACHINE Standard',
    description:
      'Mesin depositor khusus pembuatan gummy bertekstur kenyal menggunakan cetakan pati (starch mogul) atau cetakan silikon, lengkap dengan unit pendingin dan penaburan gula.',
    features: [
      'Pengisian Tray, Pencetakan & Penumpukan Otomatis',
      'Kontrol Nozzle Servo untuk Bentuk Gummy Presisi',
      'Hopper Berpemanas dengan Pengaduk Konstan',
      'Konstruksi Food-Grade Stainless Steel 304'
    ]
  },
  {
    id: 'prod-8',
    name: 'Industrial Roller & Modular Carton Conveyor System',
    model: 'SSI-CONV LinePro',
    category: 'Conveyor System',
    image: '/assets/aistudio/IMG_20260506_154931_847cf332.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'SSI Custom Engineered Indonesia',
    description:
      'Sistem konveyor industri (powered roller, modular belt, dan transfer diverter) rancangan khusus untuk menghubungkan jalur pengisian, checkweigher, carton erector, hingga carton sealer.',
    features: [
      'Rangka Aluminium Profil & Baja Powder-Coated Biru Industrial',
      'Integrasi Sensor Fotoelektrik & Pneumatik Diverter',
      'Kecepatan Variabel (Inverter) Sesuai Ritme Lini Produksi',
      'Tersedia Opsi Roller Gravity, Belt PVC & Food-Grade'
    ]
  },
  {
    id: 'prod-9',
    name: 'Automatic Heat Shrink Tunnel & Wrapper Machine',
    model: 'SSI-SH 4525 GurkiSeries',
    category: 'Shrink Machine',
    image: '/assets/aistudio/IMG_20261017_234511_e282e993.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'GURKI Standard',
    description:
      'Mesin shrink tunnel otomatis untuk penyusutan plastik kemasan POF, PVC, maupun PE secara merata pada produk makanan, minuman, kosmetik, dan multipack karton.',
    features: [
      'Sirkulasi Udara Panas Merata Dual-Blower',
      'Kecepatan Konveyor Roller Variabel (Inverter)',
      'Kompatibel Film POF, PVC & PE Shrink',
      'Konstruksi Kokoh dengan Roda Caster Pengunci'
    ]
  },
  {
    id: 'prod-10',
    name: 'Automatic Candy Cooking & Weighing System',
    model: 'SSI-CW 500 TG-System',
    category: 'Cooking & Weighing',
    image: '/assets/aistudio/IMG_20261214_140043_f753e9fd.jpg',
    power: 'Sesuai Permintaan',
    capacity: 'Sesuai Permintaan',
    precision: 'Sesuai Permintaan',
    dimensions: 'Sesuai Permintaan',
    warranty: '1 Tahun',
    origin: 'TG MACHINE Standard',
    description:
      'Sistem pemasakan dan penimbangan bahan baku otomatis (cooking & weighing) untuk lini produksi permen hard candy, gummy, dan sirup gula dengan tangki jaket uap ganda dan kontrol PLC.',
    features: [
      'Penimbangan Otomatis Load Cell Multi-Bahan',
      'Dual Jacketed Cooking Kettle Stainless Steel 304',
      'Panel Kontrol Touch Screen HMI & Monitoring Suhu',
      'Sistem Pemipaan Higienis & Katup Kontrol Terintegrasi'
    ]
  }
];

interface PrincipalItem {
  name: string;
  specialty: string;
  focus: string;
}

const PRINCIPALS: PrincipalItem[] = [
  { name: 'GURKI', specialty: 'Carton Erector & Sealer', focus: 'End-of-line packaging & shrink automation' },
  { name: 'SKILT', specialty: 'Labeling & Packaging Systems', focus: 'High-speed bottle & carton labeling' },
  { name: 'TG MACHINE', specialty: 'Hard Candy & Gummy Lines', focus: 'Confectionery cookers, depositors & starch mogul' },
  { name: 'ESM MACHINERY', specialty: 'Packaging & Processing', focus: 'Integrated food & beverage factory lines' },
  { name: 'FANCHI TECHNOLOGY', specialty: 'Inspection & Checkweigher', focus: 'Metal detector, checkweigher & X-ray QC' },
  { name: 'SAMSPACK', specialty: 'Automated Case Packing', focus: 'Secondary & tertiary packaging machinery' },
  { name: 'KenHigh', specialty: 'Wrapping Automation', focus: 'High-efficiency pillow & overwrapping systems' },
  { name: 'RUIPUHUA', specialty: 'Horizontal Flow Wrapping', focus: 'Multi-servo flow pack for candy, bakery & snacks' },
  { name: 'JY', specialty: 'Confectionery Machinery', focus: 'Specialized candy forming & processing equipment' },
  { name: 'CHANTEC PACK', specialty: 'VFFS Bag Making & Filling', focus: 'Vertical form-fill-seal & multihead weighers' },
  { name: 'MAX SEN', specialty: 'Handling & Conveyor Automation', focus: 'Smart sorting, palletizing & conveying lines' },
  { name: 'VIDEOJET', specialty: 'Industrial Coding & Marking', focus: 'Continuous inkjet, laser & thermal date printers' }
];

const CUSTOMERS: string[] = [
  'PT Agel Langgeng',
  'Kapal Api Global',
  'Indofood CBP',
  "L'Oréal",
  'Fonterra',
  'Nutrifood',
  "Arnott's",
  'Kao',
  'Paragon Technology & Innovation',
  'PT. Dolphin Food & Beverages',
  'Otsuka (PT Amerta Indah Otsuka)',
  'SFP',
  'MCdeli',
  'PT. Indolakto',
  'Garudafood',
  'Universal Robina Corporation',
  'Danone Nutricia',
  'Godrej Indonesia',
  'Serena',
  'Momogi',
  'Sari Roti',
  'Yamazaki MyRoti',
  'Mr. Bread',
  'Brightfoods International',
  'Yupi',
  'Agricon',
  'Energizer',
  'Yummy Bites',
  'OT (Go Beyond)',
  'Primera Panko',
  'UCE (United Cleaning Enterprise)',
  'Reckitt',
  'Mayora',
  'Tempo Scan',
  'Akasha International',
  'Lotte',
  'KraftHeinz',
  'Wipro',
  'Ecolab',
  'Best',
  'Gaga',
  'PT. Chemco Harapan Nusantara'
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeMapTargetId, setActiveMapTargetId] = useState<'workshop' | 'office'>('workshop');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState<boolean>(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const [quoteForm, setQuoteForm] = useState({
    name: '',
    company: '',
    email: '',
    whatsapp: '',
    industry: 'Makanan & Confectionery (Permen/Gummy)',
    location: 'Tangerang / Jabodetabek',
    message: ''
  });
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  const [aiChatOpen, setAiChatOpen] = useState<boolean>(false);
  const [aiMessages, setAiMessages] = useState<Array<{ role: 'user' | 'model'; text: string }>>([
    {
      role: 'model',
      text: 'Halo! Saya Sampurna AI Expert dari PT. Sampurna Sistem Indonesia ("Automation of your problem"). Silakan konsultasikan kebutuhan mesin Carton Sealer, Carton Erector, Bag Making, Wrapping, Shrink Machine, Conveyor System, Cooking & Weighing, maupun lini produksi permen Hard Candy & Gummy untuk pabrik Anda.'
    }
  ]);
  const [aiInput, setAiInput] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `SSI-RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setTrackingId(id);
    setQuoteSubmitted(true);
  };

  const handleAiSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim() || aiLoading) return;

    const userMsg = aiInput.trim();
    setAiInput('');
    setAiMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai-consultant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsg,
          history: aiMessages.slice(-6)
        })
      });
      const data = await res.json();
      if (data.error) {
        setAiMessages((prev) => [...prev, { role: 'model', text: `Maaf: ${data.error}` }]);
      } else {
        setAiMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      }
    } catch {
      setAiMessages((prev) => [
        ...prev,
        { role: 'model', text: 'Terjadi kendala koneksi ke server AI. Silakan coba beberapa saat lagi.' }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-700 selection:text-white">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      {/* TOP NAVIGATION BAR (Strict 3-zone contract) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Official SSI Logo + Single-Line Wordmark */}
          <a href="#" className="flex items-center gap-3 whitespace-nowrap shrink-0">
            <img
              src={LOGO_URL}
              alt="Logo SSI PT. Sampurna Sistem Indonesia"
              className="h-9 w-auto object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-blue-950 whitespace-nowrap shrink-0">
              {COMPANY_INFO.name}
            </span>
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#katalog"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Katalog Mesin
            </a>
            <a
              href="#principal"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Principal
            </a>
            <a
              href="#profil"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Profil Perusahaan
            </a>
            <a
              href="#klien"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Klien Kami
            </a>
            <a
              href="#kontak"
              className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kontak
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => (totalCartItems > 0 ? setIsCartOpen(true) : setIsQuoteModalOpen(true))}
              className="px-5 py-2.5 text-xs font-bold text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              {totalCartItems > 0 ? `Penawaran (${totalCartItems})` : 'Minta Penawaran'}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu navigasi"
              className="lg:hidden p-2 text-slate-700 hover:text-blue-700 rounded-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-blue-100 px-6 py-4 space-y-3">
            <a href="#katalog" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-blue-700 py-1">Katalog Mesin</a>
            <a href="#principal" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-blue-700 py-1">Principal</a>
            <a href="#profil" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-blue-700 py-1">Profil Perusahaan</a>
            <a href="#klien" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-blue-700 py-1">Klien Kami</a>
            <a href="#kontak" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-blue-700 py-1">Kontak</a>
          </div>
        )}
      </header>

      {/* HERO SECTION (Blue-Dominated Deep Royal Navy & Cobalt Gradient) */}
      <section className="relative overflow-hidden bg-blue-950 text-white pt-16 pb-24 border-b border-blue-900">
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_packaging_factory_1798299724390.jpg"
            alt="Lini Otomasi Mesin Packaging dan Confectionery PT. Sampurna Sistem Indonesia"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-blue-900/85 to-blue-950/95" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-sky-300">
              <span>{COMPANY_INFO.name}</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.slogan}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.1] max-w-2xl [text-wrap:balance]">
              Otomasi Mesin Packaging <span className="text-sky-300">untuk Lini Produksi Anda</span>
            </h1>

            <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-xl">
              Mitra rekayasa mesin industri untuk kebutuhan <strong className="text-white">Carton Sealer, Carton Erector, Bag Making, Flow Wrapping, Conveyor System, Mesin Labeling, Check Weigher, Filling, X-Ray</strong>, serta lini produksi permen <strong className="text-white">Hard Candy & Gummy</strong> berstandar manufaktur modern.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#katalog"
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors shadow-lg shadow-blue-950/40 flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Jelajahi Katalog Mesin</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => setAiChatOpen(true)}
                className="px-6 py-3.5 rounded-xl bg-blue-900/80 border border-blue-700 text-white font-semibold text-sm hover:bg-blue-800 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Bot className="w-4 h-4 text-sky-300" />
                <span>Konsultasi AI Spesifikasi</span>
              </button>
            </div>
          </div>

          {/* Hero Official Company & Slogan Card */}
          <div className="lg:col-span-5 flex">
            <div className="bg-white text-slate-900 border border-blue-200 rounded-2xl p-7 shadow-2xl w-full flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-5 gap-4">
                <img
                  src={LOGO_URL}
                  alt="Logo Resmi SSI"
                  className="h-12 w-auto object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="text-right">
                  <p className="text-xs font-bold text-blue-700">{COMPANY_INFO.slogan}</p>
                  <p className="text-xs text-slate-500">Serpong, Tangerang - Banten</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">End-of-Line Packaging & Conveyor Systems</strong>
                    <span className="text-xs text-slate-600">Carton Sealer, Carton Erector, Bag Making, Flow Wrapping & Roller Conveyor otomatis.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Confectionery & Gummy Production Line</strong>
                    <span className="text-xs text-slate-600">Lini masak kontinu, depositor permen hard candy, dan starch mogul gummy.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">{COMPANY_INFO.building}</strong>
                    <span className="text-xs text-slate-600">{COMPANY_INFO.street}</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors"
                  >
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <span className="font-mono tabular-nums">WA: {COMPANY_INFO.whatsapp}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>

              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <span>Ajukan Permintaan Penawaran</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Column Quantitative Strip below Hero Split */}
        <div className="max-w-7xl mx-auto px-6 relative z-10 mt-14 pt-8 border-t border-blue-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-white block tabular-nums">12 Principal</span>
            <span className="text-xs text-blue-200">Mitra Manufaktur Mesin Global</span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-white block tabular-nums">42+ Korporasi</span>
            <span className="text-xs text-blue-200">Klien FMCG, Pangan & Farmasi</span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-white block">Modern & Handal</span>
            <span className="text-xs text-blue-200">Mesin Industri Standar Otomasi</span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-white block tabular-nums">24/7 Support</span>
            <span className="text-xs text-blue-200">Dukungan Teknisi & Sparepart</span>
          </div>
        </div>
      </section>

      {/* KATALOG PRODUK MESIN PACKAGING & PERMEN */}
      <section id="katalog" className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2">
            <span className="text-blue-700 text-sm font-semibold block">Katalog Produk Resmi</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight [text-wrap:balance]">
              Mesin Packaging & Lini Permen Industri
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Cari carton sealer, shrink, cooking, gummy..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
              />
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <ShoppingCart className="w-4 h-4 text-blue-700" />
              <span>Keranjang RFQ ({totalCartItems})</span>
            </button>
          </div>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-200">
          {['Semua', 'Carton Sealer', 'Carton Erector', 'Bag Making', 'Wrapping', 'Shrink Machine', 'Conveyor System', 'Cooking & Weighing', 'Hard Candy & Gummy'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-blue-700 hover:border-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <Package className="w-12 h-12 text-blue-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">Mesin tidak ditemukan</h3>
            <p className="text-xs text-slate-500">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-500 transition-colors flex flex-col group shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-blue-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{product.model}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="space-y-2 py-3 border-y border-slate-100 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Spesifikasi:</span>
                      <span className="text-slate-900 font-semibold">Sesuai Permintaan</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Kapasitas & Dimensi:</span>
                      <span className="text-slate-900 font-semibold">Sesuai Permintaan</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Garansi:</span>
                      <span className="text-blue-700 font-semibold tabular-nums">{product.warranty}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      onClick={() => setActiveProductModal(product)}
                      className="flex-1 py-2.5 px-3 bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-800 font-semibold text-xs rounded-xl transition-colors text-center whitespace-nowrap"
                    >
                      Spesifikasi Detail
                    </button>
                    <button
                      onClick={() => addToCart(product)}
                      className="py-2.5 px-4 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Tambah RFQ</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* LAYANAN & SLOGAN SECTION */}
      <section id="layanan" className="py-20 bg-blue-50/70 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14 space-y-2">
            <span className="text-blue-700 text-sm font-semibold block">{COMPANY_INFO.slogan}</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight [text-wrap:balance]">
              Keunggulan Layanan PT. Sampurna Sistem Indonesia
            </h2>
            <p className="text-sm text-slate-600">
              Pendekatan menyeluruh mulai dari konsultasi kapasitas produksi, integrasi lini pengemasan, hingga dukungan purna jual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-blue-100 p-8 rounded-2xl space-y-4">
              <div className="text-sm font-extrabold text-blue-700 font-mono">01. End-of-Line Packaging</div>
              <h3 className="text-xl font-bold text-slate-900">Otomasi Karton, Kemasan & Conveyor</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Integrasi Carton Erector, Bag Making, Horizontal Flow Wrapping, Conveyor System, hingga Carton Sealer otomatis untuk menghilangkan bottleneck di lini akhir pabrik.
              </p>
              <div className="pt-2 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" /> Efisiensi Tenaga Kerja hingga 60%</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" /> Kecepatan Stabil 24 Jam Non-Stop</div>
              </div>
            </div>

            <div className="bg-white border border-blue-100 p-8 rounded-2xl space-y-4">
              <div className="text-sm font-extrabold text-blue-700 font-mono">02. Confectionery Line</div>
              <h3 className="text-xl font-bold text-slate-900">Produksi Hard Candy & Gummy</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Paket lengkap mesin pembuat permen keras dan gummy (jeli) dengan kontrol suhu presisi, starch mogul, dan cetakan silikon higienis.
              </p>
              <div className="pt-2 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" /> Material Food-Grade Stainless Steel 304</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" /> Akurasi Berat Deposit ±1%</div>
              </div>
            </div>

            <div className="bg-white border border-blue-100 p-8 rounded-2xl space-y-4">
              <div className="text-sm font-extrabold text-blue-700 font-mono">03. Technical After-Sales</div>
              <h3 className="text-xl font-bold text-slate-900">Instalasi & Garansi Sparepart</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tim engineering berpengalaman yang berbasis di Serpong, Tangerang siap menangani instalasi, commissioning, serta pelatihan operator pabrik Anda.
              </p>
              <div className="pt-2 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" /> Pelatihan Operator di Lokasi Pabrik</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" /> Ketersediaan Suku Cadang Resmi</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPAL RESMI PT. SSI SECTION */}
      <section id="principal" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-blue-700 text-sm font-semibold block">Jaringan Teknologi Global</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight [text-wrap:balance]">
                Principal Resmi PT. Sampurna Sistem Indonesia
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bermitra resmi dengan 12 produsen mesin pengemasan, inspeksi kualitas, coding, dan confectionery terkemuka dunia untuk menjamin suku cadang orisinal dan garansi pabrik.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-4 py-2.5 rounded-xl shrink-0">
              <Globe className="w-4 h-4 text-blue-700" />
              <span>12 Principal Tersertifikasi</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Foto Resmi Dinding Principal */}
            <div className="lg:col-span-5">
              <div className="bg-blue-950 rounded-2xl overflow-hidden border border-blue-900 shadow-lg">
                <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                  <img
                    src={PRINCIPALS_WALL_URL}
                    alt="Daftar Principal Resmi PT. Sampurna Sistem Indonesia: GURKI, SKILT, TG MACHINE, ESM Machinery, FANCHI Technology, SAMSPACK, KenHigh, RUIPUHUA, JY, CHANTEC PACK, MAX SEN, VIDEOJET"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 text-white space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                    <Layers className="w-4 h-4" />
                    <span>Kemitraan Resmi Lintas Spesialisasi</span>
                  </div>
                  <p className="text-xs text-blue-100 leading-relaxed">
                    Seluruh unit mesin dari principal kami didukung instalasi, commissioning, dan persediaan suku cadang oleh teknisi yang handal dan profesional.
                  </p>
                </div>
              </div>
            </div>

            {/* Direktori 12 Principal */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {PRINCIPALS.map((principal, idx) => (
                <div
                  key={principal.name}
                  className="bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 rounded-xl p-4 transition-colors flex flex-col justify-between space-y-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono font-bold text-blue-700 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 truncate">{principal.specialty}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-blue-950 tracking-tight">{principal.name}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{principal.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROFIL PERUSAHAAN & ALAMAT RESMI */}
      <section id="profil" className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={LOGO_URL}
                alt="Logo PT. Sampurna Sistem Indonesia"
                className="h-14 w-auto object-contain bg-white p-2 rounded-xl border border-blue-100 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-blue-700 text-xs font-bold block">{COMPANY_INFO.slogan}</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight">
                  {COMPANY_INFO.name}
                </h2>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              PT. Sampurna Sistem Indonesia merupakan perusahaan penyedia solusi otomasi mesin industri terpercaya di Indonesia. Kami berfokus pada penyediaan mesin pengemasan modern—meliputi <strong className="text-slate-900">Carton Sealer, Carton Erector, Bag Making, Wrapping, Conveyor System</strong>—serta mesin pembuat permen <strong className="text-slate-900">Hard Candy & Gummy</strong> untuk pabrik makanan, minuman, farmasi, dan barang konsumsi.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-1.5">
                <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
                  <Award className="w-4 h-4" />
                  <span>Standar Industri</span>
                </div>
                <p className="text-xs text-slate-600">Seluruh mesin memenuhi standar higienis pangan (Food Grade) dan efisiensi energi modern.</p>
              </div>
              <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-1.5">
                <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
                  <Wrench className="w-4 h-4" />
                  <span>Dukungan Teknis</span>
                </div>
                <p className="text-xs text-slate-600">Layanan purna jual terpadu dari tim teknisi lokal di Tangerang untuk seluruh Indonesia.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-blue-950 text-white border border-blue-900 p-8 rounded-2xl space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-blue-800 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Kantor Pusat & Kontak Resmi</h3>
                  <p className="text-xs text-sky-300 mt-0.5">{COMPANY_INFO.name}</p>
                </div>
                <Building2 className="w-6 h-6 text-sky-300 shrink-0" />
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">{COMPANY_INFO.building}</strong>
                    <span className="text-blue-100 text-xs sm:text-sm leading-relaxed block">
                      {COMPANY_INFO.street}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Telepon Kantor</strong>
                    <a
                      href="tel:02155717989"
                      className="text-sky-300 hover:text-white transition-colors font-mono tabular-nums"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Smartphone className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">WhatsApp Sales & Konsultasi</strong>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-300 hover:text-white transition-colors font-mono tabular-nums"
                    >
                      {COMPANY_INFO.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Email Penawaran Resmi</strong>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sky-300 hover:text-white transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-colors"
                >
                  Ajukan Penawaran (RFQ)
                </button>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-blue-900 hover:bg-blue-800 border border-blue-700 text-white font-bold text-xs rounded-xl transition-colors text-center"
                >
                  Chat WhatsApp {COMPANY_INFO.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ALAMAT WORKSHOP & PETA LOKASI GOOGLE MAPS */}
        <div id="workshop" className="mt-14 bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-blue-700 text-xs font-bold block">Workshop & Perakitan Mesin</span>
                  <h3 className="text-2xl font-extrabold text-blue-950 tracking-tight">
                    Alamat Workshop PT. SSI
                  </h3>
                </div>

                <div className="bg-blue-50/80 border border-blue-100 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <strong className="text-sm text-slate-900 block">
                        Workshop Buaran Indah · Tangerang
                      </strong>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {COMPANY_INFO.workshopAddress}
                      </p>
                      <p className="text-xs font-mono text-blue-800 font-semibold">
                        Plus Code: {COMPANY_INFO.workshopPlusCode}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>Perakitan & Pengujian Lini Conveyor System</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>Kalibrasi Mesin Packaging & Confectionery Sebelum Pengiriman</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>Stok Suku Cadang Resmi & Layanan Perbaikan Teknis</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveMapTargetId('workshop')}
                    className={`flex-1 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                      activeMapTargetId === 'workshop'
                        ? 'bg-blue-700 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                  >
                    Peta Workshop (Buaran Indah)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMapTargetId('office')}
                    className={`flex-1 px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                      activeMapTargetId === 'office'
                        ? 'bg-blue-700 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                  >
                    Peta Kantor Pusat (Serpong)
                  </button>
                </div>

                <a
                  href={LOCATION_TARGETS[activeMapTargetId].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <span>Buka Lokasi {LOCATION_TARGETS[activeMapTargetId].label} di Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Peta Interaktif Google Maps */}
            <div className="lg:col-span-7">
              <div className="w-full h-[380px] sm:h-[420px] rounded-2xl overflow-hidden border border-blue-200 bg-slate-100 shadow-inner">
                <WorkshopMap
                  activeLocation={LOCATION_TARGETS[activeMapTargetId]}
                  onQuotaExceeded={() => setMapsQuotaExceeded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KLIEN / OUR CUSTOMERS & TESTIMONI */}
      <section id="klien" className="py-20 bg-blue-50/70 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-blue-700 text-sm font-semibold block">Our Customers · Rekam Jejak Nyata</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight [text-wrap:balance]">
                Dipercaya 42+ Perusahaan Manufaktur Terkemuka
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Mesin packaging, conveyor system, hingga lini produksi industri dari PT. Sampurna Sistem Indonesia telah beroperasi dan dipercaya oleh berbagai perusahaan manufaktur terkemuka berskala nasional maupun multinasional.
              </p>
            </div>

            {/* Foto Resmi Dinding Our Customers PT. SSI */}
            <div className="lg:col-span-6">
              <div className="bg-white p-2.5 rounded-2xl border border-blue-200 shadow-md">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src={CUSTOMERS_WALL_URL}
                    alt="Dinding Our Customers PT. Sampurna Sistem Indonesia yang menampilkan 42 perusahaan klien terkemuka"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-2 pt-2.5 pb-1 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-bold text-blue-950">Our Customers Wall · PT. Sampurna Sistem Indonesia</span>
                  <span className="font-mono text-blue-700 font-semibold tabular-nums">42 Perusahaan Terverifikasi</span>
                </div>
              </div>
            </div>
          </div>

          {/* Grid Direktori Lengkap 42 Klien */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-12">
            {CUSTOMERS.map((clientName) => (
              <div
                key={clientName}
                className="bg-white border border-blue-100 hover:border-blue-400 px-3.5 py-3 rounded-xl flex items-center gap-2 transition-colors shadow-xs"
              >
                <Factory className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                <span className="text-xs font-bold text-slate-900 leading-snug">{clientName}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-blue-100 p-8 rounded-2xl space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">
                "Mesin Carton Erector, Conveyor System, dan Carton Sealer dari PT. Sampurna Sistem Indonesia memangkas waktu pengemasan akhir kami hingga 50%. Masalah antrean kardus selesai sesuai slogan mereka, Automation of your problem."
              </p>
              <div className="pt-2 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900">Hendra Setiawan</h4>
                <p className="text-xs text-slate-500">Plant Manager Manufaktur Pangan · Tangerang</p>
              </div>
            </div>

            <div className="bg-white border border-blue-100 p-8 rounded-2xl space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">
                "Lini mesin Hard Candy & Gummy serta Horizontal Flow Wrapper yang disuplai tim Serpong berjalan sangat stabil. Hasil cetakan permen konsisten dan dukungan teknisnya cepat."
              </p>
              <div className="pt-2 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900">Anita Rahmawati</h4>
                <p className="text-xs text-slate-500">Head of Confectionery Production · Jawa Barat</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-blue-700 text-sm font-semibold block">Informasi Teknis</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight [text-wrap:balance]">
            Pertanyaan yang Sering Diajukan
          </h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'Apa saja mesin packaging dan otomasi yang disediakan PT. Sampurna Sistem Indonesia?',
              a: 'Kami menyediakan Carton Sealer, Carton Erector, VFFS Bag Making Machine, Horizontal Flow Wrapping Machine, Conveyor System (roller & modular belt), serta lini produksi permen Hard Candy & Gummy lengkap dari 12 principal global resmi.'
            },
            {
              q: 'Di mana alamat kantor pusat, workshop, dan kontak resmi PT. Sampurna Sistem Indonesia?',
              a: 'Kantor pusat kami berlokasi di Scientia Business Park, Tower II Lantai 2, Jl. Boulevard Gading Serpong Blok O/2, Serpong, Tangerang - Banten, dan workshop kami berada di Jl. Jambu, RT.002/RW.006, Buaran Indah, Kec. Tangerang, Kota Tangerang, Banten 15119 (RM93+QH). Anda dapat menghubungi kami melalui WhatsApp 085773435238, Telepon (021)-55717989, atau email ke suparnokemo07@gmail.com.'
            },
            {
              q: 'Apakah tersedia layanan instalasi, uji coba, dan pelatihan operator?',
              a: 'Ya, setiap pengadaan mesin disertai layanan instalasi di pabrik Anda, uji coba produksi (commissioning), serta pelatihan operasional dan perawatan bagi operator.'
            },
            {
              q: 'Bagaimana cara mendapatkan penawaran harga (RFQ) resmi?',
              a: 'Pilih mesin dari katalog lalu klik "Tambah RFQ", atau langsung klik tombol "Minta Penawaran" untuk mengisi detail kebutuhan pabrik Anda. Tim kami akan merespons dalam 1x24 jam.'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <h3 className="text-slate-900 font-bold text-base flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-blue-700 shrink-0" />
                <span>{item.q}</span>
              </h3>
              <p className="text-sm text-slate-600 pl-8 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="kontak" className="bg-blue-950 text-blue-100 border-t border-blue-900 pt-16 pb-12 text-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="inline-block bg-white px-3 py-2 rounded-xl">
              <img
                src={LOGO_URL}
                alt="Logo PT. Sampurna Sistem Indonesia"
                className="h-9 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">{COMPANY_INFO.name}</h4>
              <p className="text-xs text-sky-300 font-semibold mt-0.5">{COMPANY_INFO.slogan}</p>
            </div>
            <p className="text-xs text-blue-200 leading-relaxed">
              Solusi mesin packaging otomatis (Carton Sealer, Erector, Bag Making, Wrapping, Conveyor System) dan lini mesin pembuat permen Hard Candy & Gummy.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">Katalog Mesin</h4>
            <ul className="space-y-2 text-xs text-blue-200">
              <li><a href="#katalog" className="hover:text-white transition-colors">Carton Sealer & Erector</a></li>
              <li><a href="#katalog" className="hover:text-white transition-colors">Bag Making & Flow Wrapping</a></li>
              <li><a href="#katalog" className="hover:text-white transition-colors">Conveyor System</a></li>
              <li><a href="#katalog" className="hover:text-white transition-colors">Hard Candy & Gummy Line</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">Navigasi</h4>
            <ul className="space-y-2 text-xs text-blue-200">
              <li><a href="#principal" className="hover:text-white transition-colors">Principal Resmi</a></li>
              <li><a href="#profil" className="hover:text-white transition-colors">Profil Perusahaan</a></li>
              <li><a href="#klien" className="hover:text-white transition-colors">Klien Manufaktur (42+)</a></li>
              <li>
                <button
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="hover:text-white transition-colors text-left"
                >
                  Formulir Penawaran Harga
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">Alamat & Kontak Resmi</h4>
            <p className="text-xs leading-relaxed text-blue-200">
              <strong className="text-white block">Kantor Pusat: {COMPANY_INFO.building}</strong>
              {COMPANY_INFO.street}
              <strong className="text-white block mt-2">Workshop: Buaran Indah</strong>
              {COMPANY_INFO.workshopAddress}
              <br />
              <span className="inline-block mt-2 tabular-nums">Telp: {COMPANY_INFO.phone}</span>
              <br />
              <span className="inline-block mt-1">
                WhatsApp:{' '}
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-300 hover:text-white underline underline-offset-2 font-mono tabular-nums"
                >
                  {COMPANY_INFO.whatsapp}
                </a>
              </span>
              <br />
              <span className="inline-block mt-1">
                Email:{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-sky-300 hover:text-white underline underline-offset-2"
                >
                  {COMPANY_INFO.email}
                </a>
              </span>
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-blue-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-300">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. {COMPANY_INFO.slogan}.</p>
          <div className="flex gap-6">
            <a href="#profil" className="hover:text-white transition-colors">Profil Perusahaan</a>
            <a href="#katalog" className="hover:text-white transition-colors">Katalog Produk</a>
          </div>
        </div>
      </footer>

      {/* FLOATING AI CONSULTANT BUTTON */}
      <button
        onClick={() => setAiChatOpen(true)}
        className="fixed bottom-5 right-5 z-40 bg-blue-700 hover:bg-blue-800 text-white font-bold px-4 py-3.5 rounded-full shadow-xl flex items-center gap-2.5 transition-transform hover:scale-105"
        title="Tanya AI Konsultan Mesin"
      >
        <Bot className="w-5 h-5 text-sky-300" />
        <span className="hidden sm:inline text-xs font-bold whitespace-nowrap">Tanya AI Expert</span>
      </button>

      {/* AI CONSULTANT CHAT MODAL */}
      {aiChatOpen && (
        <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-blue-200 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[580px]">
            <div className="p-4 bg-blue-950 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-700 text-white flex items-center justify-center">
                  <Bot className="w-5 h-5 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Sampurna AI Expert</h3>
                  <span className="text-[11px] text-sky-300 block">{COMPANY_INFO.slogan}</span>
                </div>
              </div>
              <button
                onClick={() => setAiChatOpen(false)}
                aria-label="Tutup AI Konsultan"
                className="p-1.5 text-blue-200 hover:text-white rounded-lg hover:bg-blue-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-blue-700 text-white font-medium rounded-br-none'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 text-slate-500 p-3 rounded-xl text-xs">
                    AI Expert sedang menganalisis kebutuhan mesin Anda...
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 bg-white border-t border-slate-200">
              <form onSubmit={handleAiSend} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Tanya soal carton sealer, gummy line, bag maker..."
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
                <button
                  type="submit"
                  disabled={aiLoading}
                  aria-label="Kirim pesan"
                  className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl transition-colors flex items-center justify-center disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT SPEC DETAIL MODAL */}
      {activeProductModal && (
        <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-blue-700 block mb-1">
                  {activeProductModal.category} · {activeProductModal.model}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{activeProductModal.name}</h3>
              </div>
              <button
                onClick={() => setActiveProductModal(null)}
                aria-label="Tutup spesifikasi"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-blue-50">
                <img
                  src={activeProductModal.image}
                  alt={activeProductModal.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">Deskripsi Mesin</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeProductModal.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 block">Model Mesin</span>
                  <span className="text-sm font-bold text-slate-900 font-mono">{activeProductModal.model}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 block">Kebutuhan Daya</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums">{activeProductModal.power}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 block">Kapasitas Produksi</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums">{activeProductModal.capacity}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 block">Akurasi / Presisi</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums">{activeProductModal.precision}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 block">Dimensi Fisik</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums">{activeProductModal.dimensions}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs text-slate-500 block">Garansi & Asal</span>
                  <span className="text-sm font-bold text-slate-900">
                    {activeProductModal.warranty} ({activeProductModal.origin})
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3">Fitur Unggulan</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProductModal.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs text-slate-700 bg-blue-50/70 p-3 rounded-lg border border-blue-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-500 block">Penawaran Harga Resmi</span>
                <span className="text-sm font-bold text-blue-800">Sesuai permintaan & kebutuhan lini pabrik</span>
              </div>
              <button
                onClick={() => {
                  addToCart(activeProductModal);
                  setActiveProductModal(null);
                }}
                className="px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Tambah ke RFQ Cart</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RFQ CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex justify-end">
          <div className="bg-white border-l border-slate-200 w-full max-w-md h-full flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-blue-700" />
                <h3 className="text-base font-bold text-slate-900">Keranjang Penawaran (RFQ)</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Tutup keranjang"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50">
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-3">
                  <ShoppingCart className="w-12 h-12 text-blue-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-900">Keranjang RFQ Masih Kosong</p>
                  <p className="text-xs text-slate-500">
                    Tambahkan mesin packaging atau permen dari katalog untuk meminta penawaran resmi.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold font-mono text-blue-700 block">
                          {item.product.model}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900">{item.product.name}</h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label="Hapus item"
                        className="text-slate-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <span className="text-slate-600 font-medium tabular-nums">{item.product.capacity}</span>
                      <div className="flex items-center gap-2 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          aria-label="Kurangi jumlah"
                          className="text-slate-600 hover:text-blue-700"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-bold text-slate-900 px-2 tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          aria-label="Tambah jumlah"
                          className="text-slate-600 hover:text-blue-700"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-slate-200 space-y-3">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Total Jenis Mesin:</span>
                  <span className="text-slate-900 font-bold tabular-nums">{cart.length} Item</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Total Kuantitas Unit:</span>
                  <span className="text-slate-900 font-bold tabular-nums">{totalCartItems} Unit</span>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsQuoteModalOpen(true);
                  }}
                  className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition-colors"
                >
                  Lanjut ke Formulir Penawaran (RFQ)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FORMULIR PENAWARAN HARGA (RFQ MODAL) */}
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-blue-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={LOGO_URL}
                  alt="Logo SSI"
                  className="h-8 w-auto object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="text-xs font-semibold text-blue-700 block">{COMPANY_INFO.name}</span>
                  <h3 className="text-lg font-bold text-slate-900">Formulir Permintaan Penawaran (RFQ)</h3>
                </div>
              </div>
              <button
                onClick={() => setIsQuoteModalOpen(false)}
                aria-label="Tutup formulir"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {quoteSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Permintaan Penawaran Terkirim</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Terima kasih, <strong className="text-slate-900">{quoteForm.name}</strong> ({quoteForm.company}). Tim {COMPANY_INFO.name} siap membantu kebutuhan otomasi pabrik Anda.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 max-w-sm mx-auto space-y-1">
                    <span className="text-xs text-slate-500 block">Nomor Tracking RFQ</span>
                    <span className="text-base font-mono font-bold text-blue-800 tabular-nums">{trackingId}</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Kirimkan langsung ringkasan RFQ ini ke tim sales kami melalui WhatsApp ({COMPANY_INFO.whatsapp}) atau email ({COMPANY_INFO.email}):
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                    <a
                      href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
                        `Halo PT. Sampurna Sistem Indonesia,\nSaya ingin mengajukan penawaran resmi (${trackingId}).\n\nNama: ${quoteForm.name}\nPerusahaan: ${quoteForm.company}\nEmail: ${quoteForm.email}\nWhatsApp: ${quoteForm.whatsapp}\nIndustri: ${quoteForm.industry}\nLokasi: ${quoteForm.location}\nMesin Dipilih: ${
                          cart.length > 0
                            ? cart.map((i) => `${i.product.name} (${i.product.model}) x${i.quantity}`).join(', ')
                            : 'Konsultasi kebutuhan lini mesin'
                        }\nCatatan: ${quoteForm.message || '-'}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <Smartphone className="w-4 h-4" />
                      <span>Kirim via WhatsApp {COMPANY_INFO.whatsapp}</span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `Permintaan Penawaran Mesin (${trackingId}) - ${quoteForm.company}`
                      )}&body=${encodeURIComponent(
                        `Halo PT. Sampurna Sistem Indonesia,\n\nBerikut detail permintaan penawaran mesin (${trackingId}):\nNama: ${quoteForm.name}\nPerusahaan: ${quoteForm.company}\nEmail: ${quoteForm.email}\nWhatsApp: ${quoteForm.whatsapp}\nIndustri: ${quoteForm.industry}\nLokasi: ${quoteForm.location}\nMesin Dipilih: ${
                          cart.length > 0
                            ? cart.map((i) => `${i.product.name} (${i.product.model}) x${i.quantity}`).join(', ')
                            : 'Konsultasi kebutuhan lini mesin'
                        }\nCatatan: ${quoteForm.message || '-'}`
                      )}`}
                      className="w-full sm:w-auto px-5 py-2.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 font-bold text-xs rounded-xl transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Kirim via Email</span>
                    </a>
                  </div>
                  <button
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setCart([]);
                      setIsQuoteModalOpen(false);
                    }}
                    className="px-6 py-2.5 text-slate-600 hover:text-slate-900 font-semibold text-xs rounded-xl transition-colors mt-1"
                  >
                    Selesai & Tutup
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap *</label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Budi Santoso"
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Perusahaan / Pabrik *</label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: PT. Confectionery Makmur"
                        value={quoteForm.company}
                        onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email Perusahaan *</label>
                      <input
                        type="email"
                        required
                        placeholder="email@perusahaan.co.id"
                        value={quoteForm.email}
                        onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor WhatsApp Aktif *</label>
                      <input
                        type="tel"
                        required
                        placeholder="085773435238"
                        value={quoteForm.whatsapp}
                        onChange={(e) => setQuoteForm({ ...quoteForm, whatsapp: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Sektor Industri</label>
                      <select
                        value={quoteForm.industry}
                        onChange={(e) => setQuoteForm({ ...quoteForm, industry: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      >
                        <option>Makanan & Confectionery (Permen/Gummy)</option>
                        <option>FMCG & Consumer Goods</option>
                        <option>Farmasi & Kosmetik</option>
                        <option>E-Commerce & Logistik</option>
                        <option>Manufaktur Umum</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Lokasi Pabrik / Kota</label>
                      <input
                        type="text"
                        required
                        placeholder="Tangerang / Jabodetabek / Jawa Barat"
                        value={quoteForm.location}
                        onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Catatan Tambahan / Spesifikasi Mesin</label>
                    <textarea
                      rows={3}
                      placeholder="Sebutkan ukuran kardus, tipe plastik bag, atau target kapasitas permen..."
                      value={quoteForm.message}
                      onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600 resize-none"
                    />
                  </div>

                  <div className="bg-blue-50 p-3.5 rounded-xl border border-blue-200 flex items-center justify-between text-xs">
                    <span className="text-slate-600">Ringkasan Unit Dipilih:</span>
                    <span className="text-blue-800 font-bold tabular-nums">{totalCartItems} Unit Mesin</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition-colors"
                  >
                    Kirim Permintaan Penawaran Resmi
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
