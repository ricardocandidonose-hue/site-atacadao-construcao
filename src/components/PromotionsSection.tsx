import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn, X, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/products';

export interface PromoBanner {
  id: number;
  title: string;
  image: string;
  alt: string;
}

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: 1,
    title: 'Super Ofertas da Semana',
    image: 'https://lh3.googleusercontent.com/d/1GDnsaok0gBcKEirGuI8K8foMrGq4o2_J',
    alt: 'semana da oferta 01'
  },
  {
    id: 2,
    title: 'Super Ofertas da Semana',
    image: 'https://lh3.googleusercontent.com/d/1LsWkD20XIpnZRXWeOKMqQ3h7Gd-F2b8m',
    alt: 'semana da oferta 02'
  },
  {
    id: 3,
    title: 'Super Ofertas da Semana',
    image: 'https://lh3.googleusercontent.com/d/1sS0GWQnKBMxq_I2z-lXq9g5ueKIklbi8',
    alt: 'semana da oferta 03'
  },
  {
    id: 4,
    title: 'Super Ofertas da Semana',
    image: 'https://lh3.googleusercontent.com/d/1MxsIRdrrLGupWRCv8JHTHx7VwLtV1ZWH',
    alt: 'semana da oferta 04'
  },
  {
    id: 5,
    title: 'Super Ofertas da Semana',
    image: 'https://lh3.googleusercontent.com/d/1kquHsLP2e_kSEAqM9_AFGl9_GDWFslTl',
    alt: 'semana da oferta 05'
  },
  {
    id: 6,
    title: 'Super Ofertas da Semana',
    image: 'https://lh3.googleusercontent.com/d/1SkrNp2toZ-ADj6fuDF2HaGe0Dsbwl-h5',
    alt: 'semana da oferta 06'
  }
 ];

export const PromotionsSection: React.FC = () => {
  const [selectedBanner, setSelectedBanner] = useState<PromoBanner | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Touch swipe support for mobile
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const sliderRef = useRef<HTMLDivElement>(null);

  // Auto slide on mobile
  useEffect(() => {
    if (isPaused || selectedBanner) return;
    const interval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, selectedBanner]);

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + PROMO_BANNERS.length) % PROMO_BANNERS.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (Math.abs(distance) > 40) {
      if (distance > 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  const getWhatsAppPromoUrl = (bannerTitle: string) => {
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
      `Olá! Vi o banner promocional "${bannerTitle}" no site do Atacadão da Construção e gostaria de solicitar um orçamento especial dessa oferta!`
    )}`;
  };

  return (
    <div className="mb-14 sm:mb-16">
      {/* Title & Headline - Clean and simple */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="font-syne font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0a1138] tracking-tight">
          Promoções Imperdíveis
        </h2>
        <div className="w-16 h-1 bg-[#3947df] rounded-full mx-auto mt-2.5" />
      </div>

      {/* 1. MOBILE ONLY: Interactive Slide (Only the banner) */}
      <div 
        className="block md:hidden max-w-sm mx-auto px-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div 
          ref={sliderRef}
          className="relative w-full rounded-2xl overflow-hidden bg-slate-100 shadow-md border border-slate-200"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Main Slide Image with 4:5 Instagram Aspect Ratio */}
          <div 
            className="relative aspect-[4/5] w-full overflow-hidden cursor-pointer"
            onClick={() => setSelectedBanner(PROMO_BANNERS[activeSlideIndex])}
          >
            {PROMO_BANNERS.map((banner, index) => (
              <img
                key={banner.id}
                src={banner.image}
                alt={banner.alt}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-in-out ${
                  index === activeSlideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            ))}

            {/* Subtle Navigation Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevSlide();
              }}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-xs shadow-md transition-transform active:scale-95 z-10"
              aria-label="Banner anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNextSlide();
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-xs shadow-md transition-transform active:scale-95 z-10"
              aria-label="Próximo banner"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Slide Dots Indicator */}
        <div className="flex items-center justify-center gap-2 mt-3.5">
          {PROMO_BANNERS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveSlideIndex(idx)}
              aria-label={`Ir para banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlideIndex ? 'w-6 bg-[#3947df]' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. TABLET & DESKTOP: Clean 5-Column Grid (Only the banners) */}
      <div className="hidden md:grid grid-cols-3 gap-4 lg:gap-5 max-w-5xl mx-auto px-4 sm:px-6">
        {PROMO_BANNERS.map((banner) => (
          <div
            key={banner.id}
            onClick={() => setSelectedBanner(banner)}
            className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-slate-100"
          >
            {/* Image with 4:5 aspect ratio */}
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={banner.image}
                alt={banner.alt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="px-3 py-1.5 rounded-lg bg-[#0a1138]/90 text-white text-xs font-bold flex items-center gap-1.5 shadow-md">
                  <ZoomIn className="w-4 h-4" />
                  Ampliar
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Lightbox / Zoom Modal when clicking a banner */}
      {selectedBanner && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedBanner(null)}
        >
          <div
            className="relative max-w-lg w-full max-h-[95vh] flex flex-col items-center bg-[#0a1138] rounded-2xl border border-white/20 p-4 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="w-full flex items-center justify-between pb-3 border-b border-white/10 text-white mb-3">
              <div>
                <h4 className="text-base font-bold font-syne">{selectedBanner.title}</h4>
                <p className="text-xs text-blue-200">Atacadão da Construção</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBanner(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* High-res Image preview */}
            <div className="relative w-full max-h-[70vh] flex items-center justify-center overflow-hidden rounded-xl bg-slate-950">
              <img
                src={selectedBanner.image}
                alt={selectedBanner.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>

            {/* Modal Bottom CTA */}
            <div className="w-full pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-blue-200 text-center sm:text-left">
                Fale com nossos vendedores sobre essa oferta!
              </span>
              <a
                href={getWhatsAppPromoUrl(selectedBanner.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-xs shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Pedir no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
