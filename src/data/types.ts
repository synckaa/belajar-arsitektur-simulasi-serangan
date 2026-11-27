export type Tone =
  | 'amber'
  | 'blue'
  | 'slate'
  | 'teal'
  | 'violet'
  | 'green'
  | 'red'
  | 'orange'
  | 'indigo'
  | 'cyan'
  | 'rose'
  | 'lime';

export type Visual =
  | { kind: 'darpa' }
  | { kind: 'scope' }
  | { kind: 'network'; mode: 'architecture' | 'sensor' }
  | { kind: 'hardware' }
  | { kind: 'stack' }
  | { kind: 'vms' }
  | { kind: 'addresses' }
  | { kind: 'sensorgraph' }
  | { kind: 'sync' }
  | { kind: 'calendar' }
  | { kind: 'day' }
  | { kind: 'scenarios' }
  | { kind: 'chain'; scenario: 'SA1' | 'SA2' | 'SA3' }
  | { kind: 'variants' }
  | { kind: 'labeling' }
  | { kind: 'keyevents' }
  | { kind: 'gantt' }
  | { kind: 'qc' }
  | { kind: 'qcLedger' }
  | { kind: 'isolation' }
  | { kind: 'risk' }
  | { kind: 'checklist' }
  | { kind: 'readiness' };

export type Step = {
  label: string;
  title: string;
  body: string[];
  key?: string;
  bullets?: string[];
  note?: string;
};

export type Stat = { value: string; label: string };

export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  minutes: number;
  level: 'Dasar' | 'Menengah' | 'Lanjut';
  stats: Stat[];
  outcomes: string[];
  legend?: { label: string; color: string }[];
  visual: Visual;
  visualNote?: string;
  steps: Step[];
};

export type Module = {
  id: string;
  num: string;
  title: string;
  blurb: string;
  tone: Tone;
  lessons: Lesson[];
};
