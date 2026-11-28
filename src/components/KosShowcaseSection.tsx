import React, { useState, useEffect } from 'react';
import type { KosItem, RoomType } from '../data/kosData';
import {
  Bed,
  Check,
  MapPin,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Calculator,
  BadgePercent,
  CheckCircle2,
  Clock,
  Navigation,
  Bath,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Info,
  PlayCircle,
  Camera,
  Building2,
  Tv
} from 'lucide-react';

interface KosShowcaseProps {
  allKos: KosItem[];
  activeKos: KosItem;
  onSelectKos: (kosId: string) => void;
  onSelectRoomForBooking: (room: RoomType, durationName: string, totalPrice: number) => void;
}

export const KosShowcaseSection: React.FC<KosShowcaseProps> = ({
  allKos,
  activeKos,
  onSelectKos,
  onSelectRoomForBooking
}) => {
  const [activeRoomIdx, setActiveRoomIdx] = useState<number>(0);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);
  const [showVideoInViewer, setShowVideoInViewer] = useState<boolean>(false);

  // Lightbox for either room images or facility gallery
  const [lightboxMedia, setLightboxMedia] = useState<{
    images: { url: string; title: string; desc?: string }[];
    index: number;
  } | null>(null);

  // State Kalkulator Sewa
  const [calcDuration, setCalcDuration] = useState<'1' | '3' | '6' | '12'>('1');

  // Reset room & photo selection when switching kos
  useEffect(() => {
    setActiveRoomIdx(0);
    setActivePhotoIdx(0);
    setShowVideoInViewer(false);
    setCalcDuration(activeKos.hasDurationDiscounts ? '6' : '1');
  }, [activeKos.id, activeKos.hasDurationDiscounts]);

  const activeRoom = activeKos.roomTypes[activeRoomIdx] || activeKos.roomTypes[0];

  // Reset photo index when switching room type
  const handleSelectRoomTab = (idx: number) => {
    setActiveRoomIdx(idx);
    setActivePhotoIdx(0);
    setShowVideoInViewer(false);
  };

  const photoItems =
    activeRoom.photoDetails && activeRoom.photoDetails.length > 0
      ? activeRoom.photoDetails
      : activeRoom.images.map((url, idx) => ({
          url,
          title: `${activeRoom.name} - Foto ${idx + 1}`,
          desc: activeRoom.tagline,
          thumbLabel: `Foto ${idx + 1}`
        }));

  const nextPhoto = () => {
    setShowVideoInViewer(false);
    setActivePhotoIdx((prev) => (prev + 1) % photoItems.length);
  };

  const prevPhoto = () => {
    setShowVideoInViewer(false);
    setActivePhotoIdx((prev) => (prev - 1 + photoItems.length) % photoItems.length);
  };

  // Hitung harga kalkulator secara akurat per jenis kos
  const calculateTotal = () => {
    const months = Number(calcDuration);
    const bookingFee = activeRoom.bookingFeePercent
      ? Math.round((activeRoom.priceMonthly * activeRoom.bookingFeePercent) / 100)
      : 0;

    if (activeKos.hasDurationDiscounts) {
      switch (calcDuration) {
        case '1':
          return {
            total: activeRoom.priceMonthly,
            monthly: activeRoom.priceMonthly,
            discount: 0,
            bookingFee,
            label: '1 Bulan'
          };
        case '3': {
          const total = activeRoom.priceQuarterly || activeRoom.priceMonthly * 3;
          return {
            total,
            monthly: Math.round(total / 3),
            discount: activeRoom.priceMonthly * 3 - total,
            bookingFee,
            label: '3 Bulan (Paket Kuartal)'
          };
        }
        case '6': {
          const total = activeRoom.priceSemester || activeRoom.priceMonthly * 6;
          return {
            total,
            monthly: Math.round(total / 6),
            discount: activeRoom.priceMonthly * 6 - total,
            bookingFee,
            label: '6 Bulan (1 Semester PU)'
          };
        }
        case '12': {
          const total = activeRoom.priceYearly || activeRoom.priceMonthly * 12;
          return {
            total,
            monthly: Math.round(total / 12),
            discount: activeRoom.priceMonthly * 12 - total,
            bookingFee,
            label: '12 Bulan (1 Tahun)'
          };
        }
      }
    }

    return {
      total: activeRoom.priceMonthly * months,
      monthly: activeRoom.priceMonthly,
      discount: 0,
      bookingFee,
      label: months === 1 ? '1 Bulan' : `${months} Bulan`
    };
  };

  const calcResult = calculateTotal();

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(num);
  };

  // Shared facilities photos (for kos with dedicated shared/environment photos different from room images)
  const sharedFacilityGallery = activeKos.gallery.filter(
    (g) => g.category === 'fasilitas' || g.category === 'lingkungan'
  );
  const showSharedGallery =
    activeKos.id !== 'kos-abs' && sharedFacilityGallery.length > 0;

  return (
    <section id="tipe-kamar" className="py-14 sm:py-20 bg-transparent relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF2EC] text-[#3D6B49] text-xs font-bold mb-3 border border-[#D1E4D6]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#568763]" />
            <span>Katalog Resmi Mitra Kos Connect ({allKos.length} Kos Terverifikasi)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#423028] tracking-tight">
            Pilih Kos & Fasilitas <span className="text-[#E0707D]">{activeKos.name}</span>
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-[#755C51] leading-relaxed">
            {activeKos.tagline}
          </p>

          {/* Quick Distance Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#EBDAC8] text-xs font-semibold text-[#5E4339] shadow-xs">
              <Navigation className="w-3 h-3 text-[#E0707D]" />
              {activeKos.distanceToCampus.distanceKm} ke Kampus PU
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#EBDAC8] text-xs font-semibold text-[#5E4339] shadow-xs">
              <Clock className="w-3 h-3 text-[#F6B84A]" />
              {activeKos.distanceToCampus.motorbike}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#EBDAC8] text-xs font-semibold text-[#5E4339] shadow-xs">
              <MapPin className="w-3 h-3 text-[#568763]" />
              {activeKos.area}
            </span>
          </div>
        </div>

        {/* MULTI-KOS SWITCHER */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-8">
          {allKos.map((kosItem, index) => {
            const isSelected = kosItem.id === activeKos.id;
            const lowestPrice = Math.min(...kosItem.roomTypes.map((r) => r.priceMonthly));
            const highestPrice = Math.max(...kosItem.roomTypes.map((r) => r.priceMonthly));
            const priceRangeText =
              lowestPrice === highestPrice
                ? `${formatRupiah(lowestPrice)}/bln`
                : `${formatRupiah(lowestPrice)} – ${formatRupiah(highestPrice)}/bln`;

            return (
              <button
                key={kosItem.id}
                onClick={() => onSelectKos(kosItem.id)}
                className={`text-left p-4 sm:p-5 rounded-2xl border-2 transition-all relative ${
                  isSelected
                    ? 'border-[#E0707D] bg-white shadow-md shadow-[#E0707D]/10'
                    : 'border-[#EBDAC8] bg-[#FAF3E8]/70 hover:bg-white hover:border-[#D8BEA8]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                          index === 0
                            ? 'bg-[#EAF2EC] text-[#3D6B49]'
                            : 'bg-[#FEF4E0] text-[#8B5A12]'
                        }`}
                      >
                        {kosItem.partnerStatus}
                      </span>
                      {kosItem.pricePeriodLabel && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#FCECEE] text-[#E0707D]">
                          {kosItem.pricePeriodLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#423028] flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-[#E0707D] shrink-0" />
                      <span>{kosItem.name}</span>
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#755C51] mt-0.5">
                      {kosItem.kosCategory}
                    </p>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      isSelected
                        ? 'bg-[#E0707D] border-[#E0707D] text-white'
                        : 'border-[#D8BEA8] bg-white text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-[#F1E4D6] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold text-[#423028]">{priceRangeText}</span>
                  <span className="text-[11px] font-semibold text-[#5E4339]">
                    {kosItem.roomTypes.length === 1
                      ? '1 Tipe Kamar • Tanpa Deposit'
                      : `${kosItem.roomTypes.length} Tipe Kamar • Deposit Rp 1 jt`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Promo Banner */}
        {activeKos.promoInfo && (
          <div className="mb-8 sm:mb-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#FCECEE] via-[#FEF4E0] to-[#FCECEE] border border-[#F8C8CE] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#E0707D] text-white flex items-center justify-center shrink-0">
                <BadgePercent className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E0707D] bg-white px-2 py-0.5 rounded-md">
                    {activeKos.promoInfo.badge}
                  </span>
                  <span className="text-[11px] text-[#755C51] font-medium">
                    {activeKos.promoInfo.expiryDate}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#423028] mt-0.5">
                  {activeKos.promoInfo.discountText}
                </p>
              </div>
            </div>
            <a
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#E0707D] hover:bg-[#CF5D6B] transition-colors shrink-0 shadow-xs"
            >
              <span>Booking via WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* ROOM TYPE SELECTOR TABS (appears for multi-room kos like Deluxe, Standard 1, Standard 2) */}
        {activeKos.roomTypes.length > 1 && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#423028]">
                Pilih Tipe Kamar di {activeKos.name}:
              </span>
              {activeKos.pricePeriodLabel && (
                <span className="text-[11px] font-semibold text-[#755C51]">
                  {activeKos.pricePeriodLabel}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeKos.roomTypes.map((room, rIdx) => {
                const isRoomSelected = rIdx === activeRoomIdx;
                return (
                  <button
                    key={room.id}
                    onClick={() => handleSelectRoomTab(rIdx)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all flex items-center justify-between gap-2 ${
                      isRoomSelected
                        ? 'border-[#5E4339] bg-[#5E4339] text-white shadow-sm'
                        : 'border-[#EBDAC8] bg-white text-[#423028] hover:border-[#D8BEA8]'
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold flex items-center gap-1.5">
                        <span>{room.shortName || room.name}</span>
                        {room.videoUrl && (
                          <PlayCircle
                            className={`w-3.5 h-3.5 ${
                              isRoomSelected ? 'text-[#F6B84A]' : 'text-[#E0707D]'
                            }`}
                          />
                        )}
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          isRoomSelected ? 'text-white/80' : 'text-[#755C51]'
                        }`}
                      >
                        {room.images.length} foto{room.videoUrl ? ' + 1 video' : ''}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-extrabold">
                        {formatRupiah(room.priceMonthly)}
                      </div>
                      <div
                        className={`text-[10px] ${
                          isRoomSelected ? 'text-white/75' : 'text-[#755C51]'
                        }`}
                      >
                        / bulan
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MASTER FEATURE SHOWCASE */}
        <div className="bg-white rounded-3xl border-2 border-[#EBDAC8] shadow-sm overflow-hidden mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            {/* Left Column: Natural Uncropped Photo / Video Viewer */}
            <div className="lg:col-span-7 p-4 sm:p-6 bg-[#FAF4EB]/60 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#EBDAC8]">
              {/* Main Display Area */}
              <div className="relative rounded-2xl overflow-hidden bg-[#2D231E]/5 border border-[#EBDAC8] flex items-center justify-center h-[340px] sm:h-[440px] md:h-[480px]">
                {showVideoInViewer && activeRoom.videoUrl ? (
                  <video
                    src={activeRoom.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-full max-w-full rounded-xl bg-black"
                  />
                ) : (
                  <img
                    src={photoItems[activePhotoIdx]?.url}
                    alt={photoItems[activePhotoIdx]?.title}
                    className="max-h-full max-w-full object-contain mx-auto transition-all duration-300"
                  />
                )}

                {/* Top Floating Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#E0707D] text-white shadow-xs flex items-center gap-1">
                    <Bath className="w-3.5 h-3.5" />
                    Kamar Mandi Dalam
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#568763] text-white shadow-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {activeRoom.availabilityLabel ||
                      (activeRoom.availableRooms
                        ? `Sisa ${activeRoom.availableRooms} Kamar`
                        : 'Cek Ketersediaan')}
                  </span>
                </div>

                {/* Top Right Actions (Zoom + Optional Video Toggle) */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                  {activeRoom.videoUrl && (
                    <button
                      onClick={() => setShowVideoInViewer((prev) => !prev)}
                      className={`px-2.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors shadow-xs ${
                        showVideoInViewer
                          ? 'bg-[#E0707D] text-white'
                          : 'bg-black/60 hover:bg-black/80 text-white'
                      }`}
                    >
                      {showVideoInViewer ? (
                        <>
                          <Camera className="w-3.5 h-3.5" />
                          <span>Foto</span>
                        </>
                      ) : (
                        <>
                          <PlayCircle className="w-3.5 h-3.5 text-[#F6B84A]" />
                          <span>Video Tour</span>
                        </>
                      )}
                    </button>
                  )}

                  {!showVideoInViewer && (
                    <button
                      onClick={() =>
                        setLightboxMedia({
                          images: photoItems,
                          index: activePhotoIdx
                        })
                      }
                      className="p-2 rounded-xl bg-black/50 hover:bg-black/70 text-white transition-colors"
                      title="Lihat ukuran penuh"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Navigation Arrows (for photos) */}
                {!showVideoInViewer && photoItems.length > 1 && (
                  <>
                    <button
                      onClick={prevPhoto}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#423028] shadow-md flex items-center justify-center transition-all z-10"
                      aria-label="Foto sebelumnya"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextPhoto}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#423028] shadow-md flex items-center justify-center transition-all z-10"
                      aria-label="Foto selanjutnya"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Bottom Caption Pill */}
                {!showVideoInViewer && (
                  <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-xs px-3.5 py-2 rounded-xl text-white text-xs flex items-center justify-between z-10">
                    <div className="truncate pr-2">
                      <span className="font-bold">{photoItems[activePhotoIdx]?.title}</span>
                    </div>
                    <span className="text-[11px] text-white/80 shrink-0 font-mono">
                      {activePhotoIdx + 1} / {photoItems.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Clean Thumbnails Strip */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-[#755C51] mb-2 font-medium">
                  <span className="font-bold text-[#423028]">
                    {photoItems.length} Foto Asli {activeRoom.shortName || 'Kamar'}
                    {activeRoom.videoUrl ? ' + 1 Video Tour' : ''}:
                  </span>
                  <span className="text-[11px] text-[#E0707D]">Klik untuk melihat</span>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-2.5">
                  {photoItems.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setShowVideoInViewer(false);
                        setActivePhotoIdx(i);
                      }}
                      className={`relative rounded-xl overflow-hidden aspect-[3/4] border-2 bg-white transition-all ${
                        !showVideoInViewer && activePhotoIdx === i
                          ? 'border-[#E0707D] ring-2 ring-[#E0707D]/30 scale-102 shadow-xs'
                          : 'border-[#EBDAC8] opacity-75 hover:opacity-100 hover:border-[#D8BEA8]'
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 inset-x-0 bg-black/65 text-white text-[9px] font-bold py-0.5 text-center truncate px-0.5">
                        {item.thumbLabel || `Foto ${i + 1}`}
                      </div>
                    </button>
                  ))}

                  {activeRoom.videoUrl && (
                    <button
                      onClick={() => setShowVideoInViewer(true)}
                      className={`relative rounded-xl overflow-hidden aspect-[3/4] border-2 bg-[#423028] text-white flex flex-col items-center justify-center gap-1 p-1 transition-all ${
                        showVideoInViewer
                          ? 'border-[#E0707D] ring-2 ring-[#E0707D]/30 scale-102 shadow-xs'
                          : 'border-[#EBDAC8] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <PlayCircle className="w-7 h-7 text-[#F6B84A]" />
                      <span className="text-[10px] font-bold text-center leading-tight">
                        Video Kamar
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Room Details, Pricing & Facilities */}
            <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                {/* Room Eyebrow */}
                <div className="flex items-center gap-1.5 text-xs text-[#E0707D] font-bold uppercase tracking-wider mb-1">
                  <Bath className="w-4 h-4" />
                  <span>{activeKos.name}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#423028] leading-tight">
                  {activeRoom.name}
                </h3>

                <p className="text-xs text-[#755C51] mt-1.5 leading-relaxed">
                  {activeRoom.tagline}
                </p>

                {/* Price Box */}
                <div className="mt-4 p-4 rounded-2xl bg-[#FAF3E8] border border-[#EBDAC8]">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-[#755C51] font-medium">
                        Harga Sewa Bulanan
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#423028]">
                        {formatRupiah(activeRoom.priceMonthly)}
                        <span className="text-xs font-normal text-[#755C51]"> /bln</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-[#3D6B49] bg-[#EAF2EC] px-2.5 py-1 rounded-md inline-block">
                        {activeKos.id === 'kos-abs'
                          ? 'Free WiFi & Air'
                          : 'Include WiFi, Air & TV'}
                      </span>
                      <div className="text-[10px] text-[#E0707D] font-bold mt-1">
                        {activeRoom.deposit === 0
                          ? 'Tanpa Deposit (Rp 0)'
                          : `Deposit: ${formatRupiah(activeRoom.deposit)}`}
                      </div>
                    </div>
                  </div>

                  {activeRoom.bookingFeePercent && (
                    <div className="mt-2.5 pt-2.5 border-t border-[#E8D6C3] text-[11px] text-[#5E4339] leading-snug">
                      • <strong>Booking Fee 50%</strong> (
                      {formatRupiah(
                        Math.round((activeRoom.priceMonthly * activeRoom.bookingFeePercent) / 100)
                      )}
                      ) dihitung sebagai bagian deposit saat check-in.
                    </div>
                  )}
                </div>

                {/* Key Specs Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#FFFDF9] border border-[#EFE4D6]">
                    <span className="text-[#755C51] block text-[10px]">
                      {activeRoom.bathroomSize ? 'Ukuran Kamar:' : 'Tipe / Spesifikasi:'}
                    </span>
                    <strong className="text-[#423028] font-bold">{activeRoom.size}</strong>
                  </div>

                  {activeRoom.bathroomSize ? (
                    <div className="p-2.5 rounded-xl bg-[#FFFDF9] border border-[#EFE4D6]">
                      <span className="text-[#755C51] block text-[10px]">K. Mandi Dalam:</span>
                      <strong className="text-[#423028] font-bold">{activeRoom.bathroomSize}</strong>
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-[#FFFDF9] border border-[#EFE4D6]">
                      <span className="text-[#755C51] block text-[10px]">Kamar Mandi:</span>
                      <strong className="text-[#423028] font-bold">Dalam + Water Heater</strong>
                    </div>
                  )}

                  <div className="p-2.5 rounded-xl bg-[#FFFDF9] border border-[#EFE4D6] col-span-2 sm:col-span-1">
                    <span className="text-[#755C51] block text-[10px]">Kasur & TV:</span>
                    <strong className="text-[#423028] font-bold">
                      {activeKos.id === 'kos-abs' ? activeRoom.bedType : 'Single Bed + Smart TV'}
                    </strong>
                  </div>
                </div>

                {/* Facilities Checklist */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#423028] mb-2.5">
                    Fasilitas yang Didapatkan:
                  </div>
                  <div className="space-y-2">
                    {activeRoom.roomFacilities.map((fac, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#5E4339]">
                        <div className="w-4 h-4 rounded-full bg-[#EAF2EC] text-[#568763] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{fac}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-[#F1E4D6]">
                <button
                  onClick={() => {
                    onSelectRoomForBooking(
                      activeRoom,
                      activeKos.hasDurationDiscounts ? '6 Bulan (1 Semester PU)' : '1 Bulan',
                      activeKos.hasDurationDiscounts
                        ? activeRoom.priceSemester || activeRoom.priceMonthly
                        : activeRoom.priceMonthly
                    );
                  }}
                  className="w-full py-4 px-5 rounded-2xl bg-[#E0707D] hover:bg-[#CF5D6B] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-md shadow-[#E0707D]/25 transition-all active:scale-[0.98]"
                >
                  <span>Pilih & Booking {activeRoom.shortName || 'Kamar Ini'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-[#755C51] text-center mt-2">
                  {activeKos.id === 'kos-abs'
                    ? '⚡ Bisa jadwalkan survei lokasi langsung sebelum fix sewa.'
                    : '⚡ Selama belum pembayaran booking 50%, kamar belum dapat di-keep.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SHARED FACILITIES & ENVIRONMENT GALLERY (for Kos Campur Mitra #2) */}
        {showSharedGallery && (
          <div className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E0707D]">
                  Foto Asli Area Umum
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#423028] mt-0.5">
                  Fasilitas Bersama & Lingkungan {activeKos.name}
                </h3>
              </div>
              <span className="text-xs text-[#755C51]">
                Klik foto mana saja untuk memperbesar
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {sharedFacilityGallery.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    setLightboxMedia({
                      images: sharedFacilityGallery,
                      index: idx
                    })
                  }
                  className="group text-left rounded-2xl overflow-hidden bg-white border border-[#EBDAC8] hover:border-[#E0707D] transition-all shadow-2xs flex flex-col"
                >
                  <div className="relative w-full aspect-[4/3] bg-[#FAF3E8] overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/45 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-bold text-[#423028] line-clamp-1">
                      {item.title}
                    </div>
                    {item.desc && (
                      <p className="text-[11px] text-[#755C51] mt-0.5 line-clamp-2 leading-snug">
                        {item.desc}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* FULLSCREEN LIGHTBOX MODAL */}
        {lightboxMedia && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <button
              onClick={() => setLightboxMedia(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors z-20"
              aria-label="Tutup"
            >
              <X className="w-6 h-6" />
            </button>

            {lightboxMedia.images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setLightboxMedia((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index - 1 + prev.images.length) % prev.images.length
                          }
                        : null
                    )
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors z-20"
                  aria-label="Sebelumnya"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={() =>
                    setLightboxMedia((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                    )
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors z-20"
                  aria-label="Selanjutnya"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
              <img
                src={lightboxMedia.images[lightboxMedia.index]?.url}
                alt={lightboxMedia.images[lightboxMedia.index]?.title}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
              />
              <div className="mt-3 text-white text-center px-4">
                <div className="text-sm font-bold">
                  {lightboxMedia.images[lightboxMedia.index]?.title}
                </div>
                {lightboxMedia.images[lightboxMedia.index]?.desc && (
                  <div className="text-xs text-white/75 mt-0.5">
                    {lightboxMedia.images[lightboxMedia.index]?.desc}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* KALKULATOR SEWA */}
        <div className="mb-14 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#EBDAC8] shadow-xs">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-[#FEF4E0] text-[#D98A1E] shrink-0">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#423028]">
                  Simulasi Biaya Sewa {activeRoom.shortName || activeKos.name}
                </h3>
                <p className="text-xs text-[#755C51]">
                  {activeKos.hasDurationDiscounts
                    ? 'Pilih durasi sewa untuk melihat diskon paket semesteran atau tahunan'
                    : 'Hitung estimasi sewa bulanan, deposit & booking fee 50% untuk keep kamar'}
                </p>
              </div>
            </div>

            {/* Duration Selector */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-[#423028] mb-2 uppercase tracking-wider">
                Pilih Durasi Sewa:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(activeKos.hasDurationDiscounts
                  ? [
                      { key: '1', label: '1 Bulan', note: 'Bulanan' },
                      { key: '3', label: '3 Bulan', note: 'Hemat 150rb' },
                      { key: '6', label: '1 Semester', note: 'Rekomendasi PU' },
                      { key: '12', label: '1 Tahun', note: 'Hemat s.d 1.5jt' }
                    ]
                  : [
                      { key: '1', label: '1 Bulan', note: 'Bayar Bulanan' },
                      { key: '3', label: '3 Bulan', note: 'Estimasi 3 Bln' },
                      { key: '6', label: '6 Bulan', note: '1 Semester PU' },
                      { key: '12', label: '12 Bulan', note: '1 Tahun' }
                    ]
                ).map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setCalcDuration(item.key as '1' | '3' | '6' | '12')}
                    className={`p-3 rounded-xl text-center border transition-all ${
                      calcDuration === item.key
                        ? 'border-[#E0707D] bg-[#E0707D] text-white shadow-xs'
                        : 'border-[#EBDAC8] bg-[#FAF3E8] text-[#423028] hover:border-[#D8BEA8]'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-bold">{item.label}</div>
                    <div
                      className={`text-[10px] mt-0.5 ${
                        calcDuration === item.key ? 'text-white/90' : 'text-[#568763] font-semibold'
                      }`}
                    >
                      {item.note}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Calculation Result */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#FAF3E8] border border-[#EBDAC8]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E8D6C3]">
                <div>
                  <span className="text-[11px] text-[#755C51]">
                    Estimasi Total Sewa ({calcResult.label} • {activeRoom.shortName || activeRoom.name})
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#423028]">
                    {formatRupiah(calcResult.total)}
                  </div>
                  <div className="text-xs text-[#755C51] mt-0.5">
                    Setara <strong className="text-[#423028]">{formatRupiah(calcResult.monthly)}</strong> / bulan
                  </div>
                </div>

                {calcResult.discount > 0 ? (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF2EC] text-[#3D6B49] text-xs font-bold border border-[#D1E4D6] self-start sm:self-auto">
                    <Sparkles className="w-3.5 h-3.5 text-[#568763]" />
                    <span>Hemat {formatRupiah(calcResult.discount)}!</span>
                  </div>
                ) : activeRoom.deposit > 0 ? (
                  <div className="p-2.5 rounded-xl bg-white border border-[#EBDAC8] text-[11px] text-[#423028] self-start sm:self-auto">
                    <div>
                      Deposit (Refundable): <strong>{formatRupiah(activeRoom.deposit)}</strong>
                    </div>
                    {calcResult.bookingFee > 0 && (
                      <div className="text-[#E0707D] font-bold mt-0.5">
                        Booking Fee 50% (Keep Kamar): {formatRupiah(calcResult.bookingFee)}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>

              {calcResult.bookingFee > 0 && activeRoom.deposit > 0 && (
                <div className="py-2.5 border-b border-[#E8D6C3] text-[11px] text-[#5E4339] leading-relaxed">
                  <strong>Catatan Deposit & Booking:</strong> Booking fee{' '}
                  <strong>{formatRupiah(calcResult.bookingFee)}</strong> (50% sewa kamar) langsung dihitung sebagai bagian dari deposit {formatRupiah(activeRoom.deposit)} saat check-in (sisa pelunasan deposit saat check-in: <strong>{formatRupiah(Math.max(0, activeRoom.deposit - calcResult.bookingFee))}</strong>). Deposit dikembalikan setelah checkout.
                </div>
              )}

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-[11px] text-[#755C51]">
                  {activeKos.id === 'kos-abs'
                    ? '✓ Free WiFi & Air Bersih • ✓ Tanpa Uang Deposit • Listrik Token Mandiri'
                    : '✓ Include Air, Water Heater, Smart TV, WiFi, Mesin Cuci & Free Cuci AC • Listrik Token'}
                </div>
                <button
                  onClick={() => {
                    onSelectRoomForBooking(activeRoom, calcResult.label, calcResult.total);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E0707D] hover:bg-[#CF5D6B] text-white text-xs font-bold transition-all shadow-xs shrink-0"
                >
                  <span>Pilih Paket & Chat WA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FASILITAS LENGKAP KOS */}
        <div id="fasilitas" className="pt-4 mb-14 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E4339] bg-[#FAF3E8] px-3 py-1 rounded-full border border-[#EBDAC8]">
              Fasilitas Kamar & Layanan
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#423028] mt-2">
              Kelengkapan di {activeKos.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#755C51] mt-1.5">
              {activeKos.id === 'kos-abs'
                ? 'Fokus pada kenyamanan kamar pribadi, privasi maksimal, bebas antri fasilitas, dan keamanan 24 jam.'
                : 'Fasilitas kamar lengkap (Smart TV, Water Heater, AC) plus fasilitas bersama lengkap (Dapur, Kulkas 2 Pintu, Mesin Cuci & Parkir).'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeKos.facilities.map((group, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-[#EBDAC8] shadow-xs"
              >
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#F1E4D6]">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF3E8] text-[#E0707D] flex items-center justify-center font-bold shrink-0">
                    {idx === 0 ? (
                      activeKos.id === 'kos-abs' ? (
                        <Bed className="w-4 h-4" />
                      ) : (
                        <Tv className="w-4 h-4" />
                      )
                    ) : (
                      <ShieldCheck className="w-4 h-4" />
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-[#423028]">
                    {group.category}
                  </h4>
                </div>

                <div className="space-y-3">
                  {group.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E0707D] mt-1.5 shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-[#423028]">{item.name}</div>
                        <p className="text-[11px] text-[#755C51] mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Info Banner */}
          {activeKos.importantNote && (
            <div className="mt-6 p-4.5 sm:p-5 rounded-2xl bg-[#FAF3E8] border border-[#EBDAC8] flex items-start gap-3.5 text-xs text-[#5E4339]">
              <div className="w-8 h-8 rounded-xl bg-white border border-[#EBDAC8] flex items-center justify-center text-[#E0707D] shrink-0 font-bold shadow-2xs">
                <Info className="w-4 h-4" />
              </div>
              <div className="leading-relaxed">
                <strong className="text-[#423028] block mb-1 text-xs sm:text-sm">
                  {activeKos.importantNote.title}:
                </strong>
                <p>{activeKos.importantNote.description}</p>
                {activeKos.importantNote.highlights && (
                  <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {activeKos.importantNote.highlights.map((hl, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-1.5 text-[11px] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#568763] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ATURAN & LINGKUNGAN KOS */}
        <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF3E8] border border-[#EBDAC8]">
          <div className="max-w-2xl mx-auto">
            <h4 className="text-base sm:text-lg font-bold text-[#423028] text-center mb-1">
              Tata Tertib & Ketentuan {activeKos.name}
            </h4>
            <p className="text-xs text-[#755C51] text-center mb-5">
              Lingkungan tenang agar seluruh mahasiswa PU dapat beristirahat dan belajar nyaman
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeKos.rules.map((rule, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white border border-[#EFE2D3] shadow-2xs"
                >
                  <div className="text-xs font-bold text-[#423028] flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#568763] shrink-0" />
                    <span>{rule.title}</span>
                  </div>
                  <p className="text-[11px] text-[#755C51] leading-relaxed">{rule.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
