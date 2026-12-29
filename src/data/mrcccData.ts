export interface InspectionItem {
  no: number;
  floor: string;
  area: string;
  room: string;
  check: string;
  action: string;
  note: 'Utilitas' | 'Non Utilitas';
  priority: 'P1' | 'P2' | 'P3';
}

export interface FloorData {
  floor: string;
  items: InspectionItem[];
  highest: 'P1' | 'P2' | 'P3' | 'NORMAL';
}

export interface TrainingModule {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  difficulty: 'Pemula' | 'Menengah' | 'Mahir';
  content: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const FLOORS_ORDER = [
  "1", "2", "LB", "5", "6", "7", "8", "9", "10", "11", "12",
  "15", "16", "17", "18", "19", "20", "21", "22", "23",
  "25", "26", "27", "28", "29", "30", "31", "32", "33", "35", "36", "37"
];

export const RAW_ITEMS: InspectionItem[] = [
  // Lantai 1
  { no: 1, floor: "1", area: "Cyclotron", room: "Cyclotron", check: "Kelistrikan", action: "Panel", note: "Non Utilitas", priority: "P1" },
  { no: 2, floor: "1", area: "Cyclotron", room: "Cyclotron", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 3, floor: "1", area: "Cyclotron", room: "Cyclotron", check: "Water Cooling Cyclotron", action: "Panel Heat exchanger", note: "Utilitas", priority: "P1" },
  { no: 4, floor: "1", area: "Cyclotron", room: "Cyclotron", check: "Exhausts Fan", action: "Ruang Radiasi Lantai 16", note: "Utilitas", priority: "P1" },
  { no: 5, floor: "1", area: "Radiotheapthy", room: "Linac 1", check: "Kelistrikan", action: "Panel UPS", note: "Non Utilitas", priority: "P1" },
  { no: 6, floor: "1", area: "Radiotheapthy", room: "Linac 1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 7, floor: "1", area: "Radiotheapthy", room: "Linac 1", check: "Water Cooling Linac 1", action: "Panel Heat exchanger", note: "Utilitas", priority: "P1" },
  { no: 8, floor: "1", area: "Radiotheapthy", room: "Linac 2", check: "Kelistrikan", action: "Panel UPS", note: "Non Utilitas", priority: "P1" },
  { no: 9, floor: "1", area: "Radiotheapthy", room: "Linac 2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 10, floor: "1", area: "Radiotheapthy", room: "Linac 2", check: "Water Cooling Linac 2", action: "Panel Heat exchanger", note: "Utilitas", priority: "P1" },
  { no: 11, floor: "1", area: "Radiotheapthy", room: "Linac 3", check: "Kelistrikan", action: "Panel UPS", note: "Non Utilitas", priority: "P1" },
  { no: 12, floor: "1", area: "Radiotheapthy", room: "Linac 3", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 13, floor: "1", area: "Radiotheapthy", room: "Linac 3", check: "Water Cooling Linac 3", action: "Chiller P6", note: "Utilitas", priority: "P1" },
  { no: 14, floor: "1", area: "Radiotheapthy", room: "CT Somatom", check: "Kelistrikan", action: "Panel UPS", note: "Non Utilitas", priority: "P1" },
  { no: 15, floor: "1", area: "Radiotheapthy", room: "CT Somatom", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 51, floor: "1", area: "AHU", room: "LG 2.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 52, floor: "1", area: "AHU", room: "LG 2.3", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 53, floor: "1", area: "AHU", room: "LG 2.4 A", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 54, floor: "1", area: "AHU", room: "LG 2.4 B", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 55, floor: "1", area: "AHU", room: "LG 2.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 2
  { no: 16, floor: "2", area: "Kedokteran Nuklir", room: "PET CT", check: "Kelistrikan", action: "Panel UPS", note: "Non Utilitas", priority: "P1" },
  { no: 17, floor: "2", area: "Kedokteran Nuklir", room: "PET CT", check: "HVAC", action: "Panel UPS", note: "Non Utilitas", priority: "P1" },
  { no: 18, floor: "2", area: "Kedokteran Nuklir", room: "SPEC CT", check: "Kelistrikan", action: "Panel", note: "Non Utilitas", priority: "P1" },
  { no: 19, floor: "2", area: "Kedokteran Nuklir", room: "SPEC CT", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 20, floor: "2", area: "Radiology", room: "MRI", check: "Kelistrikan", action: "Panel UPS", note: "Non Utilitas", priority: "P1" },
  { no: 21, floor: "2", area: "Radiology", room: "MRI", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 22, floor: "2", area: "Radiology", room: "MRI", check: "Water Cooling MRI", action: "Chiller P6", note: "Utilitas", priority: "P1" },
  { no: 56, floor: "2", area: "AHU", room: "LG 1.1 A", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 57, floor: "2", area: "AHU", room: "LG 1.1 B", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 58, floor: "2", area: "AHU", room: "LG 1.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 59, floor: "2", area: "AHU", room: "LG 1.3", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai LB
  { no: 23, floor: "LB", area: "Emergency", room: "Emergency", check: "Kelistrikan", action: "Panel", note: "Non Utilitas", priority: "P1" },
  { no: 24, floor: "LB", area: "Emergency", room: "Emergency", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P1" },
  { no: 60, floor: "LB", area: "AHU", room: "G.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 61, floor: "LB", area: "AHU", room: "G.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 5
  { no: 62, floor: "5", area: "AHU", room: "1.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 16
  { no: 50, floor: "16", area: "Building Chiller Plan", room: "Chiller Room", check: "Chiller", action: "Chiller Plan", note: "Utilitas", priority: "P1" },

  // Lantai 17
  { no: 63, floor: "17", area: "AHU", room: "11.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 64, floor: "17", area: "AHU", room: "11.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 18
  { no: 35, floor: "18", area: "HD", room: "HD", check: "Kelistrikan", action: "Panel Shaft", note: "Non Utilitas", priority: "P2" },
  { no: 36, floor: "18", area: "HD", room: "HD", check: "Air RO", action: "Ruang RO 18", note: "Non Utilitas", priority: "P2" },
  { no: 37, floor: "18", area: "HD", room: "HD", check: "Air RO", action: "Ruang RO 30", note: "Non Utilitas", priority: "P2" },
  { no: 38, floor: "18", area: "HD", room: "HD", check: "HVAC", action: "FCU", note: "Utilitas", priority: "P2" },
  { no: 65, floor: "18", area: "AHU", room: "12.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 66, floor: "18", area: "AHU", room: "12.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 67, floor: "18", area: "AHU", room: "12.3", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 19
  { no: 68, floor: "19", area: "AHU", room: "13.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 69, floor: "19", area: "AHU", room: "13.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 20
  { no: 70, floor: "20", area: "AHU", room: "14.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 71, floor: "20", area: "AHU", room: "14.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 21
  { no: 72, floor: "21", area: "AHU", room: "15.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 73, floor: "21", area: "AHU", room: "15.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 22
  { no: 49, floor: "22", area: "IPD 22", room: "IPD 22", check: "Kelistrikan + fcu", action: "Shaft Panel", note: "Non Utilitas", priority: "P3" },

  // Lantai 23
  { no: 74, floor: "23", area: "AHU", room: "17.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 75, floor: "23", area: "AHU", room: "17.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 25
  { no: 76, floor: "25", area: "AHU", room: "18.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 77, floor: "25", area: "AHU", room: "18.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 78, floor: "25", area: "AHU", room: "18.3", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 26
  { no: 25, floor: "26", area: "OT", room: "OT A - E", check: "Kelistrikan", action: "Panel Isotran", note: "Non Utilitas", priority: "P1" },
  { no: 26, floor: "26", area: "OT", room: "OT A - E", check: "Kelistrikan", action: "Panel UPS Lantai 27", note: "Utilitas", priority: "P1" },

  // Lantai 27
  { no: 79, floor: "27", area: "AHU", room: "20.8/9", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 80, floor: "27", area: "AHU", room: "22.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 81, floor: "27", area: "AHU", room: "20.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 82, floor: "27", area: "AHU", room: "20.2", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 83, floor: "27", area: "AHU", room: "20.3", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 84, floor: "27", area: "AHU", room: "20.4", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 85, floor: "27", area: "AHU", room: "20.5", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 86, floor: "27", area: "AHU", room: "20.6", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 87, floor: "27", area: "AHU", room: "20.7", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 88, floor: "27", area: "AHU", room: "22.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 89, floor: "27", area: "AHU", room: "22.3", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },

  // Lantai 28
  { no: 47, floor: "28", area: "IPD 28", room: "IPD 28", check: "Kelistrikan + fcu", action: "Shaft Panel", note: "Non Utilitas", priority: "P3" },
  { no: 48, floor: "28", area: "IPD 28", room: "IPD 28", check: "Chiller", action: "BAS 16 + Chiller 37", note: "Utilitas", priority: "P3" },

  // Lantai 29
  { no: 28, floor: "29", area: "ICU", room: "ICU", check: "Kelistrikan", action: "Panel Isotran", note: "Non Utilitas", priority: "P1" },
  { no: 29, floor: "29", area: "ICU", room: "ICU", check: "Kelistrikan", action: "Panel UPS Lantai 27", note: "Utilitas", priority: "P1" },
  { no: 30, floor: "29", area: "ICU", room: "ICU", check: "HVAC", action: "AHU Lantai 27", note: "Utilitas", priority: "P1" },
  { no: 39, floor: "29", area: "RIR", room: "RIR", check: "Kelistrikan", action: "Shaft Panel", note: "Non Utilitas", priority: "P2" },
  { no: 40, floor: "29", area: "RIR", room: "RIR", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 41, floor: "29", area: "RIR", room: "RIR", check: "Exhausts Fan", action: "Ruang Chiller IPD 28", note: "Utilitas", priority: "P2" },

  // Lantai 30
  { no: 31, floor: "30", area: "ICIR", room: "ICIR 1 - 5", check: "Kelistrikan", action: "Panel Control Lantai 30", note: "Utilitas", priority: "P2" },
  { no: 32, floor: "30", area: "ICIR", room: "ICIR 1 - 5", check: "HVAC", action: "BAS 16", note: "Utilitas", priority: "P2" },
  { no: 33, floor: "30", area: "ICIR", room: "ICIR 1 - 5", check: "HVAC", action: "AHU 30", note: "Utilitas", priority: "P2" },
  { no: 34, floor: "30", area: "ICIR", room: "ICIR 1 - 5", check: "HVAC", action: "Chiller 37", note: "Utilitas", priority: "P2" },
  { no: 46, floor: "30", area: "IPD 30", room: "IPD 30", check: "Kelistrikan + fcu", action: "Shaft Panel", note: "Non Utilitas", priority: "P3" },

  // Lantai 31
  { no: 45, floor: "31", area: "IPD 31", room: "IPD 31", check: "Kelistrikan + fcu", action: "Shaft Panel", note: "Non Utilitas", priority: "P3" },

  // Lantai 32
  { no: 44, floor: "32", area: "IPD 32", room: "IPD 32", check: "Kelistrikan + fcu", action: "Shaft Panel", note: "Non Utilitas", priority: "P3" },

  // Lantai 33
  { no: 43, floor: "33", area: "IPD 33", room: "IPD 33", check: "Kelistrikan + fcu", action: "Shaft Panel", note: "Non Utilitas", priority: "P3" },

  // Lantai 35
  { no: 42, floor: "35", area: "IPD 35", room: "IPD 35", check: "Kelistrikan + fcu", action: "Shaft Panel", note: "Non Utilitas", priority: "P3" },

  // Lantai 36
  { no: 90, floor: "36", area: "AHU", room: "28.1", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 91, floor: "36", area: "AHU", room: "28.2 A", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" },
  { no: 92, floor: "36", area: "AHU", room: "28.2 B", check: "HVAC", action: "AHU", note: "Utilitas", priority: "P2" }
];

export const CROSS_FLOOR_REFS = [
  { match: "Ruang Radiasi Lantai 16", target: "16", label: "Lompat ke Lt 16" },
  { match: "Chiller P6", target: "16", label: "Ref: Chiller Lt 16" },
  { match: "Panel UPS Lantai 27", target: "27", label: "Lompat ke Lt 27" },
  { match: "AHU Lantai 27", target: "27", label: "Lompat ke Lt 27" },
  { match: "BAS 16", target: "16", label: "Lompat ke Lt 16 (BAS)" },
  { match: "Chiller 37", target: "37", label: "Lompat ke Lt 37" },
  { match: "Ruang RO 30", target: "30", label: "Lompat ke Lt 30" },
  { match: "Ruang Chiller IPD 28", target: "28", label: "Lompat ke Lt 28" }
];

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'mod-1',
    title: 'SOP Pemeliharaan Chiller Plant Utama (Lt. 16)',
    category: 'Utilitas & HVAC',
    description: 'Panduan lengkap pengecekan tekanan refrigerant, suhu chilled water supply/return, dan sistem water cooling tower.',
    duration: '25 Menit',
    difficulty: 'Menengah',
    content: [
      '1. Pemeriksaan Visual Kompresor Chiller: Pastikan tidak ada kebocoran oli atau suara abnormal pada bearing motor.',
      '2. Pengecekan Temperatur & Tekanan: Suhu air dingin keluar (Chilled Water Supply) harus berada di kisaran 7°C - 7.5°C.',
      '3. Perawatan Water Cooling Tower: Cek level air make-up, bersihkan strainer dari debris/lumut secara berkala.',
      '4. Koordinasi BAS (Building Automation System): Pastikan sinyal status running dan fault terhubung ke ruang kontrol.'
    ]
  },
  {
    id: 'mod-2',
    title: 'Keandalan Kelistrikan Ruang Operasi (OT) & ICU',
    category: 'Kelistrikan Kritis (P1)',
    description: 'Prosedur pemeliharaan Panel Isotran, Panel UPS Lantai 27, dan sistem backup daya otomatis rumah sakit.',
    duration: '30 Menit',
    difficulty: 'Mahir',
    content: [
      '1. Isolasi Daya & Panel Isotran: Pengecekan trafo isolasi medis untuk mencegah arus bocor mikro ke pasien di ruang Bedah (OT).',
      '2. Pemeriksaan Panel UPS: Pastikan status baterai backup UPS Lantai 27 dalam kondisi float charge 100%.',
      '3. Pengujian Auto Transfer Switch (ATS): Simulasi pemadaman listrik PLN untuk memastikan genset & UPS mengambil alih < 0.5 detik.',
      '4. Logbook & Pelaporan: Catat parameter tegangan (380V/220V) dan arus beban setiap pergantian shift.'
    ]
  },
  {
    id: 'mod-3',
    title: 'Sistem Ventilasi Bertekanan Negatif & AHU Ruang Infeksius',
    category: 'HVAC & Tekanan Udara',
    description: 'Standar operasional pengecekan Air Handling Unit (AHU), filter HEPA, dan differential pressure sensor.',
    duration: '20 Menit',
    difficulty: 'Menengah',
    content: [
      '1. Pengecekan AHU Ruang Isolasi (ICIR) & ICU: Pastikan tekanan ruangan negatif terhadap koridor luar.',
      '2. Inspeksi Filter Udara: Periksa beda tekanan (delta P) pada filter pre-filter, medium filter, dan HEPA filter.',
      '3. Belt & Blower Motor: Cek ketegangan v-belt blower AHU dan ukur arus motor (Ampere) agar tidak overload.',
      '4. Kalibrasi Sensor: Pastikan pembacaan humidity dan temperature sesuai setpoint klinis.'
    ]
  },
  {
    id: 'mod-4',
    title: 'Peralatan Radioterapi & Kedokteran Nuklir (Linac & Cyclotron)',
    category: 'Peralatan Medis Khusus (P1)',
    description: 'Pengamanan utilitas khusus untuk Linac 1-3, Cyclotron Lantai 1, PET/CT, dan MRI Lantai 2.',
    duration: '35 Menit',
    difficulty: 'Mahir',
    content: [
      '1. Sistem Water Cooling Linac: Pelihara heat exchanger dan pastikan suhu air pendingin stabil untuk tabung magnetron/klystron.',
      '2. Exhaust Fan Radiasi: Cek sistem pembuangan udara bertekanan khusus di ruang radiasi lantai 16.',
      '3. UPS Pendukung Pencitraan Medis: Pastikan UPS khusus MRI & PET/CT tidak ada alarm fault baterai.',
      '4. Prosedur Tanggap Darurat: Koordinasi cepat dengan Fisikawan Medis jika terjadi drop utilitas mendadak.'
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'Di lantai berapakah lokasi utama Building Chiller Plant MRCCC Siloam Semanggi?',
    options: ['Lantai 1', 'Lantai 16', 'Lantai 27', 'Lantai 37'],
    correctAnswer: 1,
    explanation: 'Building Chiller Plant terletak di Lantai 16 (Chiller Room), yang menjadi pusat utilitas pendingin gedung.'
  },
  {
    id: 'q-2',
    question: 'Panel UPS yang mensuplai daya cadangan kritis untuk Ruang Operasi (OT) dan ICU berada di lantai berapa?',
    options: ['Lantai 1', 'Lantai 18', 'Lantai 27', 'Lantai 30'],
    correctAnswer: 2,
    explanation: 'Panel UPS untuk OT dan ICU merujuk ke Panel UPS Lantai 27.'
  },
  {
    id: 'q-3',
    question: 'Apa fungsi utama dari Panel Isotran yang terpasang di area Ruang Operasi (OT) Lantai 26?',
    options: ['Menaikkan tegangan genset', 'Trafo isolasi medis untuk mencegah arus bocor mikro ke pasien', 'Mengatur kecepatan kipas AHU', 'Menyalakan lampu koridor'],
    correctAnswer: 1,
    explanation: 'Panel Isotran menggunakan trafo isolasi medis untuk mengisolasi kelistrikan ruang bedah dari bumi sehingga melindungi pasien dari arus bocor.'
  },
  {
    id: 'q-4',
    question: 'Berapa total lantai aktif yang tercakup dalam peta prioritas teknisi gedung MRCCC Siloam Semanggi?',
    options: ['20 Lantai', '25 Lantai', '32 Lantai', '37 Lantai'],
    correctAnswer: 2,
    explanation: 'Peta prioritas mencakup 32 lantai operasional gedung.'
  },
  {
    id: 'q-5',
    question: 'Lantai manakah yang berfungsi sebagai referensi lokasi Chiller 37 untuk pengecekan dari IPD 28 dan ICIR?',
    options: ['Lantai 16', 'Lantai 28', 'Lantai 30', 'Lantai 37'],
    correctAnswer: 3,
    explanation: 'Lantai 37 adalah lokasi referensi untuk Chiller 37.'
  }
];
