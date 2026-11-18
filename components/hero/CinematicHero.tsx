'use client';
// Hero sinematik beranda (handoff Amel Revisi 11), GSAP 3.12.5 + ScrollTrigger.
// Storyboard = progres scroll (timeline 10 satuan, 1 satuan = 10%):
//   0–20%  tampak depan cluster (hero-section 1) + isi hero lama (pencarian, chip)
//   20–40% zoom ke jendela lantai 2 (titik 52% 62,5%) + blur + cahaya hangat, crossfade ke ruang keluarga (hero-section 2 fix)
//   40–60% dolly-in ruang keluarga + blur, crossfade ke interior (hero-section 3)
//   60–80% move to right ke fasilitas (hero-section 4)
//   80–100% pemandangan kawasan (hero-section 5) + CTA ke #listing
// Mode sinematik hanya >= 768 px tanpa prefers-reduced-motion (kelas .cine-on, panggung CSS sticky, tanpa pin-spacer).
// < 768 px (Revisi 13): adegan bertumpuk yang terungkap saat scroll (kelas .cine-m), tanpa pin.
// Reduced motion / sebelum JS jalan: adegan bertumpuk statis, jadi render server = klien.
import { useRef, type ReactNode } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import './cinematic-hero.css';

const TX = {
  aria: ['Cerita rumah cluster: tampak depan, masuk lewat jendela ke ruang keluarga, interior, fasilitas, lalu pemandangan kawasan', 'Cluster home story: front view, through the window into the living room, interior, facilities, then the estate view'],
  skip: ['Lewati ke listing', 'Skip to listings'],
  cursor: ['Scroll to explore', 'Scroll to explore'],
  t2: ['Ruang yang terasa seperti rumah sejak langkah pertama', 'Spaces that feel like home from the first step'],
  s2: ['Cahaya alami, ruang lapang, dan tata letak yang nyaman untuk keluarga.', 'Natural light, open space, and a layout made for family life.'],
  t3: ['Lihat isi rumah sebelum datang survei', 'See inside before you visit'],
  s3: ['Foto, video tour, dan tur 360° di setiap listing membantu kamu memilih dengan yakin.', 'Photos, video tours, and 360° tours on each listing help you choose with confidence.'],
  t4: ['Fasilitas keluarga, beberapa langkah dari pintu', 'Family facilities, a few steps from your door'],
  s4: ['Kolam renang dan ruang santai untuk akhir pekan tanpa keluar kawasan.', 'A pool and lounge space for weekends without leaving the estate.'],
  n4: ['Fasilitas berbeda di tiap proyek. Cek rinciannya di halaman listing.', 'Facilities differ by project. Check the details on each listing.'],
  t5: ['Siap menemukan rumahmu?', 'Ready to find your home?'],
  s5: ['Rumah, apartemen, kos, dan tanah yang baru tayang ada tepat di bawah.', 'Newly listed houses, apartments, rooms, and land are right below.'],
  btn: ['Lihat listing terbaru', 'See latest listings'],
} as const;

// Aset milik Vinmel (folder "Resource vinmel property"), disiapkan Amel. Ukuran asli dicatat untuk next/image.
const IMG = {
  front: { src: '/images/hero/v3-01-depan-cluster.jpg', w: 1024, h: 576 },
  room: { src: '/images/hero/v5-02-ruang-keluarga.jpg', w: 1600, h: 896 },
  int: { src: '/images/hero/v3-03-interior.jpg', w: 640, h: 359 },
  fac: { src: '/images/hero/v3-04-fasilitas.jpg', w: 1024, h: 683 },
  area: { src: '/images/hero/v4-05-kawasan.jpg', w: 640, h: 360 },
} as const;

const ArrowDown = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 5v14" />
    <path d="M6 13l6 6 6-6" />
  </svg>
);

function buildTimeline(hero: HTMLElement, cursorOn: boolean) {
  const q = (s: string) => hero.querySelector(s);
  const cursor = q('.cine-cursor');
  let scrolled = false;
  let inside = false;

  const tl = gsap.timeline({
    defaults: { ease: 'sine.inOut' },
    scrollTrigger: {
      trigger: hero, start: 'top top', end: 'bottom bottom', scrub: 1.2, invalidateOnRefresh: true,
      onUpdate: (self) => {
        // Label kursor hilang begitu pengguna mulai scroll; muncul lagi bila kembali ke paling atas.
        const s = self.progress > 0.01;
        if (s !== scrolled) {
          scrolled = s;
          if (cursorOn && cursor) gsap.to(cursor, { autoAlpha: !s && inside ? 1 : 0, duration: 0.3, overwrite: 'auto' });
        }
      },
    },
  });

  // 0–20%: depan cluster, dorongan kamera pelan; isi hero lama keluar lebih dulu.
  tl.to(q('.scroll-cue'), { autoAlpha: 0, duration: 0.3 }, 0)
    .to(q('.cine-c1'), { autoAlpha: 0, y: -70, duration: 0.8, ease: 'power1.in' }, 0.3)
    .fromTo(q('.cine-front'), { scale: 1 }, { scale: 1.08, duration: 2, ease: 'none' }, 0)
    .to(q('.cine-shade'), { opacity: 0.45, duration: 1 }, 0.4)
    // 20–40%: zoom ke jendela lantai 2 (gambar 1024 px: bagian akhir zoom ditutup blur + cahaya hangat),
    //         lalu crossfade ke ruang keluarga seolah kamera masuk lewat jendela.
    .to(q('.cine-front'), { scale: 2.4, duration: 1.5, ease: 'power2.in' }, 2.0)
    .to(q('.cine-shade'), { opacity: 0.2, duration: 1 }, 2.2)
    .to(q('.cine-glow'), { opacity: 1, duration: 0.8, ease: 'power1.in' }, 2.5)
    .fromTo(q('.cine-front'), { filter: 'blur(0px)' }, { filter: 'blur(12px)', duration: 0.7, ease: 'power1.in' }, 2.8)
    .fromTo(q('.cine-s2'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'sine.inOut' }, 2.95)
    .to(q('.cine-s1'), { autoAlpha: 0, duration: 0.3 }, 3.5)
    .fromTo(q('.cine-room'), { scale: 1.2, filter: 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power2.out' }, 2.95)
    .fromTo(q('.cine-c2'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 3.4)
    .to(q('.cine-c2'), { autoAlpha: 0, y: -24, duration: 0.35, ease: 'power1.in' }, 3.95)
    .to(q('.cine-shade2'), { autoAlpha: 0, duration: 0.4 }, 4.0)
    // 40–60%: dolly-in ruang keluarga + blur, crossfade ke interior yang mulai sedikit di-zoom lalu mundur.
    .to(q('.cine-room'), { scale: 1.3, filter: 'blur(10px)', duration: 1.2, ease: 'power2.in' }, 4.15)
    .fromTo(q('.cine-s3'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, ease: 'none' }, 4.4)
    .to(q('.cine-s2'), { autoAlpha: 0, duration: 0.7, ease: 'sine.inOut' }, 4.55)
    .fromTo(q('.int-frame'), { scale: 1.14, filter: 'blur(8px)' }, { scale: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power2.out' }, 4.5)
    .fromTo(q('.int-blur'), { scale: 1.3 }, { scale: 1.12, duration: 1.4 }, 4.5)
    .fromTo(q('.cine-c3'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 5.25)
    .to(q('.cine-c3'), { autoAlpha: 0, y: -24, duration: 0.35, ease: 'power1.in' }, 5.9)
    // 60–80%: move to right ke fasilitas (zoom maks 1,06).
    .fromTo(q('.pan-strip'), { xPercent: 0 }, { xPercent: -100, duration: 1.3, ease: 'sine.inOut' }, 6.0)
    .fromTo(q('.pan-fac'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 6.0)
    .to(q('.int-frame'), { xPercent: 4, duration: 1.3 }, 6.0)
    .fromTo(q('.cine-fac'), { scale: 1.06, xPercent: -3 }, { scale: 1, xPercent: 0, duration: 1.6 }, 6.0)
    .fromTo(q('.cine-c4'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 7.0)
    .to(q('.cine-c4'), { autoAlpha: 0, y: -24, duration: 0.35, ease: 'power1.in' }, 7.75)
    // 80–100%: kamera mundur ke pemandangan kawasan (zoom maks 1,1) + CTA.
    .to(q('.cine-s3'), { autoAlpha: 0, scale: 0.9, duration: 0.8, ease: 'power1.in' }, 8.0)
    .fromTo(q('.cine-s4'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7, ease: 'none' }, 8.1)
    .fromTo(q('.area-frame'), { scale: 1.1 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, 8.1)
    .fromTo(q('.area-blur'), { scale: 1.3 }, { scale: 1.12, duration: 1.4, ease: 'power2.out' }, 8.1)
    .fromTo(q('.cine-cta'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 8.7)
    .to({}, { duration: 0.1 }, 9.9);

  // Label "Scroll to explore" mengikuti kursor, hanya di dalam hero, hanya perangkat ber-hover.
  const stage = q('.cine-stage');
  if (!cursorOn || !cursor || !stage) return () => {};
  gsap.set(cursor, { display: 'flex', autoAlpha: 0, xPercent: 12, yPercent: 40 });
  const qx = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3.out' });
  const qy = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3.out' });
  const place = (e: PointerEvent, jump?: boolean) => {
    const r = stage.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (jump) gsap.set(cursor, { x, y });
    else { qx(x); qy(y); }
  };
  const onEnter = (e: PointerEvent) => {
    inside = true;
    place(e, true);
    if (!scrolled) gsap.to(cursor, { autoAlpha: 1, duration: 0.3, overwrite: 'auto' });
  };
  const onMove = (e: PointerEvent) => (inside ? place(e) : onEnter(e));
  const onLeave = () => {
    inside = false;
    gsap.to(cursor, { autoAlpha: 0, duration: 0.25, overwrite: 'auto' });
  };
  hero.addEventListener('pointerenter', onEnter);
  hero.addEventListener('pointermove', onMove);
  hero.addEventListener('pointerleave', onLeave);
  return () => {
    hero.removeEventListener('pointerenter', onEnter);
    hero.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
  };
}

// Mobile (Revisi 13 Amel, < 768 px): tanpa pin. Tiap adegan tetap bertumpuk tetapi "terungkap" saat masuk
// layar dengan scrub ringan: kamera mendekat ke jendela lantai 2 -> ruang keluarga -> interior ->
// fasilitas masuk dari kanan -> kawasan + CTA.
function buildMobile(hero: HTMLElement) {
  const q = (s: string) => hero.querySelector(s);
  const s1 = q('.cine-s1');
  const top = { trigger: s1, start: 'top top', end: 'bottom top', scrub: 0.5 };
  gsap.fromTo(q('.cine-front'), { scale: 1 }, { scale: 1.25, ease: 'none', scrollTrigger: top });
  gsap.fromTo(q('.cine-glow'), { opacity: 0 }, { opacity: 0.85, ease: 'none', scrollTrigger: { ...top } });
  gsap.to(q('.cine-c1'), { y: -40, autoAlpha: 0.25, ease: 'none', scrollTrigger: { ...top, start: '35% top' } });
  const ROUND = 'inset(14% 6% 14% 6% round 24px)';
  const blocks: [string, string, string, string][] = [
    ['.cine-s2', '.cine-room', '.cine-c2', ROUND],
    ['.pan-int', '.int-frame', '.cine-c3', ROUND],
    ['.pan-fac', '.cine-fac', '.cine-c4', 'inset(0% 0% 0% 100% round 0px)'], // masuk dari kanan
    ['.cine-s4', '.area-frame', '.cine-cta', ROUND],
  ];
  for (const [blkSel, imgSel, capSel, from] of blocks) {
    const blk = q(blkSel);
    const img = q(imgSel);
    const cap = q(capSel);
    if (!blk || !img || !cap) continue;
    gsap.timeline({ scrollTrigger: { trigger: blk, start: 'top 88%', end: 'top 28%', scrub: 0.5 } })
      .fromTo(img, { clipPath: from, scale: 1.18 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1, ease: 'power2.out', duration: 1 }, 0)
      .fromTo(cap, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.6 }, 0.4);
  }
}

type Props = {
  en?: boolean;
  /** isi hero lama dari desain (badge, judul, pencarian, chip) */
  children: ReactNode;
  /** indikator scroll dari desain (a.scroll-cue) */
  cue?: ReactNode;
};

export default function CinematicHero({ en = false, children, cue }: Props) {
  const heroRef = useRef<HTMLElement>(null);
  const refreshTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Setelah gambar next/image selesai dimuat, ukur ulang posisi trigger (digabung, sekali per 150 ms).
  const onImgLoad = () => {
    clearTimeout(refreshTimer.current);
    refreshTimer.current = setTimeout(() => ScrollTrigger.refresh(), 150);
  };
  const t = (k: keyof typeof TX) => TX[k][en ? 1 : 0];

  useGSAP(() => {
    const hero = heroRef.current;
    if (!hero) return;

    // Jarak dari header fixed: --hdr-h = tinggi header (diperbarui saat resize / header berubah tinggi).
    const hdr = document.querySelector<HTMLElement>('.site-header');
    const setHdr = () => { if (hdr) hero.style.setProperty('--hdr-h', Math.round(hdr.getBoundingClientRect().height) + 'px'); };
    setHdr();
    const ro = hdr && 'ResizeObserver' in window ? new ResizeObserver(setHdr) : null;
    if (ro && hdr) ro.observe(hdr);
    window.addEventListener('resize', setHdr);

    const mm = gsap.matchMedia();
    mm.add(
      {
        cine: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        hover: '(hover: hover) and (pointer: fine)',
      },
      (ctx) => {
        const { cine, mobile, hover } = ctx.conditions as { cine: boolean; mobile: boolean; hover: boolean };
        if (mobile) {
          hero.classList.add('cine-m');
          buildMobile(hero);
          return () => hero.classList.remove('cine-m');
        }
        if (!cine) return; // reduced motion: adegan bertumpuk statis, 0 ScrollTrigger
        hero.classList.add('cine-on');
        ScrollTrigger.refresh(); // tinggi hero berubah ke 800vh: ukur ulang section lain di bawahnya
        const off = buildTimeline(hero, hover);
        return () => {
          off();
          hero.classList.remove('cine-on');
        };
      },
    );

    return () => {
      mm.revert();
      ro?.disconnect();
      window.removeEventListener('resize', setHdr);
      hero.style.removeProperty('--hdr-h');
      clearTimeout(refreshTimer.current);
    };
  }, { scope: heroRef, dependencies: [] });

  return (
    <section ref={heroRef} id="beranda" className="hero cine" aria-label={t('aria')}>
      <div className="cine-stage">
        <a href="#listing" className="cine-skip">{t('skip')}</a>

        <div className="cine-scene cine-s1">
          <Image className="cine-media cine-front" src={IMG.front.src} width={IMG.front.w} height={IMG.front.h} sizes="100vw" alt="" aria-hidden="true" priority onLoad={onImgLoad} />
          <div className="cine-shade" aria-hidden="true" />
          <div className="cine-glow" aria-hidden="true" />
          <div className="cine-c1">{children}</div>
          {cue}
        </div>

        <div className="cine-scene cine-s2">
          <Image className="cine-media cine-room" src={IMG.room.src} width={IMG.room.w} height={IMG.room.h} sizes="100vw" alt="" aria-hidden="true" onLoad={onImgLoad} />
          <div className="cine-shade2" aria-hidden="true" />
          <div className="cine-wrap">
            <div className="cine-cap cine-c2">
              <h2 className="cine-h">{t('t2')}</h2>
              <p className="cine-p">{t('s2')}</p>
            </div>
          </div>
        </div>

        <div className="cine-scene cine-s3">
          <div className="pan-strip">
            <div className="pan-panel pan-int">
              <Image className="cine-media int-blur" src={IMG.int.src} width={IMG.int.w} height={IMG.int.h} sizes="(min-width: 768px) 1120px, 100vw" alt="" aria-hidden="true" onLoad={onImgLoad} />
              <Image className="cine-media int-frame" src={IMG.int.src} width={IMG.int.w} height={IMG.int.h} sizes="(min-width: 768px) 1120px, 100vw" alt="" aria-hidden="true" onLoad={onImgLoad} />
              <div className="pan-shade" aria-hidden="true" />
              <div className="cine-wrap">
                <div className="cine-cap cine-c3">
                  <h2 className="cine-h">{t('t3')}</h2>
                  <p className="cine-p">{t('s3')}</p>
                </div>
              </div>
            </div>
            <div className="pan-panel pan-fac">
              <Image className="cine-media cine-fac" src={IMG.fac.src} width={IMG.fac.w} height={IMG.fac.h} sizes="100vw" alt="" aria-hidden="true" onLoad={onImgLoad} />
              <div className="pan-shade" aria-hidden="true" />
              <div className="cine-wrap">
                <div className="cine-cap cine-c4">
                  <h2 className="cine-h">{t('t4')}</h2>
                  <p className="cine-p">{t('s4')}</p>
                  <p className="cine-note">{t('n4')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cine-scene cine-s4">
          <Image className="cine-media area-blur" src={IMG.area.src} width={IMG.area.w} height={IMG.area.h} sizes="(min-width: 768px) 1180px, 100vw" alt="" aria-hidden="true" onLoad={onImgLoad} />
          <Image className="cine-media area-frame" src={IMG.area.src} width={IMG.area.w} height={IMG.area.h} sizes="(min-width: 768px) 1180px, 100vw" alt="" aria-hidden="true" onLoad={onImgLoad} />
          <div className="cine-shade4" aria-hidden="true" />
          <div className="cine-cta">
            <h2 className="cine-h cine-h-lg">{t('t5')}</h2>
            <p className="cine-p">{t('s5')}</p>
            <a href="#listing" className="cine-btn">{t('btn')}<ArrowDown size={20} /></a>
          </div>
        </div>

        <div className="cine-vig" aria-hidden="true" />
        <div className="cine-cursor" aria-hidden="true"><ArrowDown size={16} />{t('cursor')}</div>
      </div>
    </section>
  );
}
