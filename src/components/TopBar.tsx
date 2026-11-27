import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { FLAT_LESSONS, MODULES, QUICK_TABS, type FlatLesson } from '../data/course';

type Props = {
  current: FlatLesson;
  theme: 'light' | 'dark';
  onTheme: () => void;
  onNavigate: (id: string) => void;
  onMenu: () => void;
};

function activeTab(current: FlatLesson) {
  if (current.module.id === 'serangan') return 'Serangan';
  if (current.module.id === 'jadwal') return 'Jadwal';
  if (current.module.id === 'checklist') return 'Checklist';
  if (current.module.id === 'arsitektur') return 'Arsitektur';
  return 'Belajar';
}

function SearchBox({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, []);

  const q = query.trim().toLowerCase();
  const results = q.length < 2
    ? []
    : FLAT_LESSONS.filter(({ lesson, module }) => {
        const hay = [lesson.title, lesson.subtitle, module.title, ...lesson.outcomes, ...lesson.steps.map((s) => s.title)].join(' ').toLowerCase();
        return hay.includes(q);
      }).slice(0, 8);

  const pick = (id: string) => {
    onNavigate(id);
    setQuery('');
    setOpen(false);
    inputRef.current?.blur();
  };

  return (
    <div className="search-wrap" ref={wrapRef}>
      <div className="search-box">
        <Search size={13} strokeWidth={2.2} />
        <input
          ref={inputRef}
          value={query}
          placeholder="Cari pelajaran atau konsep…"
          aria-label="Cari pelajaran"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) pick(results[0].lesson.id);
          }}
        />
        <span className="search-kbd">/</span>
      </div>
      {open && q.length >= 2 && (
        <div className="search-pop">
          <div className="search-pop-label">{results.length > 0 ? `${results.length} hasil` : 'hasil'}</div>
          {results.length === 0 && <div className="search-empty">Tidak ada pelajaran yang cocok dengan “{query}”.</div>}
          {results.map(({ lesson, module }) => (
            <button key={lesson.id} className="search-item" onClick={() => pick(lesson.id)}>
              <span className="si-num">{module.num}</span>
              <span className="si-main">
                <span className="si-title">{lesson.title}</span>
                <span className="si-sub">{module.title} · {lesson.subtitle}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function TopBar({ current, theme, onTheme, onNavigate, onMenu }: Props) {
  const active = activeTab(current);
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Buka daftar pelajaran">
        <Menu size={16} />
      </button>
      <a
        className="brand"
        href="#/l/mengapa-testbed"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('mengapa-testbed');
        }}
      >
        <span className="brand-mark">
          <svg width="19" height="19" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 4l9 4v7.5c0 5.4-3.9 9.2-9 11.5-5.1-2.3-9-6.1-9-11.5V8l9-4z" fill="none" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="16" cy="13" r="2.1" fill="currentColor" />
            <circle cx="11" cy="20" r="2.1" fill="currentColor" />
            <circle cx="21" cy="20" r="2.1" fill="currentColor" />
            <path d="M16 15.1v2.2M14.4 15.8l-2.1 2.3M17.6 15.8l2.1 2.3" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
        <span className="brand-text">
          <b>Testbed APT</b>
          <span>kursus interaktif</span>
        </span>
      </a>

      <nav className="topnav" aria-label="Navigasi utama">
        {QUICK_TABS.map((tab) => (
          <button
            key={tab.label}
            className={active === tab.label ? 'active' : ''}
            onClick={() => onNavigate(tab.lessonId)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="top-spacer" />
      <SearchBox onNavigate={onNavigate} />
      <button className="icon-btn" onClick={onTheme} aria-label={theme === 'dark' ? 'Gunakan tema terang' : 'Gunakan tema gelap'} title="Ganti tema">
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
      </button>
      <span className="dg-chip" style={{ fontSize: 8, height: 33, display: 'none' }}>
        {MODULES.length} modul
      </span>
    </header>
  );
}

export function DrawerClose({ onClick }: { onClick: () => void }) {
  return (
    <button className="icon-btn drawer-close" onClick={onClick} aria-label="Tutup daftar pelajaran">
      <X size={16} />
    </button>
  );
}
