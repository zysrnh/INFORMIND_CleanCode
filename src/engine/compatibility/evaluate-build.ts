import { COMPATIBILITY_RULES } from './rules';
import type { BuildState } from '@/types/build';
import type { CompatibilityIssue } from '@/types/result';

export function evaluateBuild(build: BuildState): CompatibilityIssue[] {
  return COMPATIBILITY_RULES.flatMap((rule) => {
    const issue = rule(build);
    return issue ? [issue] : [];
  });
}
