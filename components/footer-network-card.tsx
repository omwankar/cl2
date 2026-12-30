'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Moon, Sun } from 'lucide-react';

const HUBS = [
  { label: 'UK', zone: 'Europe/London' },
  { label: 'Riyadh', zone: 'Asia/Riyadh' },
  { label: 'Dubai', zone: 'Asia/Dubai' },
  { label: 'Kochi', zone: 'Asia/Kolkata' },
].map((hub) => ({
  ...hub,
  format: new Intl.DateTimeFormat('en-GB', {
    timeZone: hub.zone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }),
}));

function subscribeToClock(onChange: () => void) {
  const id = window.setInterval(onChange, 10_000);
  return () => window.clearInterval(id);
}

const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => null;

export function FooterNetworkCard() {
  const router = useRouter();
  const [number, setNumber] = useState('');
  const minute = useSyncExternalStore<number | null>(
    subscribeToClock,
    getMinute,
    getServerMinute
  );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = number.trim().toUpperCase();
    const href = value ? `/track?number=${encodeURIComponent(value)}` : '/track';
    setNumber('');

    // The tracking page only reads ?number= on first load.
    if (window.location.pathname === '/track') {
      window.location.assign(href);
      return;
    }
    router.push(href);
  };

  return (
    <div className="mt-4 max-w-sm rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-3.5">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2" aria-hidden>
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-400">
          24/7 Global Support
        </p>
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-2">
        {HUBS.map((hub) => {
          const time = minute === null ? null : hub.format.format(minute * 60_000);
          const hour = time ? Number(time.slice(0, 2)) : 12;
          const Icon = hour >= 6 && hour < 18 ? Sun : Moon;
          return (
            <div key={hub.label} className="rounded-lg bg-black/20 px-2.5 py-1.5">
              <dt className="text-[11px] text-white/60">{hub.label}</dt>
              <dd className="flex items-center justify-between font-mono text-sm font-semibold tabular-nums">
                {time ?? '--:--'}
                <Icon
                  className={`h-3.5 w-3.5 text-amber-400 ${time ? '' : 'invisible'}`}
                  aria-hidden
                />
              </dd>
            </div>
          );
        })}
      </dl>

      <form action="/track" method="get" onSubmit={onSubmit} className="mt-3">
        <label htmlFor="footer-track-number" className="text-xs text-white/70">
          Where&apos;s my cargo?
        </label>
        <div className="mt-1.5 flex items-center rounded-full border border-white/15 bg-black/25 p-1 focus-within:border-amber-400">
          <input
            id="footer-track-number"
            name="number"
            value={number}
            onChange={(event) => setNumber(event.target.value.toUpperCase())}
            placeholder="Tracking no."
            maxLength={30}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent px-3 text-base text-white outline-none placeholder:text-white/45 sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Track shipment"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-amber-400 text-[#0F1923] transition-colors hover:bg-amber-300"
          >
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </form>
    </div>
  );
}
