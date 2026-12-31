'use client';
import { useState, type RefObject } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ExplodedPartId } from '@/constants/assembly';
import { ManualArtwork } from '@/components/landing/sections/shared/ManualArtwork';

export interface AboutFeatureItem {
  title: string;
  label: string;
  detail: string;
  exploded: boolean;
  parts?: readonly ExplodedPartId[];
}

export const ABOUT_FEATURES: readonly [AboutFeatureItem, ...AboutFeatureItem[]] = [
  {
    title: 'Rakit secara visual',
    label: 'KANVAS 2.5D',
    detail: 'Kenali posisi komponen dan susun rakitan lewat kanvas isometrik interaktif.',
    exploded: true,
  },
  {
    title: 'Temukan pasangan yang pas',
    label: 'KOMPATIBILITAS',
    detail: 'Periksa kecocokan soket CPU dan motherboard, serta tipe memori DDR4 / DDR5.',
    exploded: true,
    parts: ['motherboard', 'cpu', 'ram'],
  },
  {
    title: 'Pahami kebutuhan dayanya',
    label: 'ESTIMASI DAYA',
    detail: 'Bandingkan total TDP komponen dengan kapasitas watt PSU dalam rakitan.',
    exploded: true,
    parts: ['psu'],
  },
  {
    title: 'Uji sebelum yakin',
    label: 'POST & MISI',
    detail: 'Uji nyala virtual, kenali penyebab error, dan belajar melalui skenario terpandu.',
    exploded: false,
    parts: ['cpu'],
  },
];

interface AboutSectionProps {
  rigSlotRef?: RefObject<HTMLDivElement | null>;
  hideInlineRig?: boolean;
  selectedIndex?: number;
  onSelectIndex?: (index: number) => void;
}

export function AboutSection({
  rigSlotRef,
  hideInlineRig = false,
  selectedIndex,
  onSelectIndex,
}: AboutSectionProps) {
  const [internalSelected, setInternalSelected] = useState(0);
  const selected = selectedIndex ?? internalSelected;
  const setSelected = onSelectIndex ?? setInternalSelected;
  const reduced = useReducedMotion();
  const feature = ABOUT_FEATURES[selected] ?? ABOUT_FEATURES[0];
  return (
    <motion.section
      initial={reduced || hideInlineRig ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      id="about"
      aria-label="Tentang EduRig"
      className="landing-section manual-page about-lab"
    >
      <div className="about-main">
        <div className="about-manifesto">
          <h2>
            Berani
            <br />
            <span>salah.</span>
            <br />
            Jadi bisa<span className="about-period">.</span>
          </h2>
          <p>
            Belajar merakit PC dimulai dari berani mencoba. EduRig membawa meja praktikum hardware
            ke browser kamu.
          </p>
        </div>
        <div className="about-exhibit">
          {hideInlineRig ? (
            <div
              ref={rigSlotRef}
              className="about-rig"
              role="img"
              aria-label={`Rakitan PC — ${feature.label}`}
            />
          ) : (
            <motion.div
              ref={rigSlotRef}
              className="about-rig"
              key={feature.label}
              initial={reduced ? false : { opacity: 0.65, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ManualArtwork focus={feature.parts?.[0]} label={`Rakitan PC — ${feature.label}`} />
            </motion.div>
          )}
          <div className="about-feature-tabs" role="group" aria-label="Sorot fitur EduRig">
            {ABOUT_FEATURES.map((item, index) => (
              <button
                type="button"
                key={item.label}
                aria-pressed={index === selected}
                onClick={() => {
                  setSelected(index);
                }}
                className="nb-focus"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="about-feature-caption" aria-live="polite">
            <motion.div
              key={feature.title}
              initial={reduced ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3>{feature.title}</h3>
              <p>{feature.detail}</p>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="about-principles">
        <div>
          <h3>Tanpa beli hardware.</h3>
          <p>Latihan berulang dengan komponen virtual.</p>
        </div>
        <div>
          <h3>Aman untuk salah.</h3>
          <p>Pelajari kesalahan tanpa merusak komponen fisik.</p>
        </div>
        <div>
          <h3>Langsung di browser.</h3>
          <p>Visual SVG 2.5D, tanpa instalasi aplikasi.</p>
        </div>
      </div>
      <footer className="about-audience">
        <p>Pelajar SMK · Mahasiswa & pemula · Guru & instruktur</p>
      </footer>
    </motion.section>
  );
}
