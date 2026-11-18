// Data section "Cara Kerja" (handoff Amel Revisi 12). Gambar bisa diganti di sini tanpa menyentuh komponen.
// Teks dua bahasa: [ID, EN]. Judul langkah tetap dari kamus desain (tx.s1t..s4t) agar sama dengan bagian lain situs.
import { Search, MapPin, FileCheck, KeyRound, type LucideIcon } from 'lucide-react';

export type Lang = 'id' | 'en';
export type Bi = readonly [id: string, en: string];

export type ProcessStep = {
  id: string;
  number: string;
  /** kunci judul di kamus desain (tx) */
  titleKey: 's1t' | 's2t' | 's3t' | 's4t';
  /** cadangan bila tx belum tersedia */
  title: Bi;
  description: Bi;
  details: readonly [Bi, Bi, Bi, Bi];
  icon: LucideIcon;
  image: { src: string; width: number; height: number; alt: Bi } | null;
  placeholderLabel?: Bi;
};

export const processSteps: readonly ProcessStep[] = [
  {
    id: 'cari', number: '01', titleKey: 's1t', title: ['Cari & simpan', 'Search & save'], icon: Search,
    description: ['Filter properti berdasarkan tipe, lokasi, dan budget.', 'Filter properties by type, location, and budget.'],
    details: [['Pilih lokasi.', 'Choose a location.'], ['Tentukan budget.', 'Set your budget.'], ['Pilih tipe properti.', 'Pick a property type.'], ['Simpan properti favorit.', 'Save your favourite properties.']],
    image: { src: '/images/process/ck-01-cari-simpan.jpg', width: 1200, height: 686, alt: ['Rumah modern tropis dengan taman depan', 'Modern tropical house with a front garden'] },
  },
  {
    id: 'survei', number: '02', titleKey: 's2t', title: ['Survei bareng owner', 'Visit with the owner'], icon: MapPin,
    description: ['Atur jadwal kunjungan dan survei langsung.', 'Schedule a visit and see it in person.'],
    details: [['Pilih jadwal.', 'Pick a schedule.'], ['Kunjungi lokasi.', 'Visit the location.'], ['Diskusikan kondisi properti.', 'Discuss the property condition.'], ['Evaluasi lingkungan sekitar.', 'Evaluate the neighbourhood.']],
    image: { src: '/images/process/ck-02-survei.jpg', width: 1024, height: 576, alt: ['Deretan rumah cluster yang disurvei', 'Row of cluster homes being visited'] },
  },
  {
    id: 'legal', number: '03', titleKey: 's3t', title: ['Cek legalitas properti', 'Legal check'], icon: FileCheck,
    description: ['Pemeriksaan dokumen dan legalitas properti.', 'Document and legal checks for the property.'],
    details: [['SHM / HGB.', 'SHM / HGB land certificate.'], ['IMB / PBG.', 'IMB / PBG building permit.'], ['PBB.', 'PBB property tax.'], ['Pemeriksaan potensi sengketa.', 'Checks for potential disputes.']],
    // Foto dokumen legalitas belum ada dari Vian: tampil placeholder berlabel.
    image: null,
    placeholderLabel: ['Placeholder: foto dokumen legalitas (belum ada aset)', 'Placeholder: legal documents photo (asset pending)'],
  },
  {
    id: 'deal', number: '04', titleKey: 's4t', title: ['Deal & serah terima', 'Deal & handover'], icon: KeyRound,
    description: ['Pendampingan negosiasi hingga proses serah terima.', 'Support from negotiation through to handover.'],
    details: [['Negosiasi harga.', 'Price negotiation.'], ['Pemeriksaan dokumen transaksi.', 'Transaction document review.'], ['Proses akad atau tanda tangan sewa.', 'Purchase signing or lease signing.'], ['Serah terima properti.', 'Property handover.']],
    image: { src: '/images/process/ck-04-serah-terima.jpg', width: 1280, height: 720, alt: ['Ruang keluarga siap huni saat serah terima', 'Move-in ready living room at handover'] },
  },
];

export const processText = {
  hint: ['Klik langkah untuk melihat detail, atau scroll untuk mengikuti alurnya.', 'Click a step to see details, or scroll to follow the journey.'],
  more: ['Lihat detail', 'See details'],
  less: ['Tutup detail', 'Hide details'],
  done: ['Selesai', 'Done'],
} as const satisfies Record<string, Bi>;

export const pick = (b: Bi, lang: Lang) => (lang === 'en' ? b[1] : b[0]);
