
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedMenu from './components/FeaturedMenu';
import FullMenu from './components/FullMenu';
import CTA from './components/CTA';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

const HomePage: React.FC<{ onReserveClick: () => void; onViewMenu: () => void }> = ({ onReserveClick, onViewMenu }) => (
  <>
    <Hero onReserveClick={onReserveClick} />
    <About />
    <FeaturedMenu onViewFullMenu={onViewMenu} />
    <CTA onBookClick={onReserveClick} />
  </>
);

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleBooking = () => setIsBookingOpen(!isBookingOpen);

  const goToMenu = () => {
    navigate('/menu');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const goToHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const currentView = location.pathname === '/menu' ? 'menu' : 'home';

  useEffect(() => {
    if (isBookingOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isBookingOpen]);

  return (
    <div className="min-h-screen">
      <Navbar
        onBookClick={toggleBooking}
        onMenuClick={goToMenu}
        onLogoClick={goToHome}
        currentView={currentView}
      />

      <main>
        <Routes>
          <Route path="/" element={<HomePage onReserveClick={toggleBooking} onViewMenu={goToMenu} />} />
          <Route path="/menu" element={<FullMenu onBackToHome={goToHome} />} />
        </Routes>
      </main>

      <Footer />

      {isBookingOpen && (
        <BookingModal onClose={toggleBooking} />
      )}
    </div>
  );
};

export default App;
