import React from 'react';
import { getAllKos } from '../data/kosData';
import {
  GraduationCap,
  Building,
  HeartHandshake,
  CheckCircle,
  Sparkles,
  ArrowDownCircle
} from 'lucide-react';

interface AboutSectionProps {
  onSelectKosAndScroll: (kosId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onSelectKosAndScroll }) => {
  const allKos = getAllKos();

  return (
    <section id="tentang" className="py-16 sm:py-24 bg-[#FAF3E8]/80 backdrop-blur-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCECEE] text-[#E0707D] text-xs font-bold mb-3 border border-[#F8C8CE]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cerita di Balik Kos Connect</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5E4339] tracking-tight">
            Transisi Nyaman dari <span className="text-[#E0707D]">Dormy PU</span> ke Kos Incaran
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#7E6359] leading-relaxed">
            Sebagai mahasiswa President University, momen pindah dari asrama (Student Housing) seringkali bikin pusing: survei kesana-kemari, harga tidak jelas, atau fasilitas tidak sesuai ekspektasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF4EB] border border-[#EBDAC8] relative hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#FEF4E0] text-[#D98A1E] flex items-center justify-center mb-5 shadow-xs">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#5E4339] mb-2.5">
              1. Pusing Saat Move Out Dormy?
            </h3>
            <p className="text-xs sm:text-sm text-[#7E6359] leading-relaxed">
              Setelah selesai masa wajib tinggal di asrama President University, mahasiswa harus mencari hunian mandiri. Kos Connect hadir agar kamu tidak perlu keliling panas-panasan di Cikarang hanya untuk cari kos.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF4EB] border border-[#EBDAC8] relative hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#EBF3ED] text-[#6B9577] flex items-center justify-center mb-5 shadow-xs">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#5E4339] mb-2.5">
              2. Kemitraan Riil & Terverifikasi
            </h3>
            <p className="text-xs sm:text-sm text-[#7E6359] leading-relaxed">
              Setiap mitra kami — <span className="font-semibold text-[#5E4339]">Kos ABS</span>, <span className="font-semibold text-[#5E4339]">Kos Campur</span>, <span className="font-semibold text-[#5E4339]">Kos Roro Jonggrang</span>, hingga <span className="font-semibold text-[#5E4339]">Kos Bang Jun</span> — telah kami himpun foto asli, fasilitas, serta transparansi biayanya.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF4EB] border border-[#EBDAC8] relative hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#FCECEE] text-[#E0707D] flex items-center justify-center mb-5 shadow-xs">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#5E4339] mb-2.5">
              3. Tanpa Calo & No Biaya Admin
            </h3>
            <p className="text-xs sm:text-sm text-[#7E6359] leading-relaxed">
              Mahasiswa langsung terhubung dengan pengelola / PIC kos via WhatsApp. Harga sewa, deposit, dan ketentuan kamar 100% transparan tanpa mark-up perantara.
            </p>
          </div>
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#FAF4EB] via-[#FFFDF9] to-[#FAF4EB] border-2 border-[#EBDAC8] text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white border border-[#EBDAC8] flex items-center justify-center text-[#E0707D] shrink-0 shadow-xs">
              <CheckCircle className="w-7 h-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="text-base sm:text-lg font-bold text-[#5E4339]">
                  {allKos.length} Pilihan Kos Resmi Sekitar President University
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EBF3ED] text-[#476A50] text-[11px] font-bold">
                  Active
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#7E6359] mt-0.5">
                Dari yang khusus putri 7 menit jalan kaki, campur ber-Smart TV & Water Heater, tanpa deposit, sampai model petak luas yang boleh berdua — pilih sesuai budgetmu!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            {allKos.map((kosItem, idx) => (
              <button
                key={kosItem.id}
                onClick={() => onSelectKosAndScroll(kosItem.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-xs ${
                  idx % 2 === 0
                    ? 'bg-[#5E4339] hover:bg-[#3F2B23] text-white'
                    : 'bg-[#E0707D] hover:bg-[#CF5D6B] text-white'
                }`}
              >
                <span>{kosItem.name.replace(' (Mitra #2)', '')}</span>
                <ArrowDownCircle className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
