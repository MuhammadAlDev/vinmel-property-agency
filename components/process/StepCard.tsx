import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { pick, processText, type Lang, type ProcessStep } from '@/config/process';

type Props = {
  step: ProcessStep;
  index: number;
  title: string;
  lang: Lang;
  isActive: boolean;
  isDone: boolean;
  isOpen: boolean;
  onPick: (i: number) => void;
};

const cx = (...c: (string | false)[]) => c.filter(Boolean).join(' ');

// Kartu langkah: tombol (aria-expanded/aria-controls) + panel detail yang membuka dengan grid-rows 0fr -> 1fr.
// Di < 768 px kartu menjadi accordion di timeline vertikal dan gambar langkah tampil di dalam panel detail.
export default function StepCard({ step, index, title, lang, isActive, isDone, isOpen, onPick }: Props) {
  const Icon = step.icon;
  const panelId = `hw-d${index}`;
  const showDone = isDone && !isOpen;
  return (
    <li className="relative">
      {/* titik timeline vertikal (mobile) */}
      <span
        aria-hidden="true"
        className={cx(
          'absolute top-[30px] -left-[28px] z-[2] block size-3.5 rounded-full border-2 border-solid md:hidden',
          'transition-[background-color,border-color] duration-400 motion-reduce:transition-none',
          isDone ? 'border-accent bg-accent' : 'bg-forest',
          isActive ? 'border-accent shadow-[0_0_0_5px_rgba(244,173,114,.18)]' : !isDone && 'border-white/20',
        )}
      />
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => onPick(index)}
        className={cx(
          'group flex min-h-11 w-full cursor-pointer appearance-none flex-col gap-3 rounded-card border border-solid p-[18px] pb-4 text-left font-[inherit] text-white md:p-6',
          'transition-[translate,background-color,border-color] duration-400 ease-soft motion-reduce:transition-none',
          'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent focus-visible:outline-solid',
          'hover-fine:border-white/25 hover-fine:bg-white/10 motion-safe:hover-fine:-translate-y-1.5',
          isActive ? 'border-accent/55 bg-white/[.09]' : isOpen ? 'border-accent/40 bg-white/[.06]' : 'border-white/[.14] bg-white/[.06]',
        )}
      >
        <span className="flex items-center gap-3">
          <span
            className={cx(
              'origin-[0_70%] text-[30px] leading-none font-extrabold tracking-[-.03em] md:text-[40px]',
              'transition-[scale,color,opacity] duration-400 ease-soft motion-reduce:transition-none',
              'motion-safe:group-hover-fine:scale-[1.08] group-hover-fine:opacity-90',
              isActive ? 'text-accent opacity-100' : isDone ? 'text-white opacity-80' : 'text-white opacity-55',
            )}
          >
            {step.number}
          </span>
          <span
            className={cx(
              'ml-auto inline-flex size-11 items-center justify-center rounded-[14px]',
              'transition-[translate,rotate,background-color,color] duration-400 ease-soft motion-reduce:transition-none',
              'motion-safe:group-hover-fine:-translate-y-0.5 motion-safe:group-hover-fine:-rotate-6',
              isActive ? 'bg-accent text-[#1B2420]' : 'bg-white/[.08] text-white group-hover-fine:bg-accent/15 group-hover-fine:text-accent',
            )}
          >
            <Icon size={22} strokeWidth={2} aria-hidden="true" />
          </span>
          {showDone && (
            <span className="rounded-full bg-accent/15 px-2 py-1 text-[11px] font-extrabold tracking-[.06em] text-accent uppercase">
              {pick(processText.done, lang)}
            </span>
          )}
        </span>
        <span className="text-xl leading-tight font-bold">{title}</span>
        <span className="text-[15px] leading-relaxed text-mist-200">{pick(step.description, lang)}</span>
        <span
          className={cx(
            'inline-flex items-center gap-1.5 text-[13px] font-bold transition-colors duration-300 motion-reduce:transition-none',
            isOpen ? 'text-accent' : 'text-mist-300 group-hover-fine:text-white',
          )}
        >
          {pick(isOpen ? processText.less : processText.more, lang)}
          <ChevronDown
            size={16}
            strokeWidth={2.2}
            aria-hidden="true"
            className={cx('transition-transform duration-[450ms] ease-soft motion-reduce:transition-none', isOpen && 'rotate-180')}
          />
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-label={title}
        inert={!isOpen}
        className={cx(
          'grid [transition:grid-template-rows_.5s_var(--ease-soft),opacity_.35s_ease] motion-reduce:transition-none',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {step.image ? (
            <Image
              src={step.image.src}
              width={step.image.width}
              height={step.image.height}
              alt=""
              sizes="(max-width: 767px) 90vw, 1px"
              className="mt-3 block aspect-video h-auto w-full rounded-[14px] object-cover md:hidden"
            />
          ) : (
            <div
              role="img"
              aria-label={step.placeholderLabel ? pick(step.placeholderLabel, lang) : ''}
              className="mt-3 flex aspect-video w-full items-center justify-center rounded-[14px] p-4 text-center text-xs font-bold text-mist-200 md:hidden [background:repeating-linear-gradient(135deg,#1C4434_0_14px,#1F4A39_14px_28px)]"
            >
              <span>{step.placeholderLabel ? pick(step.placeholderLabel, lang) : ''}</span>
            </div>
          )}
          <ul className="mt-3 mb-0 flex list-none flex-col gap-2.5 rounded-panel border border-solid border-white/[.08] bg-black/[.14] px-5 py-4">
            {step.details.map((d) => (
              <li
                key={d[0]}
                className="relative pl-[22px] text-sm leading-normal text-mist-100 before:absolute before:top-[7px] before:left-0.5 before:size-2 before:rounded-full before:bg-accent before:content-['']"
              >
                {pick(d, lang)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}
