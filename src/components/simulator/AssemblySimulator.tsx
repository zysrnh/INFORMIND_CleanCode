'use client';

import { MotionConfig } from 'framer-motion';
import { BuildCanvas, type BuildCanvasProps } from '@/components/simulator/canvas/BuildCanvas';
import { Button } from '@/components/ui/Button';
import { ACTION_LABELS, SIMULATOR_TEXT } from '@/constants/simulator-text';
import { useAssembly } from '@/hooks/useAssembly';
import type { PostSequence } from '@/hooks/usePostSequence';
import { ActionBar } from './ActionBar';
import { ComponentCatalog } from './ComponentCatalog';
import { PostConsole } from './PostConsole';
import { PowerMeter } from './PowerMeter';
import { StepPanel } from './StepPanel';
import { StepProgress } from './StepProgress';

function getPostStatus({ isRunning, result }: PostSequence): BuildCanvasProps['postStatus'] {
  if (isRunning) return 'running';
  if (!result) return 'idle';
  return result.passed ? 'passed' : 'failed';
}

export function AssemblySimulator() {
  const assembly = useAssembly();
  const { state, progress, post } = assembly;

  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto max-w-7xl px-4 pt-6 pb-36 lg:px-6 lg:pb-10">
        <header className="flex items-start justify-between gap-4 pb-4">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--brand-pcb)] uppercase">
              {SIMULATOR_TEXT.pageEyebrow}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              {SIMULATOR_TEXT.pageTitle}
            </h1>
          </div>
          <Button onClick={assembly.reset}>{ACTION_LABELS.reset}</Button>
        </header>
        <StepProgress steps={progress.steps} currentIndex={progress.currentIndex} />

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[280px_minmax(0,1fr)_320px] lg:items-start">
          <section className="sticky top-0 z-10 -mx-4 bg-[var(--bg-canvas)] px-4 py-2 lg:static lg:col-start-2 lg:row-start-1 lg:mx-0 lg:p-0">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2">
              <BuildCanvas
                state={state}
                currentStep={progress.current}
                postStatus={getPostStatus(post)}
                onInstall={assembly.install}
                onConnectCable={assembly.connectCable}
              />
            </div>
            <p className="mt-2 hidden text-xs text-[var(--text-secondary)] lg:block">
              {SIMULATOR_TEXT.dragHint}
            </p>
            <ActionBar
              currentStep={progress.current}
              state={state}
              isPostRunning={post.isRunning}
              hasPostResult={post.result !== null}
              onToggleLatch={assembly.toggleLatch}
              onRotate={assembly.rotate}
              onInstall={assembly.install}
              onConnectCable={assembly.connectCable}
              onStartPost={assembly.startPost}
            />
          </section>

          <aside className="lg:col-start-1 lg:row-start-1">
            <h2 className="mb-2 text-sm text-[var(--text-secondary)]">
              {SIMULATOR_TEXT.catalogTitle}
            </h2>
            <ComponentCatalog
              items={assembly.catalog}
              selectedId={state.selected?.id ?? null}
              currentStep={progress.current}
              onSelect={assembly.selectHardware}
            />
          </aside>

          <aside className="space-y-4 lg:col-start-3 lg:row-start-1">
            <StepPanel progress={progress} feedback={state.feedback} issues={assembly.issues} />
            <PowerMeter power={assembly.power} />
            <PostConsole
              result={post.result}
              steps={post.visibleSteps}
              isRunning={post.isRunning}
            />
          </aside>
        </div>
      </main>
    </MotionConfig>
  );
}
