import { useCallback, useEffect, useState } from 'react';
import { getLesson } from './data/course';
import { useLessonRoute, useStored } from './lib/hooks';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { LessonPage } from './components/LessonPage';

export default function App() {
  const { lessonId, navigate } = useLessonRoute();
  const current = getLesson(lessonId);
  const [theme, setTheme] = useStored<'light' | 'dark'>(
    'apt:theme',
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  );
  const [completed, setCompleted] = useStored<string[]>('apt:completed', []);
  const [outcomes, setOutcomes] = useStored<Record<string, number[]>>('apt:outcomes', {});
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#16140f' : '#f4ebe0');
  }, [theme]);

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get('theme');
    if (forced === 'dark' || forced === 'light') setTheme(forced);
  }, [setTheme]);

  useEffect(() => {
    setDrawer(false);
  }, [lessonId]);

  useEffect(() => {
    document.title = `${current.lesson.title} — Testbed APT`;
  }, [current.lesson.title]);

  const onComplete = useCallback(
    (id: string) => {
      setCompleted((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [setCompleted],
  );

  const onToggleOutcome = useCallback(
    (id: string, index: number) => {
      setOutcomes((prev) => {
        const list = prev[id] ?? [];
        return { ...prev, [id]: list.includes(index) ? list.filter((n) => n !== index) : [...list, index] };
      });
    },
    [setOutcomes],
  );

  const go = (id: string) => {
    navigate(id);
    setDrawer(false);
  };

  return (
    <>
      <TopBar
        current={current}
        theme={theme}
        onTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onNavigate={go}
        onMenu={() => setDrawer(true)}
      />

      <div className="app">
        <aside className="left-rail panel">
          <Sidebar current={current} completed={completed} onNavigate={go} />
        </aside>

        <LessonPage
          key={lessonId}
          lessonId={lessonId}
          completed={completed}
          outcomes={outcomes}
          onComplete={onComplete}
          onToggleOutcome={onToggleOutcome}
          onNavigate={go}
        />
      </div>

      {drawer && (
        <>
          <div className="drawer-overlay" onClick={() => setDrawer(false)} />
          <aside className="drawer">
            <div className="left-rail panel">
              <Sidebar current={current} completed={completed} onNavigate={go} onClose={() => setDrawer(false)} />
            </div>
          </aside>
        </>
      )}

      <footer className="site-foot">
        <span>
          <b>Testbed APT</b> — kursus interaktif dari dokumen <i>Skenario Pembangunan Testbed APT</i> (29 Okt 2026).
        </span>
        <a href="./Skenario-Pembangunan-Testbed-APT.docx" download>Unduh dokumen sumber ↓</a>
      </footer>
    </>
  );
}
