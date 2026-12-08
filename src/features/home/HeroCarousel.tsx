import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface SlideData {
  id: string;
  tag: string;
  title: string;
  highlight: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  image: string;
  bgGradient: string;
}

const slides: SlideData[] = [
  {
    id: 'slide_1',
    tag: 'Cauvery Delta & Kongu Harvest 2026',
    title: '100% Direct From South Indian Farmers.',
    highlight: 'Zero Middlemen Commission.',
    description: 'Procure GI-tagged Thanjavur Ponni Paddy, Erode Turmeric, Pollachi Coconuts, and Guntur Teja Chilli directly from certified growers at transparent farm gate rates.',
    ctaText: 'Explore Direct Farm Produce',
    ctaLink: '/category/crops-produce',
    secondaryCtaText: 'Why No Middlemen?',
    secondaryCtaLink: '/about',
    image: '/images/products/ponni_paddy.jpg',
    bgGradient: 'from-forest-950 via-forest-900 to-forest-800',
  },
  {
    id: 'slide_2',
    tag: 'TNAU & ICAR Certified Foundation Seeds',
    title: 'Certified High-Yield Seeds & Inputs',
    highlight: '98%+ Germination Guarantee.',
    description: 'Procure certified BPT-5204 Samba Masuri seeds, traditional heirloom grains, hybrid coconut saplings, and organic bio-inputs directly from state research stations and registered growers.',
    ctaText: 'Explore Seeds & Saplings',
    ctaLink: '/category/seeds-saplings',
    secondaryCtaText: 'View Organic Bio-Inputs',
    secondaryCtaLink: '/category/organic-bio-inputs',
    image: '/images/products/advanta_maize.jpg',
    bgGradient: 'from-amber-950 via-amber-900 to-amber-800',
  },
  {
    id: 'slide_3',
    tag: 'Organic & Bio-Input Nutrients',
    title: '100% Vedic Bio-Tonics & Soil Nutrition',
    highlight: 'Enrich Soil Organic Carbon.',
    description: 'Procure pure Kangeyam Cow Panchagavya, decomposed coir pith compost, cold-pressed neem cake, and African vermicompost directly from verified bio-farms.',
    ctaText: 'Explore Organic Inputs',
    ctaLink: '/category/organic-bio-inputs',
    secondaryCtaText: 'Crop Calculator',
    secondaryCtaLink: '/calculator',
    image: '/images/products/panchagavya.jpg',
    bgGradient: 'from-emerald-950 via-forest-900 to-emerald-800',
  },
];

export const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-soft-xl border border-forest-800/40 min-h-[380px] sm:min-h-[460px] flex items-center bg-forest-950">
      {/* Background Image with Dynamic Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 ease-out"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-90 mix-blend-multiply`} />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/30" />
      </div>

      {/* Slide Content */}
      <div className="relative z-10 max-w-3xl px-6 sm:px-12 py-10 text-white space-y-4 sm:space-y-5 animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-harvest/20 backdrop-blur-md border border-harvest/40 text-harvest font-semibold text-xs px-3 py-1 rounded-pill">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{slide.tag}</span>
        </div>

        <h1 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl leading-tight sm:leading-tight">
          {slide.title} <br />
          <span className="text-leaf-light">{slide.highlight}</span>
        </h1>

        <p className="text-xs sm:text-sm sm:text-base text-forest-100 max-w-xl leading-relaxed">
          {slide.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link to={slide.ctaLink}>
            <Button
              variant="harvest"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {slide.ctaText}
            </Button>
          </Link>

          {slide.secondaryCtaText && slide.secondaryCtaLink && (
            <Link to={slide.secondaryCtaLink}>
              <Button
                variant="outline"
                size="lg"
                className="text-white border-white/40 hover:bg-white/10 hover:text-white"
              >
                {slide.secondaryCtaText}
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Carousel Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white/80 hover:text-white hover:bg-black/60 backdrop-blur-md transition-all focus:outline-none"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white/80 hover:text-white hover:bg-black/60 backdrop-blur-md transition-all focus:outline-none"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Carousel Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2 rounded-full transition-all ${
              i === currentSlide ? 'w-8 bg-harvest' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
