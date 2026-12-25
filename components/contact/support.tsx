import React from "react";
import {
  HelpCircle,
  BookOpen,
  ShieldCheck,
  Lock,
  Phone,
  Mail,
  Bike,
  FileCheck,
  Calendar,
  Truck,
  MessageSquare,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export interface LegalSection {
  h: string;
  icon?: React.ReactNode;
  p: string;
  list?: string[];
}

export const supportTabs = [
  { id: "faq", label: "FAQ & BANTUAN", icon: <HelpCircle className="w-4 h-4" /> },
  { id: "guide", label: "PANDUAN PEMESANAN", icon: <BookOpen className="w-4 h-4" /> },
  { id: "terms", label: "SYARAT & KETENTUAN", icon: <ShieldCheck className="w-4 h-4" /> },
  { id: "privacy", label: "KEBIJAKAN PRIVASI", icon: <Lock className="w-4 h-4" /> },
];

export const faqs = [
  {
    category: "PROSES PEMBELIAN",
    items: [
      {
        q: "Bagaimana standar proses verifikasi kredit di SRB Motor?",
        a: "Proses verifikasi dilakukan melalui mitra leasing resmi kami secara manual. Setelah Anda menyalin dan mengisi Formulir Pengajuan Kredit di tab 'PANDUAN PEMESANAN' serta mengirimkannya bersama dokumen persyaratan (KTP, KK, bukti kerja, dan bukti kepemilikan rumah) via WhatsApp, kami akan mem-pooling data ke leasing untuk penjadwalan survei fisik oleh surveyor resmi.",
      },
      {
        q: "Apakah saya harus membayar DP sebelum pengajuan kredit disetujui?",
        a: "Tidak. Kami tidak meminta transfer uang muka (DP) di awal. Pembayaran DP baru dilakukan setelah pengajuan kredit Anda disetujui oleh leasing, Purchase Order (PO) rilis, dan unit motor dikirimkan serta tiba di rumah Anda. Transaksi 100% aman tanpa risiko finansial.",
      },
      {
        q: "Berapa lama proses dari pembelian cash hingga motor dikirim?",
        a: "Untuk pembelian tunai (cash) pada unit 'Ready Stock', unit dapat dikirim langsung ke rumah Anda di hari yang sama (same-day delivery) setelah Anda mengirimkan foto KTP & KK via WhatsApp untuk kebutuhan registrasi STNK. Pembayaran bisa ditransfer ke rekening dealer atau bayar tunai (COD) saat motor tiba.",
      },
    ],
  },
  {
    category: "LAYANAN PURNA JUAL (AFTER-SALES)",
    items: [
      {
        q: "Apakah seluruh unit dilengkapi dengan garansi?",
        a: "Ya. Setiap unit sekunder yang keluar dari fasilitas SRB Motor mendapatkan Garansi Mesin Khusus selama 6 Bulan atau 5.000 KM (mana yang tercapai terlebih dahulu), mencakup blok mesin utama dan transmisi.",
      },
      {
        q: "Bagaimana prosedur klaim servis gratis?",
        a: "Pelanggan dapat melakukan booking servis langsung dengan menghubungi CS WhatsApp resmi kami untuk respon instan.",
      },
    ],
  },
];

export const supportChannels = [
  {
    icon: <Phone size={24} />,
    title: "TELEPON LANGSUNG",
    desc: "Layanan respons cepat untuk situasi urgensi.",
    value: "+62 897-8638-849",
    bg: "bg-white",
    text: "text-black",
    descClass: "text-gray-500",
    border: "border-gray-200",
    hoverText: "group-hover:text-[#1c69d4]",
    hoverBg: "hover:bg-gray-50",
    link: "tel:+628978638849",
  },
  {
    icon: <WhatsAppIcon className="w-6 h-6" />,
    title: "CHAT WHATSAPP",
    desc: "Jalur komunikasi utama tim representatif kami.",
    value: "Mulai Percakapan (CS)",
    bg: "bg-[#25D366]",
    text: "text-white",
    descClass: "text-green-50",
    border: "border-[#25D366]",
    hoverText: "group-hover:text-green-100",
    hoverBg: "hover:bg-[#20ba5a]",
    link: "https://wa.me/628978638849",
  },
  {
    icon: <Mail size={24} />,
    title: "EMAIL KORPORAT",
    desc: "Untuk keperluan B2B, legal, dan kerja sama.",
    value: "srbmotorsbekasi@gmail.com",
    bg: "bg-[#1c69d4]",
    text: "text-white",
    descClass: "text-blue-100",
    border: "border-[#1c69d4]",
    hoverText: "group-hover:text-blue-200",
    hoverBg: "hover:bg-black",
    link: "mailto:srbmotorsbekasi@gmail.com",
  },
];

export interface TimelineStep {
  step: string;
  title: string;
  icon: React.ReactNode;
  desc: string;
  customer: string[];
  srb: string;
  require?: string[];
}

export const creditTimeline: TimelineStep[] = [
  {
    step: "01",
    title: "KONSULTASI & PILIH UNIT",
    icon: <Bike className="w-8 h-8" />,
    desc: "Pilih unit motor dan tentukan perhitungan uang muka & tenor.",
    customer: [
      "Datang ke dealer atau hubungi kami langsung via WhatsApp",
      "Tentukan unit motor baru yang ingin dipesan",
      "Diskusikan nominal Uang Muka (DP) dan Tenor (Durasi) kredit",
    ],
    srb: "Representatif sales kami akan memberikan skema perhitungan kredit simulasi terbaik secara langsung.",
  },
  {
    step: "02",
    title: "KIRIM DOKUMEN VIA WHATSAPP",
    icon: <FileCheck className="w-8 h-8" />,
    desc: "Kirim data pribadi & formulir pengajuan lengkap melalui WhatsApp.",
    customer: [
      "Salin & isi lengkap Formulir Pengajuan Kredit di kolom sebelah kanan",
      "Kirim E-KTP Suami-Istri (atau KTP Pemohon & Penjamin bagi yang belum menikah)",
      "Kirim foto Kartu Keluarga (KK)",
      "Kirim bukti kerja/usaha (Slip Gaji/Nametag/Kartu Karyawan/Bukti Usaha)",
      "Kirim bukti rumah (Rekening Listrik/PBB/Akte Jual Beli)",
    ],
    srb: "Kami memverifikasi kelengkapan dokumen awal secara manual untuk meminimalkan penolakan berkas.",
    require: ["Formulir Pengajuan", "E-KTP", "Kartu Keluarga", "Bukti Kerja", "Bukti Rumah"],
  },
  {
    step: "03",
    title: "POOLING DATA & SURVEI LEASING",
    icon: <Calendar className="w-8 h-8" />,
    desc: "Dealer memproses pooling data ke leasing untuk dilakukan survei fisik.",
    customer: [
      "Tunggu dealer meneruskan data pengajuan Anda ke leasing/surveyor",
      "Terima kunjungan survei fisik dari surveyor resmi leasing ke rumah Anda",
      "Lakukan wawancara singkat & tanda tangan berkas pengajuan",
    ],
    srb: "Data Anda dikirim langsung ke leasing tepercaya. Setelah lolos verifikasi awal, survei fisik segera dijadwalkan.",
  },
  {
    step: "04",
    title: "PERSETUJUAN & PENGIRIMAN UNIT",
    icon: <Truck className="w-8 h-8" />,
    desc: "Persetujuan rilis, pengantaran unit, dan pembayaran DP saat tiba.",
    customer: [
      "Tunggu hasil keputusan kelayakan kredit (Approval) dari leasing",
      "Setelah disetujui, Purchase Order (PO) rilis keesokan harinya",
      "Terima pengiriman unit motor langsung ke domisili Anda",
      "Bayar Uang Muka (DP) secara transfer atau tunai saat motor tiba di rumah",
    ],
    srb: "Unit motor melewati Pre-Delivery Inspection (PDI) menyeluruh sebelum dikirim bersama kuitansi & surat jalan.",
  },
];

export const cashTimeline: TimelineStep[] = [
  {
    step: "01",
    title: "PESAN UNIT & KONFIRMASI STOK",
    icon: <Bike className="w-8 h-8" />,
    desc: "Pemesanan langsung unit motor impian tanpa proses survei.",
    customer: [
      "Pilih tipe dan warna motor yang Anda inginkan",
      "Hubungi kami via WhatsApp untuk konfirmasi ketersediaan stok unit",
      "Sepakati harga OTR cash bersih/tunai",
    ],
    srb: "Gudang langsung memblokir nomor rangka/mesin unit yang Anda pesan agar aman dari pemesanan lain.",
  },
  {
    step: "02",
    title: "KIRIM DOKUMEN ADMINISTRASI STNK",
    icon: <FileCheck className="w-8 h-8" />,
    desc: "Kirim data identitas untuk pembuatan STNK & BPKB resmi.",
    customer: [
      "Kirimkan foto E-KTP calon pemilik motor (untuk nama STNK)",
      "Kirimkan foto Kartu Keluarga (KK) via chat WhatsApp",
    ],
    srb: "Berkas langsung didaftarkan ke bagian administrasi Samsat untuk proses pencetakan STNK baru.",
    require: ["E-KTP STNK", "Kartu Keluarga"],
  },
  {
    step: "03",
    title: "PENGIRIMAN MOTOR & PEMBAYARAN COD",
    icon: <Truck className="w-8 h-8" />,
    desc: "Pengiriman motor ke rumah dengan metode pembayaran COD / Transfer.",
    customer: [
      "Konfirmasi jadwal pengiriman unit motor",
      "Cek kecocokan fisik nomor rangka & mesin saat motor tiba di lokasi",
      "Bayar lunas via transfer rekening dealer atau bayar tunai (COD) ke supir kami",
    ],
    srb: "Pengiriman dilakukan oleh tim internal kami. Supir dibekali surat jalan resmi dan tanda terima pembayaran sah.",
  },
];

export const cashAdvantages = [
  {
    title: "TANPA PROSES SURVEI",
    desc: "Pembelian tunai bebas dari kunjungan surveyor leasing. Proses instan langsung diproses setelah deal.",
  },
  {
    title: "DOKUMEN DILINDUNGI",
    desc: "Hanya butuh foto KTP untuk cetak nama STNK & foto KK untuk pelaporan Samsat. Tidak perlu slip gaji atau bukti rumah.",
  },
  {
    title: "PEMBAYARAN COD (BAYAR DI TEMPAT)",
    desc: "Untuk keamanan maksimal, Anda bisa membayar tunai atau transfer ke rekening resmi dealer saat supir mengantarkan motor sampai ke rumah Anda.",
  },
];

export const formBody = `Nama pemohon :
Nama Pangilan :
Nama STNK  :

Alamat tempat yg tinggal sekarang :
Status rumah:

Hp.telp 1 :
HP telp 2 :
Hp telp pasangan:

MedsoS:
Email:

Status pernikahan :
Nama ibu kandung :

DATA KERJA/USAHA
Nama perusahaan & Wirsawasta:
Alamat:
Penghasilan/bulan :
Tlp kntr :

Data kerja pasangan:
Nama perusahaaan :
Alamat:
Bagian:
Berapa lama:

EMERGENCY CALL
No Hp.Saudara tidak serumah :
Nama saudara :
Hubungan :
Alamat :
Tlp:`;

export const formText = `FORMULIR PENGAJUAN KREDIT - SRB MOTOR
----------------------------------
${formBody}`;

export const termsSections: LegalSection[] = [
  {
    h: "Ketentuan Umum",
    icon: <HelpCircle className="w-5 h-5" />,
    p: "SRB Motor adalah platform resmi penjualan sepeda motor bekas premium. Setiap transaksi melalui platform ini dilindungi oleh hukum perdagangan yang berlaku di Republik Indonesia.",
    list: [
      "Pengguna wajib berusia minimal 17 tahun",
      "Memiliki identitas resmi (KTP/SIM)",
      "Setuju mematuhi kode etik transaksi aman",
    ],
  },
  {
    h: "Harga & Pembayaran",
    icon: <Bike className="w-5 h-5" />,
    p: "Harga yang tertera adalah OTR wilayah setempat. Kami menerima pembayaran Tunai dan Kredit melalui mitra lembaga pembiayaan resmi (Leasing).",
    list: [
      "Harga sewaktu-waktu dapat berubah sebelum ada booking fee",
      "Pembayaran sah hanya melalui rekening PT Sinar Surya Matahari",
      "Bukti transfer wajib diunggah ke sistem untuk verifikasi",
    ],
  },
  {
    h: "Pembatalan & Refund",
    icon: <MessageSquare size={24} />,
    p: "Kami menghargai fleksibilitas Anda. Kebijakan pengembalian dana kami dirancang untuk melindungi kedua belah pihak.",
    list: [
      "Refund 100% jika pengajuan kredit ditolak leasing",
      "Potongan administrasi 5% jika pembatalan sepihak setelah unit siap",
      "Proses refund memakan waktu 3-5 hari kerja",
    ],
  },
  {
    h: "Garansi Kualitas",
    icon: <ShieldCheck className="w-5 h-5" />,
    p: "Setiap unit motor mendapatkan jaminan mesin selama 6 bulan atau 5.000 KM. Garansi mencakup komponen transmisi dan blok mesin utama.",
    list: [
      "Wajib melakukan servis rutin di bengkel rekanan",
      "Garansi batal jika ada modifikasi ilegal",
      "Klaim garansi wajib menyertakan sertifikat inspeksi",
    ],
  },
];

export const privacySections: LegalSection[] = [
  {
    h: "Pengumpulan Data",
    icon: <Lock className="w-5 h-5" />,
    p: "Kami mengumpulkan data Anda semata-mata untuk keperluan verifikasi transaksi dan pengajuan kredit yang aman.",
    list: [
      "Data identitas (KTP/KK)",
      "Informasi kontak (WA/Email)",
      "Data perangkat untuk keamanan sistem",
    ],
  },
  {
    h: "Keamanan Dokumen",
    icon: <FileCheck className="w-5 h-5" />,
    p: "Setiap dokumen yang diunggah diproses melalui enkripsi AES-256 dan hanya dapat diakses oleh pihak berwenang.",
    list: [
      "Storage cloud terenkripsi",
      "Akses terbatas bagi tim analis",
      "Audit keamanan sistem secara berkala",
    ],
  },
  {
    h: "Berbagi Pihak Ketiga",
    icon: <Truck className="w-5 h-5" />,
    p: "Data Anda hanya dibagikan kepada mitra Leasing pilihan Anda yang telah terdaftar dan diawasi oleh OJK.",
    list: [
      "Mitra leasing (BAF, Adira, dll)",
      "Layanan pengiriman (Logistik internal)",
      "Pihak asuransi (jika memilih opsi asuransi)",
    ],
  },
  {
    h: "Transparansi Google",
    icon: <Mail className="w-5 h-5" />,
    p: "Integrasi Google Auth hanya untuk mempermudah login tanpa menyimpan password Anda di database kami.",
    list: [
      "Hanya mengambil Nama & Email profil",
      "Tidak ada tracking aktivitas browser lain",
      "Opsi hapus tautan akun kapan saja",
    ],
  },
];
