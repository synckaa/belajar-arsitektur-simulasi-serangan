import React, { type CSSProperties, type ReactNode } from 'react';

export const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: `${(x / 960) * 100}%`,
  top: `${(y / 560) * 100}%`,
  width: `${(w / 960) * 100}%`,
  height: `${(h / 560) * 100}%`,
});

type TileProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  children: ReactNode;
  on?: boolean;
  dim?: boolean;
  faint?: boolean;
  ghost?: boolean;
  pop?: boolean;
  className?: string;
  style?: CSSProperties;
  title?: string;
  onClick?: () => void;
};

export function Tile({ x, y, w, h, children, on, dim, faint, ghost, pop, className = '', style, title, onClick }: TileProps) {
  const cls = ['tile', on && 'on', dim && 'dim', faint && 'faint', ghost && 'ghost', pop && 'pop', className]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      className={cls}
      style={{ ...box(x, y, w, h), ...style }}
      title={title}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
    >
      {children}
    </div>
  );
}

export function Svg({ children }: { children: ReactNode }) {
  return (
    <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
        <marker id="arrow-hot" className="hot-mark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
        <marker id="arrow-blue" className="blue-mark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
        <marker id="arrow-violet" className="violet-mark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

type EdgeProps = {
  d: string;
  hot?: boolean;
  ghost?: boolean;
  dashed?: boolean;
  slow?: boolean;
  tone?: 'ink' | 'blue' | 'violet' | 'danger';
  marker?: boolean;
};

export function Edge({ d, hot, ghost, dashed, slow, tone = 'ink', marker = true }: EdgeProps) {
  const markerId = tone === 'blue' ? 'arrow-blue' : tone === 'violet' ? 'arrow-violet' : hot ? 'arrow-hot' : 'arrow';
  const cls = [
    dashed || slow ? 'flow' : '',
    slow ? 'flow-slow' : '',
    hot ? 'hot' : '',
    ghost ? 'ghost' : '',
    tone === 'blue' ? 'logline' : tone === 'violet' ? 'mirror' : tone === 'danger' ? 'danger' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return <path d={d} className={cls} markerEnd={marker ? `url(#${markerId})` : undefined} />;
}

export function Label({ x, y, children, className = '' }: { x: number; y: number; children: ReactNode; className?: string }) {
  return (
    <div className={`dg-tag ${className}`} style={{ left: `${(x / 960) * 100}%`, top: `${(y / 560) * 100}%` }}>
      {children}
    </div>
  );
}

export function StageHeading({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <div style={{ position: 'absolute', left: '4.6%', top: '5.4%', width: '90%' }}>
      {kicker && <div className="dg-kicker">{kicker}</div>}
      <div className="dg-title" style={{ fontSize: '1.02em', marginTop: '0.15em' }}>
        {title}
      </div>
      {sub && <div className="dg-sub" style={{ marginTop: '0.2em' }}>{sub}</div>}
    </div>
  );
}

export function CountBar({
  value,
  max,
  tone,
  segments,
}: {
  value: number;
  max: number;
  tone?: string;
  segments?: { value: number; color: string; label?: string }[];
}) {
  if (segments) {
    return (
      <div style={{ display: 'flex', gap: 2, height: '0.5em', width: '100%' }}>
        {segments.map((s, i) => (
          <div
            key={i}
            style={{
              width: `${(s.value / max) * 100}%`,
              background: s.color,
              borderRadius: 2,
              border: '1px solid color-mix(in srgb, var(--ink) 15%, transparent)',
            }}
            title={s.label}
          />
        ))}
      </div>
    );
  }
  return (
    <div style={{ height: '0.5em', background: 'var(--paper-2)', border: '1px solid var(--line)', borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ width: `${(value / max) * 100}%`, height: '100%', background: tone ?? 'var(--tone, var(--ink))' }} />
    </div>
  );
}

export function MiniTag({ children, tone }: { children: ReactNode; tone?: boolean }) {
  return <span className={`dg-chip ${tone ? 'tone' : ''}`}>{children}</span>;
}

export function CodeLine({ k, v, comment }: { k?: string; v?: string; comment?: string }) {
  return (
    <div className="code-line">
      {comment ? (
        <span className="c">{comment}</span>
      ) : (
        <>
          <span className="k">"{k}"</span>
          <span className="c">: </span>
          <span className="s">"{v}"</span>
          <span className="c">,</span>
        </>
      )}
    </div>
  );
}

export function SelfNode({ x, y, active, label }: { x: number; y: number; active: boolean; label: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={34} className={`dg-node ${active ? 'on' : ''}`} />
      <text x={x} y={y + 3} textAnchor="middle" style={{ fontSize: 9, fontWeight: 700 }}>
        {label}
      </text>
      {active && <circle cx={x} cy={y} r={44} fill="none" stroke="var(--tone)" strokeWidth="1" strokeDasharray="3 4" />}
    </g>
  );
}

export function useStepFlag(step: number, at: number) {
  return step >= at;
}

export function ArrowBadge({ text }: { text: string }) {
  return (
    <span
      style={{
        display: 'inline-grid',
        placeItems: 'center',
        minWidth: '1.8em',
        height: '1.8em',
        padding: '0 0.35em',
        borderRadius: '99px',
        background: 'var(--tone, var(--ink))',
        color: 'var(--paper)',
        fontSize: '0.62em',
        fontWeight: 800,
      }}
    >
      {text}
    </span>
  );
}
