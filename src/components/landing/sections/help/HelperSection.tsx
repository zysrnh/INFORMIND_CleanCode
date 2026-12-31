'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { LANDING_FAQS } from '@/constants/landing';
import { SLOT_DEFINITIONS } from '@/constants/slots';
import { ManualArtwork } from '@/components/landing/sections/shared/ManualArtwork';
const NOTES = [
  ['Pusat koneksi', 'Dudukan casing', 'Sejajarkan port I/O dengan bukaan casing.'],
  ['Otak komputer', 'Soket CPU', 'Perhatikan penanda segitiga di sudut prosesor.'],
  ['Memori sementara', 'Slot DIMM', 'Takik pada RAM harus sejajar dengan pengunci slot.'],
  ['Ruang penyimpanan', 'Slot M.2', 'Ujung modul ditahan oleh baut pengunci.'],
  ['Pengolah grafis', 'Slot PCIe x16', 'Pastikan kait slot mengunci kartu dengan rata.'],
  ['Sumber daya', 'Kompartemen PSU', 'Kabel daya menghubungkan PSU ke komponen.'],
] as const;
export function HelperSection() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const slot = SLOT_DEFINITIONS[selected] ?? SLOT_DEFINITIONS[0];
  const note = NOTES[selected] ?? NOTES[0];
  if (!slot) return null;
  return (
    <motion.section
      id="helper"
      aria-label="Bantuan EduRig"
      className="landing-section manual-page"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <header className="manual-heading">
        <div>
          <h2>
            Kenali bagian.
            <br />
            <span>Pahami pasangnya.</span>
          </h2>
        </div>
        <p className="manual-intro">Pilih bagian untuk melihat lebih dekat.</p>
      </header>
      <div className="manual-workbench">
        <nav className="manual-index" aria-label="Pilih komponen">
          {SLOT_DEFINITIONS.map((item, index) => (
            <button
              type="button"
              key={item.category}
              aria-pressed={selected === index}
              onClick={() => {
                setSelected(index);
              }}
              className="nb-focus manual-index-item"
            >
              <span>0{item.stepOrder}</span>
              <strong>{item.label}</strong>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </nav>
        <div className="manual-specimen" aria-live="polite">
          <motion.div
            key={slot.category}
            initial={reduced ? false : { opacity: 0, y: 20, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="manual-object"
          >
            <ManualArtwork
              part={slot.category === 'storage' ? 'ssd' : slot.category}
              label={`Ilustrasi ${slot.label}`}
            />
          </motion.div>
          <motion.div
            key={`callout-${slot.category}`}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="manual-callout"
          >
            <span aria-hidden="true">↳</span>
            <div>
              <strong>{note[1]}</strong>
              <p>{note[2]}</p>
            </div>
          </motion.div>
          <motion.div
            key={`instruction-${slot.category}`}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="manual-instruction"
          >
            <span className="manual-step">0{slot.stepOrder}</span>
            <div>
              <h3>{slot.label}</h3>
              <p>{slot.instruction}</p>
            </div>
          </motion.div>
        </div>
        <aside className="manual-faq">
          <h3>Masih bingung?</h3>
          {LANDING_FAQS.map((faq) => (
            <details key={faq.id} name="manual-faq">
              <summary className="nb-focus">
                {faq.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </aside>
      </div>
    </motion.section>
  );
}
