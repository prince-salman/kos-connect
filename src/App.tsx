import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { KosShowcaseSection } from './components/KosShowcaseSection';
import { BookingSection } from './components/BookingSection';
import { FutureExpansionSection } from './components/FutureExpansionSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackgroundDoodles } from './components/BackgroundDoodles';
import type { KosItem, RoomType } from './data/kosData';
import { getAllKos } from './data/kosData';

export function App() {
  const allKos = getAllKos();
  const [activeKosId, setActiveKosId] = useState<string>(allKos[0].id);
  const activeKos: KosItem = allKos.find((k) => k.id === activeKosId) || allKos[0];

  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(activeKos.roomTypes[0]);
  const [selectedDuration, setSelectedDuration] = useState<string>('1 Bulan');

  const handleSelectKos = (kosId: string) => {
    const found = allKos.find((k) => k.id === kosId);
    if (found) {
      setActiveKosId(found.id);
      setSelectedRoom(found.roomTypes[0]);
      setSelectedDuration(found.hasDurationDiscounts ? '6 Bulan (1 Semester PU)' : '1 Bulan');
    }
  };

  const handleJumpToKos = (kosId: string) => {
    handleSelectKos(kosId);
    const showcaseEl = document.getElementById('tipe-kamar');
    if (showcaseEl) {
      showcaseEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectRoomForBooking = (room: RoomType, durationName: string) => {
    setSelectedRoom(room);
    setSelectedDuration(durationName);

    const bookingElement = document.getElementById('booking');
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFFDF9] text-[#423028] flex flex-col font-sans selection:bg-[#FCECEE] selection:text-[#E0707D] overflow-x-hidden">
      {/* Texture, Dots & Atmosphere Background */}
      <BackgroundDoodles />

      {/* Top Navbar */}
      <Navbar activeKos={activeKos} />

      {/* Main Content Sections */}
      <main className="flex-1 w-full max-w-full">
        <HeroSection onSelectKosAndScroll={handleJumpToKos} />

        <AboutSection onSelectKosAndScroll={handleJumpToKos} />

        <KosShowcaseSection
          allKos={allKos}
          activeKos={activeKos}
          onSelectKos={handleSelectKos}
          onSelectRoomForBooking={handleSelectRoomForBooking}
        />

        <BookingSection
          allKos={allKos}
          activeKos={activeKos}
          onSelectKos={handleSelectKos}
          selectedRoom={selectedRoom}
          selectedDuration={selectedDuration}
        />

        <FutureExpansionSection />

        <FaqSection activeKos={activeKos} />
      </main>

      <Footer activeKos={activeKos} />

      <FloatingWhatsApp activeKos={activeKos} />
    </div>
  );
}

export default App;
