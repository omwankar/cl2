'use client';

import { Button } from '@/components/ui/button';
import { SourcingSlide, sourcingSlideWrapperClass } from '@/components/sourcing-slide';
import { MapPin, ArrowDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { UK_OFFICE_ADDRESS_SHORT } from '@/lib/constants';
import { useEffect, useRef, useState, type TouchEvent } from 'react';

const SLIDE_DURATIONS_MS = [5000, 12000];
const SLIDES = ['Logistics', 'Sourcing'];

export function EnhancedHero() {
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [active, setActive] = useState(0);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const [isSourcingHeld, setIsSourcingHeld] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const isRunning = !hasKeyboardFocus && !(active === 1 && isSourcingHeld);

  const goTo = (index: number) => {
    elapsedRef.current = 0;
    if (progressRef.current) progressRef.current.style.transform = 'scaleX(0)';
    setActive((index + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    if (!isRunning) return;
    const duration = SLIDE_DURATIONS_MS[active];
    let frame = 0;
    let last = performance.now();

    // Don't count time spent in a background tab.
    const onVisibilityChange = () => {
      last = performance.now();
    };

    const tick = (now: number) => {
      elapsedRef.current += Math.max(now - last, 0);
      last = now;
      if (elapsedRef.current >= duration) {
        elapsedRef.current = 0;
        setActive((current) => (current + 1) % SLIDES.length);
        return;
      }
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${elapsedRef.current / duration})`;
      }
      frame = requestAnimationFrame(tick);
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    frame = requestAnimationFrame(tick);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelAnimationFrame(frame);
    };
  }, [isRunning, active]);

  const onTouchStart = (event: TouchEvent) => {
    // Let people select text inside the sourcing inputs without swiping away.
    if ((event.target as HTMLElement).closest('input, textarea')) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      goTo(active + (dx < 0 ? 1 : -1));
    }
  };

  const slideProps = (index: number) => ({
    role: 'group',
    'aria-roledescription': 'slide',
    'aria-label': `${index + 1} of ${SLIDES.length}: Global ${SLIDES[index]}`,
    'aria-hidden': active !== index,
    inert: active !== index,
    'data-active': active === index,
    className: 'hero-slide',
  });

  return (
    <section
      className="relative min-h-[calc(100svh-4.5rem)] flex items-center overflow-hidden touch-pan-y touch-pinch-zoom"
      aria-roledescription="carousel"
      aria-label="Clarusto highlights"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <Image
        src="/hero-logistics.jpg"
        alt="Global logistics port"
        fill
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          isVideoReady ? 'opacity-0' : 'opacity-100'
        }`}
        priority
      />
      <video
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          isVideoReady ? 'opacity-100' : 'opacity-0'
        }`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero-logistics.jpg"
        onCanPlay={() => setIsVideoReady(true)}
      >
        <source src="/hero-logistics.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 hero-overlay" />

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className="absolute rounded-full bg-amber-400/20 animate-float" 
            style={{
              width: `${20 + i * 15}px`, 
              height: `${20 + i * 15}px`,
              left: `${10 + i * 20}%`, 
              top: `${20 + i * 12}%`,
              animationDelay: `${i * 0.8}s`
            }} 
          />
        ))}
      </div>

      <div className="app-container relative z-10 max-w-[1200px] py-8">
        <div
          className="grid"
          onFocus={(event) => {
            if (event.target.matches(':focus-visible')) setHasKeyboardFocus(true);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHasKeyboardFocus(false);
          }}
        >
          <div {...slideProps(0)}>
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-500 text-sm font-medium mb-6 animate-slide-up backdrop-blur-sm border border-amber-400/30">
                Global Logistics, Freight Forwarding & Supply Chain
              </span>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-slide-up delay-100 text-white">
                Global Freight Logistics{' '}
                <span className="text-gradient">Around the World</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 animate-slide-up delay-200 max-w-xl text-white/80">
                Seamless Global Deliveries, Trusted Every Mile. Connecting Continents, Delivering Excellence.
              </p>
              <div className="flex flex-wrap gap-4 animate-slide-up delay-300">
                <Button asChild size="lg" className="bg-amber-400 hover:bg-amber-500 text-[#0F1923] text-base px-8 shadow-lg">
                  <Link href="/contact">Talk to Our Team</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/70 bg-[#0F1923]/55 text-white hover:text-white hover:border-amber-400 hover:bg-[#0F1923]/75 active:text-white active:bg-[#0F1923]/85 text-base px-8 shadow-md backdrop-blur-sm"
                >
                  <Link href="/services">Our Services</Link>
                </Button>
              </div>

              <div className="flex items-center gap-2 mt-8 animate-slide-up delay-400 text-white/70">
                <MapPin className="w-4 h-4 shrink-0 text-amber-500" />
                <span className="text-sm">{UK_OFFICE_ADDRESS_SHORT}</span>
              </div>
            </div>
          </div>

          <div {...slideProps(1)} className={`hero-slide ${sourcingSlideWrapperClass}`}>
            <SourcingSlide active={active === 1} onHoldChange={setIsSourcingHeld} />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 pr-16 sm:gap-5 md:mt-8">
          {SLIDES.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show slide ${index + 1}: Global ${label}`}
              aria-current={active === index}
              className={`group min-w-0 max-w-40 flex-1 cursor-pointer py-2 text-left text-xs font-medium transition-colors sm:text-sm ${
                active === index ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              <span className="mb-2 flex items-center gap-2 whitespace-nowrap">
                <span className={active === index ? 'text-amber-400' : undefined}>0{index + 1}</span>
                <span className="truncate">
                  <span className="hidden sm:inline">Global </span>
                  {label}
                </span>
              </span>
              <span className="block h-1 overflow-hidden rounded-full bg-white/25">
                {active === index && (
                  <span
                    ref={progressRef}
                    className="block h-full w-full origin-left rounded-full bg-amber-400"
                    style={{ transform: 'scaleX(0)' }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      <a href="#services" aria-label="Scroll to services" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float hidden lg:block">
        <ArrowDown className="w-6 h-6 text-white/60" />
      </a>
    </section>
  );
}
