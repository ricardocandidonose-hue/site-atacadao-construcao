import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, CreditCard, Truck, MessageSquare } from 'lucide-react';
import { HERO_SLIDES, WHATSAPP_PHONE } from '../data/products';
import gsap from 'gsap';

export const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  // GSAP Text & Slide Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: 'power3.out' }
      );
      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' }
      );
      gsap.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, [currentSlide]);

  // Auto slide loop
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const directWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(`Olá, vi o destaque "${slide.title}" no site e gostaria de um orçamento especial!`)}`;

  return (
    <section id="hero" className="relative pt-36 sm:pt-40 md:pt-48 lg:pt-52 pb-12 sm:pb-20 overflow-hidden bg-[#0a1138] text-white">
      {/* Background Image Slider with Dark Gradient Overlay */}
      {HERO_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-40 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{
            backgroundImage: `url('${item.image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'opacity 1s ease-in-out, transform 8s ease-out'
          }}
        />
      ))}

      {/* Industrial Grid Lines Overlay */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#3947df 1px, transparent 1px), linear-gradient(to right, #3947df 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1138] via-[#0a1138]/90 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1138] via-transparent to-transparent z-10" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[520px] sm:min-h-[580px] flex flex-col justify-center">
        <div className="max-w-3xl">
          
          {/* Badge */}
          <div ref={badgeRef} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3947df]/30 border border-[#3947df]/60 text-white text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
            {slide.badge}
          </div>

          {/* Main Title */}
          <h1 ref={titleRef} className="font-syne font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-4 drop-shadow-sm">
            {slide.title}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-[#60a5fa] font-extrabold mt-1">
              {slide.highlight}
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p ref={descRef} className="text-blue-100 text-base sm:text-lg lg:text-xl font-medium leading-relaxed mb-8 max-w-2xl drop-shadow-xs">
            {slide.description}
          </p>

          {/* CTA Action Buttons */}
          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#produtos"
              className="bg-[#3947df] hover:bg-[#2833a6] text-white font-bold py-3.5 px-7 rounded-xl shadow-xl flex items-center justify-center gap-3 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-base group h-[52px]"
            >
              <span>{slide.ctaText}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/15 hover:bg-white/25 text-white font-bold py-3.5 px-6 rounded-xl border border-white/30 backdrop-blur-md flex items-center justify-center gap-2.5 transition-all text-base h-[52px] shadow-lg"
            >
              <MessageSquare className="w-5 h-5 text-emerald-400 fill-current" />
              <span>Solicitar Cotação Direta</span>
            </a>
          </div>

          {/* Trust Highlights Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-12 pt-8 border-t border-white/20 max-w-2xl">
            <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-white">
              <ShieldCheck className="w-5 h-5 text-[#60a5fa] shrink-0" />
              <span>Garantia de Fábrica</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-white">
              <CreditCard className="w-5 h-5 text-[#60a5fa] shrink-0" />
              <span>Parcelamos em até 12x</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-white">
              <Truck className="w-5 h-5 text-[#60a5fa] shrink-0" />
              <span>Entrega Expressa</span>
            </div>
          </div>

        </div>
      </div>

      {/* Controls & Slide Indicators */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between mt-4">
        {/* Indicators */}
        <div className="flex items-center gap-3">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Ir para o slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-10 bg-[#3947df]' : 'w-2.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Prev / Next Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            aria-label="Slide anterior"
            className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-md border border-white/10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Próximo slide"
            className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-md border border-white/10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
