import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { TransformationSection } from './components/TransformationSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import {
  DEFAULT_OPENING_HOURS,
  DEFAULT_SAMPLE_REVIEWS,
  SERVICES_DATA,
  type OpeningHourRow,
  type SampleReview,
  type ServiceItem,
} from './data/studioData';

const STORAGE_KEYS = {
  prices: 'vera_studio_service_prices_v1',
  hours: 'vera_studio_opening_hours_v1',
  reviews: 'vera_studio_sample_reviews_v1',
};

function readInitialPrices(): Record<string, string> {
  const defaults = Object.fromEntries(
    SERVICES_DATA.map((s) => [s.id, s.defaultPrice])
  );
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.prices);
    if (!saved) return defaults;
    return { ...defaults, ...JSON.parse(saved) };
  } catch {
    return defaults;
  }
}

function readInitialHours(): OpeningHourRow[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.hours);
    if (!saved) return DEFAULT_OPENING_HOURS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_OPENING_HOURS;
  } catch {
    return DEFAULT_OPENING_HOURS;
  }
}

function readInitialReviews(): SampleReview[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.reviews);
    if (!saved) return DEFAULT_SAMPLE_REVIEWS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_SAMPLE_REVIEWS;
  } catch {
    return DEFAULT_SAMPLE_REVIEWS;
  }
}

export default function App() {
  const [prices, setPrices] = useState<Record<string, string>>(readInitialPrices);
  const [openingHours, setOpeningHours] = useState<OpeningHourRow[]>(readInitialHours);
  const [reviews, setReviews] = useState<SampleReview[]>(readInitialReviews);

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceName, setBookingServiceName] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.prices, JSON.stringify(prices));
    } catch {
      // Ignore storage quota errors
    }
  }, [prices]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.hours, JSON.stringify(openingHours));
    } catch {
      // Ignore storage quota errors
    }
  }, [openingHours]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const handleUpdatePrice = (serviceId: string, nextPrice: string) => {
    setPrices((prev) => ({ ...prev, [serviceId]: nextPrice }));
  };

  const handleResetPrices = () => {
    const defaults = Object.fromEntries(
      SERVICES_DATA.map((s) => [s.id, s.defaultPrice])
    );
    setPrices(defaults);
  };

  const handleUpdateHour = (id: string, hours: string) => {
    setOpeningHours((prev) =>
      prev.map((row) => (row.id === id ? { ...row, hours } : row))
    );
  };

  const handleResetHours = () => {
    setOpeningHours(DEFAULT_OPENING_HOURS);
  };

  const handleUpdateReview = (id: string, patch: Partial<SampleReview>) => {
    setReviews((prev) =>
      prev.map((rev) => (rev.id === id ? { ...rev, ...patch } : rev))
    );
  };

  const handleResetReviews = () => {
    setReviews(DEFAULT_SAMPLE_REVIEWS);
  };

  const openBooking = (serviceName?: string) => {
    setBookingServiceName(serviceName);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#F4F1EA]">
      <Navbar onBookClick={() => openBooking()} />

      <main>
        <HeroSection onBookClick={() => openBooking()} />

        <AboutSection />

        <ServicesSection
          prices={prices}
          onUpdatePrice={handleUpdatePrice}
          onResetPrices={handleResetPrices}
          onExploreService={(service) => setSelectedService(service)}
        />

        <TransformationSection />

        <GallerySection />

        <WhyChooseSection onBookClick={() => openBooking()} />

        <ReviewsSection
          reviews={reviews}
          onUpdateReview={handleUpdateReview}
          onResetReviews={handleResetReviews}
        />

        <ContactSection
          openingHours={openingHours}
          onUpdateHour={handleUpdateHour}
          onResetHours={handleResetHours}
        />

        <FinalCtaSection onBookClick={() => openBooking()} />
      </main>

      <Footer onSelectService={(service) => setSelectedService(service)} />

      <ServiceModal
        service={selectedService}
        price={
          selectedService
            ? prices[selectedService.id] ?? selectedService.defaultPrice
            : ''
        }
        onClose={() => setSelectedService(null)}
        onBookService={(service) => {
          setSelectedService(null);
          openBooking(service.name);
        }}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialServiceName={bookingServiceName}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
