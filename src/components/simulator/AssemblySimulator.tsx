'use client';

import { MotionConfig } from 'framer-motion';
import Link from 'next/link';
import { DeckBackdrop } from '@/components/landing/DeckBackdrop';
import { BuildCanvas, type BuildCanvasProps } from '@/components/simulator/canvas/BuildCanvas';
import { Button } from '@/components/ui/Button';
import { NAVBAR_COPY } from '@/constants/landing';
import { ACTION_LABELS, ASSEMBLY_MESSAGES, SIMULATOR_TEXT } from '@/constants/simulator-text';
import { useAssembly } from '@/hooks/useAssembly';
import type { PostSequence } from '@/hooks/usePostSequence';
import type { SimulatorState } from '@/types/build';
import { ActionBar, type ActionAttentionTarget } from './ActionBar';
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

function getAttention(state: SimulatorState): {
  catalogSeq: number | null;
  actionTarget: ActionAttentionTarget;
  actionSeq: number | null;
} {
  const { feedback } = state;
  if (!feedback || feedback.tone !== 'error') {
    return { catalogSeq: null, actionTarget: null, actionSeq: null };
  }
  if (feedback.message === ASSEMBLY_MESSAGES.latchClosed) {
    return { catalogSeq: null, actionTarget: 'latch', actionSeq: feedback.sequence };
  }
  if (feedback.message === ASSEMBLY_MESSAGES.wrongOrientation) {
    return { catalogSeq: null, actionTarget: 'rotate', actionSeq: feedback.sequence };
  }
  return { catalogSeq: feedback.sequence, actionTarget: null, actionSeq: null };
}

export function AssemblySimulator() {
  const assembly = useAssembly();
  const { state, progress, post } = assembly;
  const attention = getAttention(state);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-ink lg:px-8 lg:py-6">
        <DeckBackdrop />
        <div className="relative z-10 mx-auto w-full max-w-[1320px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden translate-x-3 translate-y-3 rounded-[22px] border-2 border-ink bg-pop-yellow lg:block"
          />
          <main className="relative min-h-screen bg-bg px-4 pt-4 pb-36 sm:px-6 lg:min-h-0 lg:rounded-[22px] lg:border-2 lg:border-ink lg:bg-surface lg:px-8 lg:pt-6 lg:pb-8 lg:shadow-[7px_7px_0_var(--ink)]">
            <header className="flex flex-wrap items-center justify-between gap-4 pb-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                <Link
                  href="/"
                  className="nb-focus flex items-center gap-2.5 rounded-full py-1"
                  aria-label="Kembali ke beranda EduRig"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-pop-yellow font-mono text-xs font-bold text-ink shadow-[2px_2px_0_var(--ink)]">
                    ER
                  </span>
                  <span className="text-xl font-bold tracking-tight text-ink">
                    {NAVBAR_COPY.brand}
                  </span>
                </Link>
                <div className="hidden h-6 w-0.5 bg-ink/15 sm:block" aria-hidden="true" />
                <div>
                  <h1 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                    {SIMULATOR_TEXT.pageTitle}
                  </h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="compactSecondary" href="/">
                  Beranda
                </Button>
                <Button variant="compactSecondary" onClick={assembly.reset}>
                  {ACTION_LABELS.reset}
                </Button>
              </div>
            </header>

            <StepProgress steps={progress.steps} currentIndex={progress.currentIndex} />

            <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[270px_minmax(0,1fr)_300px] lg:items-start">
              <section className="sticky top-0 z-10 -mx-4 bg-bg px-4 py-2 sm:-mx-6 sm:px-6 lg:static lg:col-start-2 lg:row-start-1 lg:mx-0 lg:bg-transparent lg:p-0">
                <div className="bg-soft-dots overflow-hidden rounded-2xl border-2 border-ink bg-surface p-2 shadow-[4px_4px_0_var(--ink)]">
                  <BuildCanvas
                    state={state}
                    currentStep={progress.current}
                    postStatus={getPostStatus(post)}
                    onInstall={assembly.install}
                    onConnectCable={assembly.connectCable}
                  />
                </div>
                <p className="mt-2.5 hidden text-xs font-semibold text-muted lg:block">
                  {SIMULATOR_TEXT.dragHint}
                </p>
                <ActionBar
                  currentStep={progress.current}
                  state={state}
                  isPostRunning={post.isRunning}
                  hasPostResult={post.result !== null}
                  attentionTarget={attention.actionTarget}
                  attentionSequence={attention.actionSeq}
                  onToggleLatch={assembly.toggleLatch}
                  onRotate={assembly.rotate}
                  onInstall={assembly.install}
                  onConnectCable={assembly.connectCable}
                  onStartPost={assembly.startPost}
                />
              </section>

              <aside className="lg:col-start-1 lg:row-start-1">
                <div className="overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-[4px_4px_0_var(--ink)]">
                  <div className="flex items-center justify-between border-b-2 border-ink bg-pop-yellow px-3.5 py-2 text-sm font-bold text-ink">
                    <h2>{SIMULATOR_TEXT.catalogTitle}</h2>
                    <span className="font-mono text-xs">{String(assembly.catalog.length)}</span>
                  </div>
                  <div className="p-3">
                    <ComponentCatalog
                      items={assembly.catalog}
                      selectedId={state.selected?.id ?? null}
                      currentStep={progress.current}
                      highlightSequence={attention.catalogSeq}
                      onSelect={assembly.selectHardware}
                    />
                  </div>
                </div>
              </aside>

              <aside className="space-y-4 lg:col-start-3 lg:row-start-1">
                <StepPanel
                  progress={progress}
                  feedback={state.feedback}
                  issues={assembly.issues}
                />
                <PowerMeter power={assembly.power} />
                <PostConsole
                  result={post.result}
                  steps={post.visibleSteps}
                  isRunning={post.isRunning}
                />
              </aside>
            </div>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
