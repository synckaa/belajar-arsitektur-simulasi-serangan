import { Edge, Label, Tile } from '../components/DiagramKit';

export function DarpaGap({ step }: { step: number }) {
  const leftOn = step === 1 || step === 0;
  const rightOn = step >= 4 || step === 0;
  const networkGap = step === 2;
  const labelGap = step === 3;

  const Row = ({
    title,
    ok,
    hot,
    note,
  }: {
    title: string;
    ok: boolean;
    hot?: boolean;
    note?: string;
  }) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.55em',
        padding: '0.52em 0.15em',
        borderBottom: '1px dashed var(--line)',
        opacity: hot ? 1 : 0.8,
      }}
    >
      <span
        style={{
          width: '1.4em',
          height: '1.4em',
          display: 'grid',
          placeItems: 'center',
          borderRadius: '0.3em',
          border: `1px solid ${ok ? 'var(--green-3)' : 'var(--red-2)'}`,
          background: ok ? 'var(--green)' : 'color-mix(in srgb, var(--red-2) 15%, var(--sheet))',
          color: ok ? '#2f5526' : 'var(--red-2)',
          fontSize: '0.75em',
          fontWeight: 800,
          flex: '0 0 auto',
        }}
      >
        {ok ? '✓' : '✕'}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.76em', fontWeight: hot ? 800 : 600, color: hot ? 'var(--tone-ink)' : 'var(--ink)' }}>{title}</div>
        {note && <div className="dg-mono" style={{ fontSize: '0.58em' }}>{note}</div>}
      </div>
    </div>
  );

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '4.2%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Posisi testbed</div>
          <div className="dg-title" style={{ fontSize: '1.05em' }}>Dua dataset, dua jenis bukti</div>
        </div>
        <div className="dg-chip">Bab III · rencana cadangan</div>
      </div>

      <Tile x={48} y={82} w={390} h={318} on={leftOn} dim={step === 4} faint={step === 2 || step === 3}>
        <div className="dg-between" style={{ marginBottom: '0.4em' }}>
          <div>
            <div className="dg-kicker">Dataset utama</div>
            <div className="dg-title" style={{ fontSize: '1em' }}>DARPA TC E3 + OpTC</div>
          </div>
          <span className="dg-chip">skala besar</span>
        </div>
        <Row title="Rekaman aktivitas host" ok note="proses, berkas, registry, soket" />
        <Row
          title="Sensor jaringan terpisah"
          ok={false}
          hot={networkGap}
          note={networkGap ? 'direkam di sisi host — bukan sensor terpisah' : 'tidak tersedia sebagai sensor mandiri'}
        />
        <Row
          title="Label taktik per event"
          ok={false}
          hot={labelGap}
          note={labelGap ? 'tidak ada label tingkat tahap' : 'anotasi tidak dirancang untuk itu'}
        />
        <Row title="Waktu serangan diketahui pasti" ok={false} note="waktu serangan tidak presisi" />
      </Tile>

      <div
        style={{
          position: 'absolute',
          left: '46.6%',
          top: '36%',
          width: '6.6%',
          aspectRatio: '1',
          borderRadius: '50%',
          border: '1px solid var(--line-strong)',
          background: 'var(--sheet)',
          display: 'grid',
          placeItems: 'center',
          fontSize: '0.72em',
          fontWeight: 800,
          color: 'var(--muted)',
          zIndex: 2,
        }}
      >
        VS
      </div>

      <Tile x={522} y={82} w={390} h={318} on={step >= 4} dim={step > 0 && step < 4} pop={step === 4} className={step >= 4 ? 'pulse-ring' : ''}>
        <div className="dg-between" style={{ marginBottom: '0.4em' }}>
          <div>
            <div className="dg-kicker">Validasi tambahan</div>
            <div className="dg-title" style={{ fontSize: '1em' }}>Testbed APT</div>
          </div>
          <span className="dg-chip tone">8 VM · 10 minggu</span>
        </div>
        <Row title="Rekaman aktivitas host" ok note="Sysmon + auditd" />
        <Row title="Sensor jaringan terpisah" ok hot={step === 2} note="Zeek + Suricata via port mirror" />
        <Row title="Label taktik per event" ok hot={step === 3} note="dari laporan eksekusi CALDERA / Atomic" />
        <Row title="Waktu serangan diketahui pasti" ok note="waktu, host, dan teknik tercatat otomatis" />
      </Tile>

      <div style={{ position: 'absolute', left: '4.6%', top: '73.5%', width: '91%' }}>
        <div className="dg-kicker" style={{ marginBottom: '0.35em' }}>Tiga kegunaan dalam disertasi</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6em' }}>
          {[
            ['RQ1', 'Korelasi lintas sumber dengan sensor jaringan terpisah', 'host ↔ network'],
            ['RQ2', 'Keterdinian deteksi dengan waktu serangan pasti', 'kapan terdeteksi'],
            ['RQ3 · RQ4', 'Kesetiaan penjelasan terhadap label tingkat event', 'bukti mana yang dipakai'],
          ].map(([code, text, sub], i) => (
            <div
              key={code}
              className="tile"
              style={{
                position: 'relative',
                opacity: step === 5 ? 1 : 0.45,
                borderColor: step === 5 ? 'var(--tone)' : 'var(--line-strong)',
                background: step === 5 ? 'var(--tone-soft)' : 'var(--sheet)',
                transitionDelay: `${i * 60}ms`,
                minHeight: '4.6em',
              }}
            >
              <div className="dg-between">
                <span className="dg-chip dark">{code}</span>
                <span className="dg-mono" style={{ fontSize: '0.55em' }}>{sub}</span>
              </div>
              <div style={{ fontSize: '0.7em', fontWeight: 600, marginTop: '0.35em', lineHeight: 1.35 }}>{text}</div>
            </div>
          ))}
        </div>
      </div>

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        {step === 5 && (
          <>
            <path d="M 700 400 C 700 430, 640 420, 620 455" className="flow hot" markerEnd="url(#dg-arrow)" />
            <path d="M 700 400 C 700 430, 560 430, 500 455" className="flow hot" markerEnd="url(#dg-arrow)" />
            <path d="M 700 400 C 700 440, 760 430, 800 455" className="flow hot" markerEnd="url(#dg-arrow)" />
          </>
        )}
      </svg>
    </div>
  );
}

export function ScopeBoard({ step }: { step: number }) {
  const on = (n: number) => step === n || step === 0;
  const tiles = [
    { x: 50, y: 76, w: 250, h: 130, n: 1, kicker: 'Skala', big: '8 VM', sub: 'satu server fisik · seluruhnya virtual', chips: ['4 segmen', '28 vCPU', '88 GB'] },
    { x: 660, y: 76, w: 250, h: 130, n: 2, kicker: 'Periode normal', big: '14 hari', sub: 'berturut-turut, tidak dapat dipersingkat', chips: ['data latih', 'pola mingguan'] },
    { x: 50, y: 214, w: 250, h: 130, n: 3, kicker: 'Serangan', big: '5 × 2–3', sub: 'skenario dengan variasi hari, jam, dan jeda', chips: ['SA1–SA5', 'leave-one-out'] },
    { x: 660, y: 214, w: 250, h: 130, n: 4, kicker: 'Platform', big: 'Win + Linux', sub: 'Windows AD dan Ubuntu Server 22.04', chips: ['Sysmon', 'auditd'] },
    { x: 50, y: 352, w: 250, h: 130, n: 4, kicker: 'Emulasi', big: 'CALDERA', sub: 'MITRE CALDERA dan Atomic Red Team', chips: ['teknik tercatat', 'tanpa malware nyata'] },
    { x: 660, y: 352, w: 250, h: 130, n: 4, kicker: 'Isolasi', big: '0 rute', sub: 'tertutup dari internet dan jaringan kampus', chips: ['firewall deny', 'data sintetis'] },
  ];

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '4.2%' }}>
        <div className="dg-kicker">Ruang lingkup</div>
        <div className="dg-title" style={{ fontSize: '1.05em' }}>Semua batasan saling mengunci</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '35.5%',
          top: '32%',
          width: '29%',
          height: '30%',
          borderRadius: '50%',
          border: '1px solid var(--tone)',
          background: 'var(--tone-soft)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          boxShadow: '0 0 0 0.8em color-mix(in srgb, var(--tone) 8%, transparent)',
          zIndex: 2,
        }}
      >
        <div className="dg-kicker" style={{ color: 'var(--tone-ink)' }}>Anggaran</div>
        <div className="dg-huge" style={{ fontSize: '2.6em' }}>10</div>
        <div className="dg-title" style={{ fontSize: '0.82em' }}>minggu</div>
        <div className="dg-mono" style={{ marginTop: '0.2em' }}>1 peneliti</div>
      </div>

      {tiles.map((t) => (
        <Tile key={t.kicker} x={t.x} y={t.y} w={t.w} h={t.h} on={on(t.n)} dim={step !== 0 && !on(t.n)}>
          <div className="dg-between">
            <div className="dg-kicker">{t.kicker}</div>
            <span className={`dg-num ${on(t.n) ? 'on' : ''}`} style={{ width: '1.5em', height: '1.5em' }}>{t.n === 4 ? '4' : t.n}</span>
          </div>
          <div className="dg-big" style={{ fontSize: '1.55em', marginTop: '0.1em' }}>{t.big}</div>
          <div className="dg-sub" style={{ marginTop: '0.15em' }}>{t.sub}</div>
          <div style={{ display: 'flex', gap: '0.3em', marginTop: '0.4em', flexWrap: 'wrap' }}>
            {t.chips.map((c) => <span key={c} className="dg-chip">{c}</span>)}
          </div>
        </Tile>
      ))}

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="scope-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        {tiles.map((t, i) => {
          const cx = t.x + t.w / 2;
          const cy = t.y + t.h / 2;
          const active = on(t.n);
          return (
            <path
              key={i}
              d={`M ${cx} ${cy} L 480 280`}
              style={{ opacity: active ? 0.55 : 0.15, stroke: active ? 'var(--tone)' : 'var(--line-strong)' }}
              className={active ? 'flow-slow' : ''}
              markerEnd="url(#scope-arrow)"
            />
          );
        })}
      </svg>

      <div className="dg-caption" style={{ bottom: '2.4%' }}>
        Kompromi utama: setiap tambahan mesin atau skenario harus dibayar dengan waktu.
      </div>
    </div>
  );
}

export function IsolationBoard({ step }: { step: number }) {
  const blocked = step === 1 || step === 0;
  const data = step === 2 || step === 0;
  const snap = step === 3;
  const permit = step === 4;

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '4.2%' }}>
        <div className="dg-kicker">Keamanan & etika</div>
        <div className="dg-title" style={{ fontSize: '1.05em' }}>Satu ruang tertutup, satu pintu manajemen</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '24%',
          top: '13%',
          width: '54%',
          height: '70%',
          border: '1.5px dashed var(--ink)',
          borderRadius: '1em',
          background: 'color-mix(in srgb, var(--sheet) 60%, transparent)',
        }}
      />
      <div className="dg-tag" style={{ left: '24.6%', top: '14.4%', background: 'var(--ink)', color: 'var(--paper)', borderColor: 'var(--ink)' }}>
        TESTBED — TERISOLASI
      </div>

      <Tile x={35} y={108} w={165} h={70} on={blocked} dim={!blocked}>
        <div className="dg-title" style={{ fontSize: '0.86em' }}>Internet</div>
        <div className="dg-mono">tidak ada rute</div>
      </Tile>
      <Tile x={760} y={108} w={165} h={70} on={blocked} dim={!blocked}>
        <div className="dg-title" style={{ fontSize: '0.86em' }}>Jaringan kampus</div>
        <div className="dg-mono">tidak ada rute</div>
      </Tile>

      <Tile x={248} y={108} w={150} h={92} on={step === 0 || step === 1}>
        <div className="dg-kicker">Internal</div>
        <div className="dg-title" style={{ fontSize: '0.8em' }}>10.10.10.0/24</div>
        <div className="dg-mono">DC · WS · FS</div>
      </Tile>
      <Tile x={413} y={108} w={150} h={92} on={step === 0 || step === 1}>
        <div className="dg-kicker">DMZ</div>
        <div className="dg-title" style={{ fontSize: '0.8em' }}>10.10.20.0/24</div>
        <div className="dg-mono">WEB01</div>
      </Tile>
      <Tile x={578} y={108} w={150} h={92} on={step === 0 || step === 1}>
        <div className="dg-kicker">Penyerang</div>
        <div className="dg-title" style={{ fontSize: '0.8em' }}>10.10.99.0/24</div>
        <div className="dg-mono">ATK01</div>
      </Tile>

      <Tile x={248} y={232} w={230} h={88} on={data} dim={step > 0 && !data}>
        <div className="dg-kicker">Data & akun</div>
        <div className="dg-title" style={{ fontSize: '0.84em' }}>100% sintetis</div>
        <div className="dg-mono">tanpa data pribadi / institusi</div>
      </Tile>
      <Tile x={498} y={232} w={230} h={88} on={data} dim={step > 0 && !data}>
        <div className="dg-kicker">Payload</div>
        <div className="dg-title" style={{ fontSize: '0.84em' }}>CALDERA + Atomic</div>
        <div className="dg-mono">tanpa malware dari sumber lain</div>
      </Tile>

      <Tile x={248} y={344} w={230} h={82} on={snap} dim={step > 0 && !snap}>
        <div className="dg-between">
          <div>
            <div className="dg-kicker">Pemulihan</div>
            <div className="dg-title" style={{ fontSize: '0.84em' }}>Snapshot bersih</div>
          </div>
          <span className="dg-chip tone">↺</span>
        </div>
        <div className="dg-mono">sebelum normal & tiap skenario</div>
      </Tile>
      <Tile x={498} y={344} w={230} h={82} on={snap} dim={step > 0 && !snap}>
        <div className="dg-kicker">Kontrol</div>
        <div className="dg-title" style={{ fontSize: '0.84em' }}>Default deny</div>
        <div className="dg-mono">periksa aturan sebelum skenario</div>
      </Tile>

      <Tile x={40} y={402} w={175} h={72} on={step === 0 || step === 1}>
        <div className="dg-kicker">Peneliti</div>
        <div className="dg-title" style={{ fontSize: '0.84em' }}>Satu pintu</div>
        <div className="dg-mono">via segmen manajemen</div>
      </Tile>
      <Tile x={755} y={386} w={165} h={84} on={permit} dim={!permit}>
        <div className="dg-kicker">Sebelum mulai</div>
        <div className="dg-title" style={{ fontSize: '0.82em' }}>Izin pengelola</div>
        <div className="dg-mono">rencana pengujian disampaikan</div>
      </Tile>

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="iso-x" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 10 M 10 0 L 0 10" />
          </marker>
          <marker id="iso-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        <path d="M 200 143 L 228 143" className={blocked ? 'flow danger' : ''} style={{ opacity: blocked ? 1 : 0.2 }} markerEnd="url(#iso-x)" />
        <path d="M 760 143 L 732 143" className={blocked ? 'flow danger' : ''} style={{ opacity: blocked ? 1 : 0.2 }} markerEnd="url(#iso-x)" />
        <path d="M 215 438 L 226 438" className="hot" style={{ opacity: step <= 1 ? 1 : 0.35 }} markerEnd="url(#iso-arrow)" />
        <path d="M 755 431 L 740 431" className={permit ? 'flow hot' : ''} style={{ opacity: permit ? 1 : 0.28 }} markerEnd="url(#iso-arrow)" />
      </svg>

      {blocked && (
        <>
          <span className="dg-tag" style={{ left: '14.6%', top: '29.2%', color: 'var(--red-2)', borderColor: 'var(--red-2)' }}>DITOLAK</span>
          <span className="dg-tag" style={{ left: '75.5%', top: '29.2%', color: 'var(--red-2)', borderColor: 'var(--red-2)' }}>DITOLAK</span>
        </>
      )}
      <div className="dg-caption" style={{ bottom: '2.4%' }}>
        Tidak ada pengecualian operasional untuk rute keluar. Jika ada satu saja, testbed menjadi risiko keamanan.
      </div>
    </div>
  );
}

const RISKS = [
  { title: 'Aktivitas normal kurang realistis', impact: 'Model terlalu optimistis', fix: 'Variasi jadwal, SA5, bandingkan dengan DARPA', n: 1 },
  { title: 'Antivirus memblokir langkah', impact: 'Rantai serangan tidak lengkap', fix: 'Catat kebijakan dan pengecualian', n: 2 },
  { title: 'Kapasitas penyimpanan kurang', impact: 'Log hilang di tengah jalan', fix: 'Pantau disk, rotasi pcap, HDD cadangan', n: 3 },
  { title: 'Sinkronisasi waktu gagal', impact: 'Penyelarasan lintas sumber gagal', fix: 'Q1 harian, catat selisih untuk koreksi', n: 4 },
  { title: 'Waktu pembangunan melebihi', impact: 'Jadwal disertasi terganggu', fix: 'Turunkan ke 5 VM dan 3 skenario', n: 5 },
  { title: 'Lalu lintas serangan bocor', impact: 'Insiden di jaringan kampus', fix: 'Isolasi, default deny, periksa aturan', n: 6 },
];

export function RiskBoard({ step }: { step: number }) {
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '4.2%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Manajemen risiko</div>
          <div className="dg-title" style={{ fontSize: '1.05em' }}>Enam risiko, enam mitigasi</div>
        </div>
        <div className="dg-chip">dampak → tindakan</div>
      </div>

      {RISKS.map((r, i) => {
        const on = step === 0 || step === r.n;
        const x = 48 + (i % 3) * 300;
        const y = 78 + Math.floor(i / 3) * 190;
        return (
          <Tile key={r.title} x={x} y={y} w={270} h={160} on={on && step !== 0} dim={step !== 0 && !on}>
            <div className="dg-between">
              <span className={`dg-num ${step === r.n ? 'on' : ''}`} style={{ width: '1.5em', height: '1.5em' }}>{r.n}</span>
              <span className="dg-chip" style={{ borderColor: 'var(--red-2)', color: 'var(--red-2)' }}>risiko</span>
            </div>
            <div className="dg-title" style={{ fontSize: '0.8em', marginTop: '0.35em', lineHeight: 1.3 }}>{r.title}</div>
            <div className="dg-mono" style={{ marginTop: '0.25em' }}>Dampak: {r.impact}</div>
            <div
              style={{
                marginTop: '0.4em',
                paddingTop: '0.35em',
                borderTop: '1px dashed var(--line)',
                fontSize: '0.64em',
                color: 'var(--tone-ink, var(--muted))',
                lineHeight: 1.4,
              }}
            >
              ↳ {r.fix}
            </div>
          </Tile>
        );
      })}

      <div className="dg-caption" style={{ bottom: '2.4%' }}>
        Risiko yang tidak dinamai tidak bisa dimitigasi. Daftar ini diperiksa sebelum dan selama pengumpulan.
      </div>
      {step === 5 && (
        <div className="dg-tag" style={{ left: '68%', top: '8.8%', background: 'var(--tone-soft)', color: 'var(--tone-ink)', borderColor: 'var(--tone-line)' }}>
          rencana cadangan: 5 VM · 3 skenario
        </div>
      )}
    </div>
  );
}
