import type { Metadata } from 'next';
import { AssemblySimulator } from '@/components/simulator/AssemblySimulator';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';

export const metadata: Metadata = {
  title: `${SIMULATOR_TEXT.pageTitle} — EduRig`,
};

export default function SimulatorPage() {
  return <AssemblySimulator />;
}
