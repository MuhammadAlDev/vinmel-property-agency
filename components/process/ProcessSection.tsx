'use client';
// Section "Cara Kerja" interaktif (handoff Amel Revisi 12): 4 langkah, hover, kartu expandable (satu terbuka),
// garis progres GSAP ScrollTrigger, image reveal, sinkron scroll <-> klik, responsif + reduced motion.
//
// State hanya dua: active (0-3) dan open (-1 = semua tertutup); done = i < active.
// Render awal server = klien (active 0, open -1, tanpa window/matchMedia), jadi aman dari hydration error.
// Semua yang bergantung pada viewport ada di useGSAP (klien saja) via gsap.matchMedia.
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { pick, processSteps, processText, type Lang } from '@/config/process';
import StepCard from './StepCard';
import StepImage from './StepImage';
import ProgressLine from './ProgressLine';

type Tx = Partial<Record<string, string>>;
// isRefreshing ada di runtime GSAP 3.12.5 tetapi belum ada di typings-nya.
const isRefreshing = () => (ScrollTrigger as unknown as { isRefreshing?: boolean }).isRefreshing === true;
const clampStep = (n: number) => Math.max(0, Math.min(3, n));
// Kelas (bukan inline style) supaya render React tidak menimpa transform inline dari GSAP.
const VFILL = ['[transform:scaleY(0)]', '[transform:scaleY(.3334)]', '[transform:scaleY(.6667)]', '[transform:scaleY(1)]'];

export default function ProcessSection({ en = false, tx = {} }: { en?: boolean; tx?: Tx }) {
  const lang: Lang = en ? 'en' : 'id';
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(-1);

  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const hFillRef = useRef<HTMLSpanElement>(null);
  const vFillRef = useRef<HTMLSpanElement>(null);
  const activeRef = useRef(0);
  const lockRef = useRef<number | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const fillToRef = useRef<((v: number) => unknown) | null>(null);
  const refreshTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => { activeRef.current = active; }, [active]);
  useEffect(() => () => clearTimeout(refreshTimer.current), []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        wide: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        const { wide, narrow } = ctx.conditions as { wide: boolean; narrow: boolean };
        if (!wide && !narrow) return; // reduced motion: tanpa ScrollTrigger, langkah aktif hanya lewat klik
        const fill = wide ? hFillRef.current : vFillRef.current;
        const trigger = wide ? stepsRef.current : wrapRef.current;
        if (!fill || !trigger) return;
        // Fill digerakkan quickTo dari onUpdate (bukan `animation` ScrollTrigger), supaya posisi fill hasil klik
        // tidak ditimpa scrub/refresh selama kunci klik masih berlaku.
        const prop = wide ? 'scaleX' : 'scaleY';
        gsap.set(fill, { [prop]: activeRef.current / 3 });
        const toFill = gsap.quickTo(fill, prop, { duration: 0.5, ease: 'power2.out' });
        fillToRef.current = toFill;
        stRef.current = ScrollTrigger.create({
          trigger,
          start: wide ? 'top 88%' : 'top 70%',
          end: wide ? 'bottom 40%' : 'bottom 55%',
          invalidateOnRefresh: true,
          onRefresh: (self) => { if (lockRef.current == null) toFill(self.progress); },
          onUpdate: (self) => {
            // Refresh mengukur ulang posisi; jangan ubah langkah aktif karenanya.
            if (isRefreshing()) return;
            // Setelah klik, scroll baru mengambil alih lagi bila sudah bergeser > 160 px.
            if (lockRef.current != null) {
              if (Math.abs(self.scroll() - lockRef.current) < 160) return;
              lockRef.current = null;
            }
            toFill(self.progress);
            const idx = clampStep(Math.floor(self.progress * 3 + 0.2));
            if (idx !== activeRef.current) {
              activeRef.current = idx;
              setActive(idx); // paling banyak 3 kali sepanjang section, bukan per frame
            }
          },
        });
        return () => {
          stRef.current = null;
          fillToRef.current = null;
          lockRef.current = null;
        };
      },
    );
    return () => mm.revert();
  }, { scope: sectionRef });

  const pickStep = useCallback((i: number) => {
    activeRef.current = i;
    setActive(i);
    setOpen((o) => (o === i ? -1 : i)); // hanya satu terbuka; klik kartu yang terbuka = tutup
    const st = stRef.current;
    lockRef.current = st ? st.scroll() : null; // kunci berbasis posisi scroll, bukan progres
    fillToRef.current?.(i / 3);
    clearTimeout(refreshTimer.current);
    if (st) refreshTimer.current = setTimeout(() => ScrollTrigger.refresh(), 560); // tinggi kartu berubah
  }, []);

  const titles = processSteps.map((s) => tx[s.titleKey] || pick(s.title, lang));

  return (
    <section
      ref={sectionRef}
      id="cara-kerja"
      className="sec sec-round"
      style={{ background: '#1F4D3A', color: '#FFFFFF', borderRadius: '48px 48px 0 0', marginTop: '-48px', padding: '96px 24px 112px', position: 'relative' }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
        <div className="grid grid-cols-1 items-end gap-5 md:gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div className="flex flex-col gap-3">
            <span style={{ fontSize: '14px', fontWeight: 700, color: '#F4AD72', textTransform: 'uppercase', letterSpacing: '.08em' }}>{tx.howEyebrow}</span>
            <h2 className="sec-title" style={{ margin: 0, fontSize: '40px', letterSpacing: '-0.03em', fontWeight: 800 }}>{tx.howTitle}</h2>
            <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#CFE0D5' }}>{tx.howSub}</p>
            <p style={{ margin: 0, fontSize: '13px', color: '#A9C3B4' }}>{pick(processText.hint, lang)}</p>
          </div>
          <StepImage steps={processSteps} active={active} titles={titles} lang={lang} />
        </div>

        <ProgressLine active={active} fillRef={hFillRef} />

        <div ref={wrapRef} className="relative pl-[30px] md:pl-0">
          {/* timeline vertikal (mobile): garis dasar + fill scaleY */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-2 w-0.5 rounded-sm bg-white/20 md:hidden" />
          <span
            ref={vFillRef}
            aria-hidden="true"
            className={'absolute top-2 left-2 z-[1] h-[calc(100%-16px)] w-0.5 origin-top rounded-sm bg-accent md:hidden ' + VFILL[active]}
          />
          <ol ref={stepsRef} className="m-0 grid list-none grid-cols-1 items-start gap-3.5 p-0 md:-mt-3 md:grid-cols-2 md:gap-5 lg:-mt-6 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <StepCard
                key={s.id}
                step={s}
                index={i}
                title={titles[i]}
                lang={lang}
                isActive={i === active}
                isDone={i < active}
                isOpen={i === open}
                onPick={pickStep}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
