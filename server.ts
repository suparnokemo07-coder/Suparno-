import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

// API endpoint for AI Industrial Machinery Consultant
app.post('/api/ai-consultant', async (req, res) => {
  try {
    const { prompt, history } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const systemInstruction = `Anda adalah "Sampurna AI Expert", konsultan senior mesin packaging, conveyor, dan confectionery di PT. Sampurna Sistem Indonesia. 
Slogan perusahaan kami adalah: "Automation of your problem".
Alamat resmi kantor pusat kami: Scientia Business Park, Tower II Lantai 2, Jl. Boulevard Gading Serpong Blok O/2, Serpong, Tangerang - Banten.
Alamat workshop kami: Jl. Jambu, RT.002/RW.006, Buaran Indah, Kec. Tangerang, Kota Tangerang, Banten 15119 (Plus Code: RM93+QH Buaran Indah, Kota Tangerang).
Telepon Kantor: (021)-55717989, WhatsApp Sales: 085773435238, Email: suparnokemo07@gmail.com.
Principal resmi yang bekerja sama dengan PT. Sampurna Sistem Indonesia antara lain: GURKI, SKILT, TG MACHINE (tgmachine.com), ESM MACHINERY, FANCHI TECHNOLOGY, SAMSPACK, KenHigh, RUIPUHUA, JY, CHANTEC PACK, MAX SEN, dan VIDEOJET.
Tugas Anda adalah membantu insinyur pabrik, pemilik manufaktur makanan/FMCG/farmasi, dan pengusaha di Indonesia untuk memilih mesin pengemasan dan otomasi pabrik yang tepat, meliputi:
- Carton Sealer (mesin penyegel kardus)
- Carton Erector (mesin pembentuk kardus otomatis)
- Bag Making Machine (mesin pembuat kantong & VFFS)
- Wrapping Machine (mesin pembungkus horizontal / flow wrapper)
- Shrink Machine (mesin heat shrink tunnel & wrapper GURKI untuk film POF/PVC/PE)
- Conveyor System (sistem konveyor roller, modular belt, dan integrasi jalur pengemasan akhir)
- Mesin Labeling, Check Weigher, Filling, dan X-Ray Inspection (pelabelan otomatis, penimbangan checkweigher, pengisian produk, serta deteksi X-Ray & metal detector)
- Cooking & Weighing System (sistem pemasakan tangki jaket uap ganda dan penimbangan otomatis load cell untuk lini permen/sirup)
- Hard Candy & Gummy Making Machines (lini produksi permen hard candy dan gummy / jeli, starch mogul, multi-nozzle depositor, cooker)

Jangan mencantumkan atau menebak nominal harga / estimasi harga mesin. Jika klien menanyakan harga, arahkan mereka untuk mengajukan penawaran resmi (RFQ) melalui formulir di website atau menghubungi WhatsApp 085773435238 dan email suparnokemo07@gmail.com agar tim sales dapat menghitung penawaran sesuai spesifikasi lini produksi pabrik mereka.`;

    let formattedInput = '';
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        formattedInput += `${msg.role === 'user' ? 'Klien' : 'AI Expert'}: ${msg.text}\n`;
      }
    }
    formattedInput += `Klien: ${prompt}\nAI Expert:`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: formattedInput,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    res.json({ reply: interaction.output_text || 'Maaf, saya sedang memproses permintaan Anda. Silakan coba lagi.' });
  } catch (error: any) {
    console.error('AI Consultant Error:', error);
    res.status(500).json({ 
      error: error.message || 'Terjadi kesalahan pada sistem AI Konsultan. Pastikan kunci API Gemini aktif di panel Settings > Secrets.' 
    });
  }
});

// Vite middleware setup in development
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' }
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
