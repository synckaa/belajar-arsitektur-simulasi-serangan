import { useEffect, useRef, useState } from 'react';
import { Clock, Layers, Pause, Play, RotateCcw } from 'lucide-react';
import { getNeighbours, getLesson, type FlatLesson } from '../data/course';
import { Diagram } from '../diagrams/Diagram';
import { Outcomes, StepPanel } from './StepPanel';

type Props = {
  lessonId: string;
  completed: string[];
  outcomes: Record<string, number[]>;
  onComplete: (id: string) => void;
  onToggleOutcome: (lessonId: string, index: number) => void;
  onNavigate: (id: string) => void;
};

export function LessonPage({ lessonId, completed, outcomes, onComplete, onToggleOutcome, onNavigate }: Props) {
  const current = getLesson(lessonId);
  const { lesson, module, moduleLessonIndex } = current;
  const [step, setStep] = useState(() => {
    const hash = window.location.hash;
    const q = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : window.location.search.slice(1);
    const raw = new URLSearchParams(q).get('step');
    const n = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(n) ? Math.max(0, Math.min(n, lesson.steps.length - 1)) : 0;
  });
  const [playing, setPlaying] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const prevLesson = useRef(lesson.id);

  useEffect(() => {
    if (prevLesson.current !== lesson.id) {
      prevLesson.current = lesson.id;
      setStep(0);
      setPlaying(false);
    }
  }, [lesson.id]);

  useEffect(() => {
    if (step === lesson.steps.length - 1) onComplete(lesson.id);
  }, [step, lesson.id, lesson.steps.length, onComplete]);

  useEffect(() => {
    if (!playing) return;
    if (step >= lesson.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((s) => Math.min(s + 1, lesson.steps.length - 1)), 4600);
    return () => window.clearTimeout(timer);
  }, [playing, step, lesson.steps.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName ?? '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || (document.activeElement as HTMLElement | null)?.isContentEditable) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPlaying(false);
        setStep((s) => Math.min(s + 1, lesson.steps.length - 1));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPlaying(false);
        setStep((s) => Math.max(s - 1, 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lesson.steps.length]);

  const { next } = getNeighbours(lesson.id);
  const isComplete = completed.includes(lesson.id);
  const checked = outcomes[lesson.id] ?? [];

  const goStep = (n: number) => {
    setPlaying(false);
    setStep(Math.max(0, Math.min(n, lesson.steps.length - 1)));
  };

  const handleNext = () => {
    if (step < lesson.steps.length - 1) {
      setPlaying(false);
      setStep(step + 1);
    } else {
      if (next) onNavigate(next.lesson.id);
    }
  };

  return (
    <>
      <main className="center-col">
        <article className="panel lesson-card" data-tone={module.tone}>
          <div className="crumb">
            <span className="c-dot" />
            <span>{module.num}. {module.title}</span>
            <span className="sep">/</span>
            <span>Pelajaran {moduleLessonIndex + 1} dari {module.lessons.length}</span>
          </div>

          <div className="lesson-title-row">
            <div>
              <h1 className="lesson-title">{lesson.title}</h1>
              <p className="lesson-sub">{lesson.subtitle}</p>
              <div className="lesson-pills">
                <span className="pill"><Clock size={10} /> {lesson.minutes} menit</span>
                <span className="pill level">{lesson.level}</span>
                <span className="pill"><Layers size={10} /> {lesson.steps.length} langkah</span>
                <span className="pill tone">{module.num} · {module.title}</span>
              </div>
            </div>
            <div className="lesson-tools">
              <button className="tool-btn" onClick={() => { setStep(0); setPlaying(false); }} title="Kembali ke langkah pertama">
                <RotateCcw size={12} /> Replay
              </button>
              <button
                className={`tool-btn ${playing ? 'playing' : ''}`}
                onClick={() => {
                  setPlaying((p) => !p);
                  if (step === lesson.steps.length - 1) setStep(0);
                }}
                title={playing ? 'Jeda animasi' : 'Putar langkah otomatis'}
              >
                {playing ? <Pause size={12} /> : <Play size={12} />} {playing ? 'Pause' : 'Putar'}
              </button>
            </div>
          </div>

          <div className="stat-row">
            {lesson.stats.map((s) => (
              <div className="stat-chip" key={`${s.value}-${s.label}`}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <div className="stage-shell" ref={stageRef}>
            <div className="stage-top">
              <span className="live"><span className="live-dot" /> Visualisasi interaktif</span>
              <span>Langkah {step + 1} / {lesson.steps.length}</span>
            </div>
            <div className="stage-scroll">
              <div className="stage">
                <div className="stage-canvas" key={`${lesson.id}-${step}`}>
                  <Diagram visual={lesson.visual} step={step} />
                </div>
              </div>
            </div>
            <div className="stage-legend">
              {lesson.legend?.map((l) => (
                <span className="lg" key={l.label}>
                  <span className="sw" style={{ color: l.color, background: l.color }} />
                  {l.label}
                </span>
              ))}
              {!lesson.legend && (
                <span className="lg">
                  <span className="sw" style={{ color: 'var(--tone)', background: 'var(--tone)' }} />
                  langkah aktif
                </span>
              )}
              <span className="note">{lesson.visualNote}</span>
              <span className="mobile-hint">geser diagram →</span>
            </div>
          </div>

          <div className="stepper" data-tone={module.tone}>
            <div className="stepper-head">
              <span>Di pelajaran ini</span>
              <span>Langkah {step + 1} dari {lesson.steps.length}</span>
            </div>
            <div className="stepper-rail">
              {lesson.steps.map((s, i) => (
                <button
                  key={s.label}
                  className={`step-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}
                  onClick={() => goStep(i)}
                  title={s.title}
                  aria-current={i === step ? 'step' : undefined}
                >
                  <span className="step-dot">{i < step ? '✓' : i + 1}</span>
                  <span className="step-label">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </article>
      </main>

      <aside className="right-rail">
        <StepPanel
          lesson={lesson}
          module={module}
          step={step}
          completed={isComplete}
          nextLesson={next}
          onPrev={() => goStep(step - 1)}
          onNext={handleNext}
          onStep={goStep}
        />
        <Outcomes lesson={lesson} module={module} checked={checked} onToggle={(i) => onToggleOutcome(lesson.id, i)} />
      </aside>
    </>
  );
}
