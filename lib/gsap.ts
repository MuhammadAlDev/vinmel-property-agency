'use client';
// GSAP 3.12.5 + ScrollTrigger + useGSAP, didaftarkan sekali untuk semua komponen client.
// Hanya diimpor dari komponen 'use client', jadi plugin tidak pernah didaftarkan di server.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };
