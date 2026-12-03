import type { BuildState, PowerConnectorId } from './build';
import type { HardwareCategory } from './hardware';

export type MissionDifficulty = 'pemula' | 'menengah' | 'troubleshooting';

export interface MissionConstraint {
  minRamGb?: number;
  minVramGb?: number;
  minStorageGb?: number;
  requireDualChannel?: boolean;
  requiredCables?: readonly PowerConnectorId[];
}

export interface Mission {
  id: string;
  slug: string;
  title: string;
  difficulty: MissionDifficulty;
  description: string;
  budgetIdr: number;
  targetCategories: readonly HardwareCategory[];
  constraint: MissionConstraint;
  initialBuild?: Partial<BuildState>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
}
