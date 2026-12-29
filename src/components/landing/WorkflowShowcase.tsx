'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { AssemblyProvider } from '@/components/hero/AssemblyProvider';
import { usePreview } from '@/hooks/usePreview';
import { DesktopHeroWorkflowStage } from './DesktopHeroWorkflowStage';
import { MobileHeroWorkflowStage } from './WorkflowSection';

function WorkflowContent() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [toolsHost, setToolsHost] = useState<HTMLDivElement | null>(null);
  const [desktop, setDesktop] = useState(false);
  const reduced = useReducedMotion();
  const { expanded, toggle } = usePreview();
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const update = () => {
      setDesktop(media.matches);
    };
    update();
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
    };
  }, []);
  return (
    <div className="workflow-showcase">
      <div className="workflow-heading">
        <p className="section-eyebrow">CARA KERJA</p>
        <h2>
          Kenali setiap bagian.
          <br />
          Pahami cara merakitnya.
        </h2>
        <div className="workflow-toolbar">
          <div ref={setToolsHost} />
          <button
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls="rig-controls"
            className="nb-focus"
          >
            {expanded ? 'Tutup kontrol' : 'Buka kontrol'}
          </button>
        </div>
      </div>
      {desktop ? (
        <div ref={stageRef} className="workflow-desktop bg-soft-dots">
          <DesktopHeroWorkflowStage
            mode="alur"
            animateTransition={false}
            containerRef={stageRef}
            toolsHost={toolsHost}
            prefersReducedMotion={Boolean(reduced)}
          />
        </div>
      ) : (
        <MobileHeroWorkflowStage mode="alur" onNavigate={() => undefined} />
      )}
    </div>
  );
}

export function WorkflowShowcase() {
  return (
    <section id="alur" className="scroll-workflow">
      <AssemblyProvider inWorkflow>
        <WorkflowContent />
      </AssemblyProvider>
    </section>
  );
}
