import type { Ref } from 'react';

// Garis progres horizontal (>= 768 px) dengan 4 node. Fill digerakkan GSAP lewat ref (scaleX), tanpa state.
// Tanpa ScrollTrigger (reduced motion / sebelum hidrasi) fill mengikuti langkah aktif lewat transform CSS.
// Kelas (bukan inline style) supaya render React tidak menimpa transform inline dari GSAP.
const FILL = ['[transform:scaleX(0)]', '[transform:scaleX(.3334)]', '[transform:scaleX(.6667)]', '[transform:scaleX(1)]'];
const LEFT = ['0%', '33.333%', '66.667%', '100%'];

export default function ProgressLine({ active, fillRef }: { active: number; fillRef: Ref<HTMLSpanElement> }) {
  return (
    <div aria-hidden="true" className="relative hidden h-3.5 md:block md:mx-[7px] lg:mx-[calc(12.5%-7px)]">
      <span className="absolute inset-x-0 top-1.5 h-0.5 overflow-hidden rounded-sm bg-white/20">
        <span ref={fillRef} className={'absolute inset-0 origin-left bg-accent ' + FILL[active]} />
      </span>
      {LEFT.map((left, i) => {
        const isActive = i === active;
        const isDone = i < active;
        return (
          <span
            key={left}
            style={{ left }}
            className={[
              'absolute top-0 -ml-[7px] size-3.5 rounded-full border-2 border-solid',
              'transition-[background-color,border-color,transform] duration-400 ease-soft motion-reduce:transition-none',
              isActive ? 'scale-[1.35] border-accent bg-forest shadow-[0_0_0_6px_rgba(244,173,114,.18)]'
                : isDone ? 'border-accent bg-accent' : 'border-white/20 bg-forest',
            ].join(' ')}
          />
        );
      })}
    </div>
  );
}
