'use client';
// GSAP 3.12.5 + ScrollTrigger + useGSAP, didaftarkan sekali untuk semua komponen client.
// Hanya diimpor dari komponen 'use client', jadi plugin tidak pernah didaftarkan di server.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // HP: address bar yang muncul/hilang saat scroll mengubah tinggi viewport. Jangan refresh untuk itu
  // (refresh di tengah scroll membuat animasi melompat); resize lebar/orientasi tetap memicu refresh.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, useGSAP };
