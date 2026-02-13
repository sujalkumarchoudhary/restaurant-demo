
import * as React from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';

interface BookingModalProps {
  onClose: () => void;
}

interface BookingFormData {
  date: string;
  time: string;
  guests: string;
  email: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    date: '',
    time: '18:00',
    guests: '',
    email: '',
  });

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Calculate today's date in YYYY-MM-DD format for the 'min' attribute
  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Connect to a real backend API
    console.log('Booking submitted:', formData);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Focus trap
  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== 'Tab' || !modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background-dark/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div
        ref={modalRef}
        className="relative bg-white w-full max-w-lg rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] overflow-y-auto no-scrollbar"
        onKeyDown={handleKeyDown}
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 text-text-muted hover:text-text-main transition-colors z-10 p-1 bg-white/50 backdrop-blur-sm rounded-full"
          aria-label="Close booking modal"
        >
          <span className="material-symbols-outlined text-xl sm:text-2xl">close</span>
        </button>

        {step === 1 ? (
          <div className="p-6 sm:p-10 lg:p-12">
            <div className="mb-8 sm:mb-10 text-center">
              <h3 id="booking-modal-title" className="text-2xl sm:text-3xl font-black text-text-main mb-2">Book Your Table</h3>
              <p className="text-sm sm:text-base text-text-muted">Fill in your details for reservation.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="booking-date" className="text-[10px] font-bold uppercase tracking-widest text-text-muted px-1">Date</label>
                  <input
                    id="booking-date"
                    name="date"
                    required
                    type="date"
                    min={today}
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-neutral-soft border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="booking-time" className="text-[10px] font-bold uppercase tracking-widest text-text-muted px-1">Time</label>
                  <select
                    id="booking-time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full bg-neutral-soft border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="18:00">18:00</option>
                    <option value="19:00">19:00</option>
                    <option value="20:00">20:00</option>
                    <option value="21:00">21:00</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="booking-guests" className="text-[10px] font-bold uppercase tracking-widest text-text-muted px-1">Guests</label>
                <input
                  id="booking-guests"
                  name="guests"
                  required
                  type="number"
                  min="1"
                  max="10"
                  placeholder="Number of guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-neutral-soft border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="booking-email" className="text-[10px] font-bold uppercase tracking-widest text-text-muted px-1">Contact Email</label>
                <input
                  id="booking-email"
                  name="email"
                  required
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-neutral-soft border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <button
                disabled={loading}
                className="w-full bg-primary text-white h-12 sm:h-14 rounded-xl font-bold shadow-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span className="animate-spin material-symbols-outlined text-xl">progress_activity</span>
                ) : (
                  <>Confirm Booking</>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="p-10 sm:p-12 text-center space-y-6 sm:space-y-8 py-16 sm:py-20">
            <div className="size-16 sm:size-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary animate-bounce">
              <span className="material-symbols-outlined text-3xl sm:text-4xl">check_circle</span>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-2xl sm:text-3xl font-black text-text-main">Reservation Confirmed!</h3>
              <p className="text-sm sm:text-lg text-text-muted max-w-xs mx-auto">
                We've sent a confirmation email. We look forward to seeing you.
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-full border-2 border-primary text-primary h-12 sm:h-14 rounded-xl font-bold hover:bg-primary hover:text-white transition-all"
            >
              Great, thank you
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
