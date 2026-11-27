import { useEffect, useState } from 'react';
import { BookOpen, ChevronRight, X } from 'lucide-react';
import { MODULES, moduleProgress, type FlatLesson } from '../data/course';

type Props = {
  current: FlatLesson;
  completed: string[];
  onNavigate: (id: string) => void;
  onClose?: () => void;
};

export function Sidebar({ current, completed, onNavigate, onClose }: Props) {
  const [open, setOpen] = useState<string[]>([current.module.id]);

  useEffect(() => {
    setOpen((prev) => (prev.includes(current.module.id) ? prev : [...prev, current.module.id]));
  }, [current.module.id]);

  const toggle = (id: string) => {
    setOpen((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));
  };

  const done = completed.length;
  const totalLessons = MODULES.reduce((n, m) => n + m.lessons.length, 0);

  return (
    <>
      <div className="side-head">
        <span className="kicker">
          <BookOpen size={12} /> Course
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="count">{totalLessons} pelajaran</span>
          {onClose && (
            <button className="icon-btn" onClick={onClose} aria-label="Tutup daftar pelajaran" style={{ width: 26, height: 26 }}>
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="side-scroll">
        {MODULES.map((m) => {
          const isOpen = open.includes(m.id);
          const prog = moduleProgress(m, completed);
          return (
            <div className="side-module" key={m.id} data-tone={m.tone}>
              <button
                className={`module-btn ${isOpen ? 'open' : ''}`}
                onClick={() => toggle(m.id)}
                aria-expanded={isOpen}
              >
                <span className="module-glyph">{m.num}</span>
                <span className="m-title">{m.title}</span>
                <span className="m-prog">{prog}/{m.lessons.length}</span>
                <ChevronRight size={12} className="chev" />
              </button>
              {isOpen && (
                <div className="lesson-list">
                  {m.lessons.map((lesson) => {
                    const active = lesson.id === current.lesson.id;
                    const isDone = completed.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        className={`lesson-btn ${active ? 'active' : ''} ${isDone ? 'complete' : ''}`}
                        onClick={() => {
                          onNavigate(lesson.id);
                          onClose?.();
                        }}
                      >
                        <span className="l-dot" />
                        <span className="l-title">{lesson.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="side-foot">
        <div className="progress-top">
          <span>Progress</span>
          <span><b>{done}</b> / {totalLessons}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(done / totalLessons) * 100}%` }} />
        </div>
        <div className="rail-note" style={{ padding: '8px 0 0' }}>
          Progres tersimpan otomatis di browser.
        </div>
      </div>
    </>
  );
}
