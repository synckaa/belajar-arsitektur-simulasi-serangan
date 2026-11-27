import { ATTACKS, TACTIC_COLORS } from '../data/attacks';
import { Edge, Tile } from '../components/DiagramKit';

export function ScenarioCards({ step }: { step: number }) {
  const scenarios = [
    { code: 'SA1', name: 'Lampiran berbahaya hingga eksfiltrasi', tests: 'Korelasi lintas host dan lintas sumber pada rantai lengkap', platform: 'Windows', runs: '8 langkah', x: 40, y: 70, n: 1 },
    { code: 'SA2', name: 'Eksploitasi web, shell, SSH ke internal', tests: 'Korelasi dari DMZ ke internal; mirip CADETS', platform: 'Linux', runs: '6 langkah', x: 341, y: 70, n: 2 },
    { code: 'SA3', name: 'Akun valid, scheduled task, C2 kecil', tests: 'Serangan senyap tanpa malware yang jelas', platform: 'Windows', runs: '5 langkah', x: 642, y: 70, n: 3 },
    { code: 'SA4', name: 'SA1 bertahap selama tiga hari', tests: 'Korelasi jarak waktu panjang dan keterdinian', platform: 'Windows', runs: 'jeda panjang', x: 190, y: 276, n: 4 },
    { code: 'SA5', name: 'Aktivitas sah disisipi langkah SA1', tests: 'Ketahanan false positive dan ketepatan penjelasan', platform: 'Windows', runs: 'noise', x: 491, y: 276, n: 4 },
  ];

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.6%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Skenario serangan</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Lima instrumen, lima kemampuan yang diuji</div>
        </div>
        <div className="dg-chip">2–3 pengulangan · variasi waktu</div>
      </div>

      {scenarios.map((s) => {
        const on = step === 0 || step === s.n;
        return (
          <Tile key={s.code} x={s.x} y={s.y} w={278} h={178} on={on && step !== 0} dim={step !== 0 && !on}>
            <div className="dg-between">
              <span className="dg-big" style={{ fontSize: '1.8em' }}>{s.code}</span>
              <span className={`dg-chip ${s.platform === 'Linux' ? 'tone' : ''}`} style={{ fontSize: '0.5em' }}>{s.platform}</span>
            </div>
            <div style={{ fontSize: '0.72em', fontWeight: 700, lineHeight: 1.35, marginTop: '0.2em', minHeight: '2.7em' }}>{s.name}</div>
            <div className="dg-mono" style={{ fontSize: '0.54em', marginTop: '0.25em' }}>{s.tests}</div>
            <div style={{ display: 'flex', gap: '0.3em', marginTop: '0.4em' }}>
              <span className="dg-chip" style={{ fontSize: '0.48em' }}>{s.runs}</span>
              <span className="dg-chip" style={{ fontSize: '0.48em' }}>CALDERA / Atomic</span>
            </div>
          </Tile>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: '4.6%',
          top: '84.5%',
          width: '91%',
          border: `1px solid ${step === 5 ? 'var(--tone)' : 'var(--line)'}`,
          background: step === 5 ? 'var(--tone-soft)' : 'var(--paper-2)',
          borderRadius: '0.5em',
          padding: '0.55em 0.8em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.6em',
          transition: '0.3s ease',
        }}
      >
        <span className="dg-kicker">Yang diuji bersama</span>
        <div style={{ display: 'flex', gap: '0.35em', flexWrap: 'wrap' }}>
          {['korelasi lintas host', 'korelasi lintas segmen', 'deteksi senyap', 'jarak waktu panjang', 'false positive', 'kesetiaan penjelasan'].map((t) => (
            <span key={t} className="dg-chip" style={{ fontSize: '0.48em' }}>{t}</span>
          ))}
        </div>
        <span className="dg-chip dark" style={{ fontSize: '0.5em' }}>leave-one-scenario-out</span>
      </div>

      <div className="dg-caption" style={{ bottom: '1%' }}>
        Setiap langkah dipetakan ke teknik ATT&CK dan dijalankan dengan CALDERA atau Atomic Red Team.
      </div>
    </div>
  );
}

const HOST_POS: Record<string, { x: number; y: number; role: string; seg: string }> = {
  WS01: { x: 492, y: 130, role: 'Windows 11', seg: 'internal' },
  WS02: { x: 648, y: 130, role: 'Windows 10', seg: 'internal' },
  DC01: { x: 804, y: 130, role: 'Server 2022', seg: 'internal' },
  FS01: { x: 492, y: 264, role: 'Ubuntu 22.04', seg: 'internal' },
  WEB01: { x: 648, y: 264, role: 'Ubuntu 22.04', seg: 'DMZ' },
  ATK01: { x: 804, y: 264, role: 'Kali Linux', seg: 'penyerang' },
};

export function AttackChain({ scenario, step }: { scenario: 'SA1' | 'SA2' | 'SA3'; step: number }) {
  const attack = ATTACKS[scenario];
  const steps = attack.steps;
  const active = steps[step];
  const rowH = 380 / steps.length;
  const activeHosts = new Set<string>();
  if (active) {
    activeHosts.add(active.from);
    activeHosts.add(active.to);
    if (scenario === 'SA1' && active.n === 6) activeHosts.add('DC01');
  }
  const hostBox = (name: string) => {
    const h = HOST_POS[name];
    if (!h) return null;
    const isOn = activeHosts.has(name);
    return (
      <Tile key={name} x={h.x} y={h.y} w={132} h={76} on={isOn} dim={!isOn && step > 0}>
        <div className="dg-between">
          <span className="dg-title" style={{ fontSize: '0.72em' }}>{name}</span>
          <span style={{ width: '0.4em', height: '0.4em', borderRadius: '50%', background: h.seg === 'penyerang' ? 'var(--red-2)' : h.seg === 'DMZ' ? 'var(--blue-2)' : 'var(--green-3)' }} />
        </div>
        <div className="dg-mono" style={{ fontSize: '0.46em' }}>{h.role}</div>
        <div className="dg-mono" style={{ fontSize: '0.44em', color: 'var(--muted-2)' }}>{h.seg}</div>
      </Tile>
    );
  };

  const centers = (name: string) => {
    const h = HOST_POS[name];
    return { cx: h.x + 66, cy: h.y + 38 };
  };

  const pathFor = (from: string, to: string) => {
    if (from === to) return null;
    const a = centers(from);
    const b = centers(to);
    if (Math.abs(a.cy - b.cy) < 20) {
      const mid = (a.cx + b.cx) / 2;
      return `M ${a.cx} ${a.cy} C ${mid} ${a.cy - 26}, ${mid} ${b.cy - 26}, ${b.cx} ${b.cy}`;
    }
    return `M ${a.cx} ${a.cy} C ${a.cx} ${(a.cy + b.cy) / 2}, ${b.cx} ${(a.cy + b.cy) / 2}, ${b.cx} ${b.cy}`;
  };

  const edges: { from: string; to: string; hot: boolean; n: number }[] = [];
  for (let i = 0; i <= step; i++) {
    const s = steps[i];
    if (!s) continue;
    if (s.from && s.to && s.from !== s.to) {
      edges.push({ from: s.from, to: s.to, hot: i === step, n: s.n });
      if (scenario === 'SA1' && s.n === 6) edges.push({ from: 'WS01', to: 'DC01', hot: i === step, n: 6 });
    }
  }

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '3%', top: '3.4%', width: '92%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">{scenario} · rantai eksekusi</div>
          <div className="dg-title" style={{ fontSize: '1em' }}>{attack.name}</div>
        </div>
        <div className="dg-chip tone">{attack.platform} · {attack.source}</div>
      </div>

      <div style={{ position: 'absolute', left: '3%', top: '12%', width: '43.5%' }}>
        {steps.map((s, i) => {
          const isActive = i === step;
          const isDone = i < step;
          return (
            <div
              key={s.n}
              style={{
                height: `${rowH / 5.6}%`,
                minHeight: '2.1em',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45em',
                padding: '0.16em 0.45em',
                marginBottom: '0.12em',
                border: `1px solid ${isActive ? 'var(--tone)' : 'var(--line)'}`,
                borderRadius: '0.4em',
                background: isActive ? 'var(--tone-soft)' : isDone ? 'color-mix(in srgb, var(--green) 26%, var(--sheet))' : 'var(--sheet)',
                opacity: i > step && step > 0 ? 0.42 : 1,
                transition: '0.3s ease',
              }}
            >
              <span className={`dg-num ${isActive ? 'on' : isDone ? 'done' : ''}`} style={{ width: '1.45em', height: '1.45em' }}>{s.n}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: '0.3em', alignItems: 'center' }}>
                  <span style={{ width: '0.32em', height: '0.32em', borderRadius: '50%', background: TACTIC_COLORS[s.tactic] ?? 'var(--muted)' }} />
                  <span className="dg-mono" style={{ fontSize: '0.46em', color: 'var(--muted)' }}>{s.tactic}</span>
                </div>
                <div style={{ fontSize: '0.58em', fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {s.technique} · {s.name}
                </div>
              </div>
              <span className="dg-chip" style={{ fontSize: '0.42em' }}>{s.host}</span>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', left: '49.5%', top: '6%', width: '47%' }}>
        <div className="dg-kicker">Jejak pada topologi</div>
        <div className="dg-title" style={{ fontSize: '0.9em', marginTop: '0.12em' }}>
          {active ? `${active.technique} · ${active.name}` : 'Pilih langkah'}
        </div>
      </div>

      {Object.keys(HOST_POS).map((name) => hostBox(name))}

      <div className="dg-tag" style={{ left: '50.5%', top: '21.8%', fontSize: '0.42em' }}>internal</div>
      <div className="dg-tag" style={{ left: '66.8%', top: '45.8%', fontSize: '0.42em' }}>DMZ</div>
      <div className="dg-tag" style={{ left: '83%', top: '45.8%', fontSize: '0.42em' }}>penyerang</div>

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="chain-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        {edges.map((e, i) => {
          const d = pathFor(e.from, e.to);
          if (!d) return null;
          return <path key={i} d={d} className={e.hot ? 'flow hot' : 'ghost'} markerEnd={e.hot ? 'url(#chain-arrow)' : undefined} stroke={e.hot ? 'var(--tone)' : 'var(--green-3)'} />;
        })}
        {active && active.from === active.to && (() => {
          const c = centers(active.to);
          return <circle cx={c.cx} cy={c.cy} r={54} fill="none" stroke="var(--tone)" strokeWidth="1.5" strokeDasharray="3 4" />;
        })()}
      </svg>

      <div
        style={{
          position: 'absolute',
          left: '49.5%',
          top: '68%',
          width: '47%',
          border: '1px solid var(--line)',
          borderRadius: '0.5em',
          background: 'var(--paper-2)',
          padding: '0.5em 0.65em',
          minHeight: '9.5em',
        }}
      >
        {active ? (
          <>
            <div className="dg-between">
              <span className="dg-chip" style={{ fontSize: '0.48em', background: TACTIC_COLORS[active.tactic], color: '#1d1b18', borderColor: TACTIC_COLORS[active.tactic] }}>{active.tactic}</span>
              <span className="dg-mono" style={{ fontSize: '0.46em' }}>langkah {active.n} / {steps.length}</span>
            </div>
            <div style={{ fontSize: '0.64em', lineHeight: 1.5, marginTop: '0.35em' }}>{active.detail}</div>
            <div className="dg-mono" style={{ fontSize: '0.45em', marginTop: '0.3em' }}>Host: {active.host} · {active.technique}</div>
          </>
        ) : (
          <div className="dg-mono">Pilih langkah untuk melihat detail.</div>
        )}
      </div>

      <div className="dg-caption" style={{ bottom: '0.8%' }}>
        Label diambil dari laporan operasi CALDERA / log eksekusi Atomic, bukan anotasi manual.
      </div>
    </div>
  );
}

export function VariantsBoard({ step }: { step: number }) {
  const sa4Active = step <= 2 || step === 5;
  const sa5Active = step >= 3;
  const gap = step === 2;

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.4%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Dua ujian tambahan</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Waktu diregangkan, noise dimasukkan</div>
        </div>
        <div className="dg-chip">SA4 · SA5</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '4.5%',
          top: '13%',
          width: '91%',
          height: '40%',
          border: `1px solid ${sa4Active ? 'var(--tone)' : 'var(--line)'}`,
          borderRadius: '0.6em',
          background: sa4Active ? 'color-mix(in srgb, var(--tone-soft) 55%, var(--sheet))' : 'var(--sheet)',
          opacity: sa4Active ? 1 : 0.35,
          transition: '0.3s ease',
        }}
      >
        <div className="dg-between" style={{ padding: '0.55em 0.7em 0' }}>
          <div className="dg-title" style={{ fontSize: '0.82em' }}>SA4 · satu rantai, tiga hari</div>
          <span className="dg-chip" style={{ fontSize: '0.48em' }}>jarak waktu panjang</span>
        </div>

        <div style={{ position: 'absolute', left: '7%', right: '5%', top: '52%', height: 1, background: 'var(--line-strong)' }} />

        {[
          { day: 'Hari 1', x: 110, steps: [1, 2, 3, 4], phase: 'phishing → discovery' },
          { day: 'Hari 2', x: 430, steps: [5, 6], phase: 'credential → lateral' },
          { day: 'Hari 3', x: 720, steps: [7, 8], phase: 'collection → eksfiltrasi' },
        ].map((d, di) => (
          <div key={d.day}>
            <div className="dg-mono" style={{ position: 'absolute', left: `${(d.x / 960) * 100}%`, top: '20%', fontSize: '0.6em', fontWeight: 800 }}>
              {d.day}
            </div>
            {d.steps.map((n, si) => (
              <div
                key={n}
                style={{
                  position: 'absolute',
                  left: `${((d.x + si * 46 - 12) / 960) * 100}%`,
                  top: '43%',
                  width: '1.9em',
                  height: '1.9em',
                  borderRadius: '50%',
                  border: `1px solid ${step >= 1 ? 'var(--tone)' : 'var(--line-strong)'}`,
                  background: step >= 1 ? 'var(--tone-soft)' : 'var(--sheet)',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.55em',
                  fontWeight: 800,
                  color: 'var(--tone-ink)',
                }}
              >
                {n}
              </div>
            ))}
            <div
              className="dg-mono"
              style={{
                position: 'absolute',
                left: `${(d.x / 960) * 100}%`,
                top: '66%',
                fontSize: '0.5em',
                opacity: step >= 1 ? 0.9 : 0.35,
              }}
            >
              {d.phase}
            </div>
          </div>
        ))}

        {gap && (
          <>
            <div className="dg-tag" style={{ left: '32%', top: '78%', color: 'var(--tone-ink)', borderColor: 'var(--tone-line)', background: 'var(--tone-soft)' }}>
              jeda panjang
            </div>
            <div className="dg-tag" style={{ left: '62.5%', top: '78%', color: 'var(--tone-ink)', borderColor: 'var(--tone-line)', background: 'var(--tone-soft)' }}>
              jeda panjang
            </div>
            <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 315 268 L 420 268" className="flow hot" />
              <path d="M 515 268 L 705 268" className="flow hot" />
            </svg>
          </>
        )}
      </div>

      <div
        style={{
          position: 'absolute',
          left: '4.5%',
          top: '56%',
          width: '91%',
          height: '38%',
          border: `1px solid ${sa5Active ? 'var(--tone)' : 'var(--line)'}`,
          borderRadius: '0.6em',
          background: sa5Active ? 'color-mix(in srgb, var(--tone-soft) 55%, var(--sheet))' : 'var(--sheet)',
          opacity: sa5Active ? 1 : 0.35,
          transition: '0.3s ease',
        }}
      >
        <div className="dg-between" style={{ padding: '0.55em 0.7em 0' }}>
          <div className="dg-title" style={{ fontSize: '0.82em' }}>SA5 · aktivitas sah + sebagian SA1</div>
          <span className="dg-chip" style={{ fontSize: '0.48em' }}>false positive</span>
        </div>

        <div style={{ position: 'absolute', left: '6%', right: '5%', top: '46%', borderTop: '1px solid var(--line-strong)' }} />
        <div style={{ position: 'absolute', left: '6%', right: '5%', top: '78%', borderTop: '1px dashed var(--line-strong)' }} />
        <span className="dg-mono" style={{ position: 'absolute', left: '2.8%', top: '40%', fontSize: '0.5em', fontWeight: 700 }}>sah</span>
        <span className="dg-mono" style={{ position: 'absolute', left: '2.5%', top: '72%', fontSize: '0.5em', fontWeight: 700, color: 'var(--red-2)' }}>SA1</span>

        {[
          { x: 8, label: 'PowerShell admin' },
          { x: 30, label: 'RDP admin' },
          { x: 54, label: 'SMB backup' },
          { x: 78, label: 'pembaruan' },
        ].map((e) => (
          <div key={e.label} style={{ position: 'absolute', left: `${e.x + 4}%`, top: '31%', transform: 'translateX(-50%)' }}>
            <div style={{ width: '0.62em', height: '0.62em', borderRadius: '50%', background: 'var(--green-3)', border: '1px solid var(--paper)' }} />
            <div className="dg-mono" style={{ fontSize: '0.44em', marginTop: '0.18em', whiteSpace: 'nowrap' }}>{e.label}</div>
          </div>
        ))}
        {[
          { x: 22, label: 'phishing' },
          { x: 44, label: 'lateral' },
          { x: 68, label: 'collection' },
        ].map((e) => (
          <div key={e.label} style={{ position: 'absolute', left: `${e.x + 4}%`, top: '63%', transform: 'translateX(-50%)' }}>
            <div style={{ width: '0.62em', height: '0.62em', borderRadius: '50%', background: 'var(--red-2)', border: '1px solid var(--paper)' }} />
            <div className="dg-mono" style={{ fontSize: '0.44em', marginTop: '0.18em', whiteSpace: 'nowrap' }}>{e.label}</div>
          </div>
        ))}

        {step === 5 && (
          <div
            style={{
              position: 'absolute',
              left: '42%',
              top: '8%',
              border: '1px solid var(--tone-line)',
              background: 'var(--ink)',
              color: 'var(--paper)',
              borderRadius: '0.3em',
              padding: '0.25em 0.5em',
              fontSize: '0.5em',
              fontWeight: 700,
            }}
          >
            deteksi + penjelasan harus menunjuk bukti yang tepat
          </div>
        )}
      </div>

      <div className="dg-caption" style={{ bottom: '0.7%' }}>
        SA4 menguji jendela korelasi. SA5 menguji apakah model bisa menahan diri saat sinyalnya bercampur.
      </div>
    </div>
  );
}
