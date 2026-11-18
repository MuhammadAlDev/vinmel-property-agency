import Image from 'next/image';
import { FileCheck } from 'lucide-react';
import { pick, type Lang, type ProcessStep } from '@/config/process';

// Panggung gambar (>= 768 px): semua gambar ditumpuk, yang aktif tampil dengan reveal clip-path (CSS, bukan GSAP).
export default function StepImage({ steps, active, titles, lang }: { steps: readonly ProcessStep[]; active: number; titles: string[]; lang: Lang }) {
  const layer = (on: boolean) => [
    'absolute inset-0 size-full',
    '[transition:clip-path_.9s_var(--ease-soft),opacity_.6s_ease] motion-reduce:transition-none',
    on ? 'opacity-100 [clip-path:inset(0_0_0_0)]' : 'opacity-0 [clip-path:inset(0_0_0_100%)]',
  ].join(' ');
  return (
    <figure aria-live="polite" className="relative m-0 hidden aspect-video overflow-hidden rounded-card border border-solid border-white/[.14] bg-forest-700 md:block">
      {steps.map((s, i) =>
        s.image ? (
          <Image
            key={s.id}
            src={s.image.src}
            width={s.image.width}
            height={s.image.height}
            alt={pick(s.image.alt, lang)}
            sizes="(min-width: 1024px) 700px, 100vw"
            className={layer(i === active) + ' block object-cover'}
          />
        ) : (
          <div
            key={s.id}
            role="img"
            aria-label={s.placeholderLabel ? pick(s.placeholderLabel, lang) : ''}
            className={layer(i === active) + ' flex flex-col items-center justify-center gap-3 p-4 text-center text-[13px] font-bold text-mist-200 [background:repeating-linear-gradient(135deg,#1C4434_0_14px,#1F4A39_14px_28px)]'}
          >
            <FileCheck size={44} strokeWidth={1.6} aria-hidden="true" />
            <span>{s.placeholderLabel ? pick(s.placeholderLabel, lang) : ''}</span>
          </div>
        ),
      )}
      <figcaption className="absolute bottom-4 left-4 z-[2] flex items-center gap-2.5 rounded-full bg-[rgba(12,30,22,.72)] py-2 pr-3.5 pl-2 text-sm font-bold backdrop-blur-[6px]">
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-[#1B2420]">{steps[active].number}</span>
        <span>{titles[active]}</span>
      </figcaption>
    </figure>
  );
}
