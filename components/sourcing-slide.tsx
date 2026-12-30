'use client';

import { Bricolage_Grotesque } from 'next/font/google';
import { useRouter } from 'next/navigation';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { MetaContactLink } from '@/components/meta-contact-link';
import { WHATSAPP_HREF, WHATSAPP_NUMBER } from '@/lib/constants';
import styles from './sourcing-slide.module.css';

// Variable font so the optical-size axis gives the display cut; weight is set to 700 in CSS.
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
  display: 'swap',
});

const EXAMPLES = [
  { product: '500 ceramic mugs', city: 'Manchester' },
  { product: 'a CNC machine', city: 'Birmingham' },
  { product: '2,000 cotton tote bags', city: 'Leeds' },
];

const STOPS = [
  'Find manufacturer',
  'Negotiate price',
  'Procurement',
  'International shipping',
  'Customs clearance',
  'Final-mile delivery',
];

const TYPE_MS = 32;
const ERASE_MS = 10;
const HOLD_MS = 1300;
const TRAVEL_DELAY_MS = 400;
const TRAVEL_MS = 4000;
const MAX_LENGTH = 60;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

function useTypedExample(active: boolean, stopped: boolean) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState<number | null>(null);
  const visits = useRef(0);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!active || stopped) {
      setCount(null);
      return;
    }

    // Each visit starts on the next example, since a slide is only shown briefly.
    let current = visits.current % EXAMPLES.length;
    visits.current += 1;
    indexRef.current = current;
    setIndex(current);

    let typed = 0;
    let erasing = false;
    let timer: ReturnType<typeof setTimeout>;
    setCount(0);

    const tick = () => {
      const { product, city } = EXAMPLES[current];
      const total = product.length + city.length;
      typed += erasing ? -1 : 1;
      setCount(typed);

      if (!erasing && typed >= total) {
        erasing = true;
        timer = setTimeout(tick, HOLD_MS);
      } else if (erasing && typed <= 0) {
        erasing = false;
        current = (current + 1) % EXAMPLES.length;
        visits.current = current + 1;
        indexRef.current = current;
        setIndex(current);
        timer = setTimeout(tick, 250);
      } else {
        timer = setTimeout(tick, erasing ? ERASE_MS : TYPE_MS);
      }
    };

    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, [active, stopped]);

  const example = EXAMPLES[index];
  if (count === null || stopped) return { example, typed: example };
  return {
    example,
    typed: {
      product: example.product.slice(0, count),
      city: example.city.slice(0, Math.max(0, count - example.product.length)),
    },
  };
}

type BlankProps = {
  label: string;
  value: string;
  placeholder: string;
  sizing: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
};

function Blank({ label, value, placeholder, sizing, onChange, onFocus, onBlur }: BlankProps) {
  // Enter submits through the form; a blank never holds a line break.
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <span className={styles.blank}>
      <span className={styles.mirror} aria-hidden>
        {value || sizing}
        {'\u200b'}
      </span>
      <textarea
        rows={1}
        cols={1}
        className={styles.input}
        aria-label={label}
        value={value}
        placeholder={placeholder}
        maxLength={MAX_LENGTH}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        enterKeyHint="go"
        onChange={(event) => onChange(event.target.value.replace(/[\r\n]+/g, ' '))}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </span>
  );
}

function Container() {
  return (
    <svg className={styles.container} viewBox="0 0 28 16" width="28" height="16" aria-hidden>
      <rect width="28" height="16" rx="1" fill="#FFB800" />
      <path d="M5 3v10M9.5 3v10M14 3v10M18.5 3v10M23 3v10" stroke="#080e14" strokeOpacity="0.55" strokeWidth="1.5" />
    </svg>
  );
}

function Route({ active, reduced, city }: { active: boolean; reduced: boolean; city: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (reduced) {
      setLit(STOPS.length);
      return;
    }
    if (!active) return;

    let frame = 0;
    const start = performance.now() + TRAVEL_DELAY_MS;
    track.style.setProperty('--progress', '0');
    setLit(0);

    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / TRAVEL_MS, 0), 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      track.style.setProperty('--progress', eased.toFixed(4));
      if (now >= start) setLit(Math.min(STOPS.length, Math.floor(eased * (STOPS.length - 1) + 0.001) + 1));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduced]);

  return (
    <div className={styles.route} ref={trackRef}>
      <div className={styles.track} aria-hidden>
        <svg className={styles.lineX} width="100%" height="2" preserveAspectRatio="none">
          <line x1="0" y1="1" x2="100%" y2="1" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        </svg>
        <svg className={`${styles.lineX} ${styles.lineDone}`} width="100%" height="2" preserveAspectRatio="none">
          <line x1="0" y1="1" x2="100%" y2="1" stroke="#FFB800" strokeWidth="1.5" />
        </svg>
        <svg className={styles.lineY} width="2" height="100%" preserveAspectRatio="none">
          <line x1="1" y1="0" x2="1" y2="100%" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        </svg>
        <svg className={`${styles.lineY} ${styles.lineDone}`} width="2" height="100%" preserveAspectRatio="none">
          <line x1="1" y1="0" x2="1" y2="100%" stroke="#FFB800" strokeWidth="1.5" />
        </svg>
        {!reduced && (
          <div className={styles.carrier}>
            <Container />
          </div>
        )}
      </div>
      <ol className={styles.stops} aria-label="How we source for you">
        {STOPS.map((stop, i) => {
          const isLast = i === STOPS.length - 1;
          return (
            <li key={stop} className={styles.stop} data-lit={i < lit}>
              <span className={styles.dot} aria-hidden />
              <span className={styles.stopLabel}>
                {stop}
                {isLast && city && <span className={styles.stopCity}>{city}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type SourcingSlideProps = {
  active: boolean;
  onHoldChange: (hold: boolean) => void;
};

export const sourcingSlideWrapperClass = styles.wrapper;

export function SourcingSlide({ active, onHoldChange }: SourcingSlideProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [product, setProduct] = useState('');
  const [city, setCity] = useState('');
  const [focused, setFocused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const reduced = useReducedMotion();
  const { example, typed } = useTypedExample(active, hasInteracted || reduced);

  const cleanProduct = product.trim();
  const cleanCity = city.trim();
  const hold = focused || product.length > 0 || city.length > 0;

  useEffect(() => {
    onHoldChange(hold);
  }, [hold, onHoldChange]);

  // Break out of the narrower hero container so the content lines up with the navbar logo.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const wrapper = root?.parentElement;
    const grid = wrapper?.parentElement;
    const section = root?.closest('section');
    if (!root || !grid || !section) return;
    setHost(section);

    const measure = () => {
      const sectionBox = section.getBoundingClientRect();
      const gridBox = grid.getBoundingClientRect();
      root.style.setProperty('--bleed-left', `${gridBox.left - sectionBox.left}px`);
      root.style.setProperty('--bleed-width', `${sectionBox.width}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const onFocus = () => {
    setFocused(true);
    setHasInteracted(true);
  };
  const onBlur = () => setFocused(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams({ sourcing: '1' });
    if (cleanProduct) params.set('product', cleanProduct);
    if (cleanCity) params.set('city', cleanCity);
    router.push(`/contact?${params.toString()}`);
  };

  let whatsappHref = WHATSAPP_HREF;
  if (cleanProduct || cleanCity) {
    const request = cleanProduct
      ? `I want ${cleanProduct}${cleanCity ? ` delivered to ${cleanCity}` : ''}.`
      : `I need help sourcing goods delivered to ${cleanCity}.`;
    whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hello Clarusto Logistics, ${request} Can you source this for me?`
    )}`;
  }

  return (
    <div ref={rootRef} className={styles.root}>
      {host && createPortal(<div className={styles.shade} data-active={active} aria-hidden />, host)}
      <form className={styles.inner} onSubmit={onSubmit} noValidate aria-label="Sourcing request">
        <div className={styles.main}>
          <h2 className="sr-only">Global sourcing: tell us what you need and where to deliver it</h2>
          <div className={styles.headline}
            // globals.css forces var(--font-sans) on every element.
            style={{ '--font-sans': bricolage.style.fontFamily } as CSSProperties}>
            {EXAMPLES.map((item) => (
              <div key={item.product} className={`${styles.sentence} ${styles.ghost}`} aria-hidden>
                I want <span className={styles.blank}>{item.product}</span> delivered&nbsp;to{' '}
                <span className={styles.nowrap}>
                  <span className={styles.blank}>{item.city}</span>.
                </span>
              </div>
            ))}
            <div className={styles.sentence}>
              I want{' '}
              <Blank
                label="Product you want sourced"
                value={product}
                placeholder={typed.product}
                sizing={example.product}
                onChange={setProduct}
                onFocus={onFocus}
                onBlur={onBlur}
              />{' '}
              delivered&nbsp;to{' '}
              <span className={styles.nowrap}>
                <Blank
                  label="Delivery city"
                  value={city}
                  placeholder={typed.city}
                  sizing={example.city}
                  onChange={setCity}
                  onFocus={onFocus}
                  onBlur={onBlur}
                />
                .
              </span>
            </div>
          </div>

          <p className={styles.lede}>We find the maker, agree the price and bring it to your door.</p>

          <div className={styles.actions}>
            <button type="submit" className={styles.primary}>
              Source this for me
            </button>
            <MetaContactLink
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              contactMethod="whatsapp"
              className={styles.secondary}
            >
              Talk to us on WhatsApp
            </MetaContactLink>
          </div>
        </div>

        <Route active={active} reduced={reduced} city={cleanCity} />
      </form>
    </div>
  );
}
