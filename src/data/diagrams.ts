import type { DiagramSpec } from '../types/syllabus';
import { APPS_DIAGRAMS } from './diagramsApps';
import { CORE_DIAGRAMS } from './diagramsCore';

export const ALL_DIAGRAMS: DiagramSpec[] = [...CORE_DIAGRAMS, ...APPS_DIAGRAMS];

export const DIAGRAM_MAP: Record<string, DiagramSpec> = Object.fromEntries(
  ALL_DIAGRAMS.map((d) => [d.id, d]),
);
