import { ArrowLeft, ArrowRight, Check, Lightbulb, Sparkles } from 'lucide-react';
import type { FlatLesson, Lesson, Module } from '../data/course';

type StepPanelProps = {
  lesson: Lesson;
  module: Module;
  step: number;
  completed: boolean;
  nextLesson: FlatLesson | null;
  onPrev: () => void;
  onNext: () => void;
  onStep: (n: number) => void;
};

export function StepPanel({ lesson, module, step, completed, nextLesson, onPrev, onNext, onStep }: StepPanelProps) {
  const current = lesson.steps[step] ?? lesson.steps[0];
  const last = step === lesson.steps.length - 1;

  return (
    <section className="panel step-panel" data-tone={module.tone}>
      <div className="step-head">
        <span className="step-kicker">Langkah {step + 1} / {lesson.steps.length}</span>
        <span className="step-tag">{module.title}</span>
      </div>

      <div className="step-scroll" key={`${lesson.id}-${step}`}>
        <h2 className="step-title">{current.title}</h2>
        <div className="step-body">
          {current.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {current.key && (
          <div className="key-idea">
            <div className="ki-top"><Lightbulb size={11} /> Ide kunci</div>
            <p>{current.key}</p>
          </div>
        )}

        {current.bullets && (
          <ul className="step-bullets">
            {current.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        )}

        {current.note && <div className="step-note">{current.note}</div>}
      </div>

      <div className="step-nav">
        <button className="btn ghost" onClick={onPrev} disabled={step === 0} aria-label="Langkah sebelumnya">
          <ArrowLeft size={13} /> Back
        </button>
        <button
          className={`btn primary ${last && completed ? 'complete' : ''}`}
          onClick={() => {
            if (last && completed) {
              onNext();
            } else if (last) {
              onNext();
            } else {
              onStep(step + 1);
            }
          }}
        >
          {last ? (
            <>
              {nextLesson ? 'Pelajaran berikutnya' : 'Selesai'} <ArrowRight size={13} className="arrow" />
            </>
          ) : (
            <>
              Next: {lesson.steps[step + 1].label} <ArrowRight size={13} className="arrow" />
            </>
          )}
          {last && completed && <Check size={13} />}
        </button>
      </div>
    </section>
  );
}

type OutcomesProps = {
  lesson: Lesson;
  module: Module;
  checked: number[];
  onToggle: (i: number) => void;
};

export function Outcomes({ lesson, module, checked, onToggle }: OutcomesProps) {
  return (
    <section className="panel outcomes" data-tone={module.tone}>
      <div className="outcomes-title">
        <Sparkles size={12} /> Yang akan kamu pelajari
      </div>
      {lesson.outcomes.map((o, i) => {
        const isChecked = checked.includes(i);
        return (
          <button
            key={o}
            className={`outcome-item ${isChecked ? 'checked' : ''}`}
            onClick={() => onToggle(i)}
            aria-pressed={isChecked}
          >
            <span className="outcome-box">
              {isChecked && (
                <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M1.5 5.2l2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span>{o}</span>
          </button>
        );
      })}
      <div className="rail-note" style={{ padding: '9px 0 0' }}>
        Sumber: <b>Skenario Pembangunan Testbed APT</b> · 29 Okt 2026
      </div>
    </section>
  );
}
