import { LESSON_COUNT, MODULES } from '../data/course';
import { useStored } from '../lib/hooks';
import { Edge, Tile } from '../components/DiagramKit';

export function LabelPipeline({ step }: { step: number }) {
  const stages = [
    { n: 1, title: 'Ekspor catatan', sub: 'CALDERA + Atomic', at: 1 },
    { n: 2, title: 'Cocokkan host', sub: 'Sysmon / auditd', at: 3 },
    { n: 3, title: 'Cocokkan jaringan', sub: 'Zeek / Suricata', at: 4 },
    { n: 4, title: 'Susun rantai', sub: 'urutkan per langkah', at: 5 },
  ];

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.4%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Pelabelan ground truth</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Empat langkah dari catatan eksekusi ke label</div>
        </div>
        <div className="dg-chip tone">label ≠ anotasi manual</div>
      </div>

      {stages.map((s, i) => {
        const on = step === 0 || step === s.at || (s.n === 1 && (step === 1 || step === 2));
        return (
          <Tile key={s.n} x={40 + i * 232} y={70} w={200} h={100} on={on && step !== 0} dim={step !== 0 && !on}>
            <div className="dg-between">
              <span className={`dg-num ${on ? 'on' : ''}`} style={{ width: '1.5em', height: '1.5em' }}>{s.n}</span>
              {step === s.at && <span className="dg-chip tone" style={{ fontSize: '0.45em' }}>aktif</span>}
            </div>
            <div className="dg-title" style={{ fontSize: '0.74em', marginTop: '0.3em' }}>{s.title}</div>
            <div className="dg-mono" style={{ fontSize: '0.52em' }}>{s.sub}</div>
          </Tile>
        );
      })}

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="lab-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${242 + i * 232} 120 L ${264 + i * 232} 120`} className={step >= 1 ? 'hot' : ''} markerEnd="url(#lab-arrow)" style={{ opacity: step === 0 ? 0.35 : 0.9 }} />
        ))}
      </svg>

      <div
        style={{
          position: 'absolute',
          left: '4.6%',
          top: '34%',
          width: '90.8%',
          height: '58%',
          border: '1px solid var(--line)',
          borderRadius: '0.55em',
          background: 'var(--paper-2)',
          padding: '0.65em 0.75em',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {step === 0 && (
          <div>
            <div className="dg-kicker">Keunggulan testbed</div>
            <div className="dg-title" style={{ fontSize: '0.84em', marginTop: '0.2em' }}>Label diturunkan dari eksekusi, bukan ditebak dari log</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5em', marginTop: '0.55em' }}>
              {[
                ['Waktu pasti', 'laporan mencatat mulai dan selesai ability'],
                ['Host dan teknik', 'agen, host, dan ATT&CK tercatat otomatis'],
                ['Perintah', 'baris perintah menjadi kunci pencocokan'],
              ].map(([t, d]) => (
                <div key={t} style={{ border: '1px solid var(--line)', borderRadius: '0.35em', padding: '0.45em 0.5em', background: 'var(--sheet)' }}>
                  <div style={{ fontSize: '0.66em', fontWeight: 800 }}>{t}</div>
                  <div className="dg-mono" style={{ fontSize: '0.53em', marginTop: '0.2em' }}>{d}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5em', marginTop: '0.6em' }}>
              <div style={{ border: '1px dashed var(--line-strong)', borderRadius: '0.35em', padding: '0.45em 0.55em' }}>
                <div className="dg-kicker" style={{ color: 'var(--red-2)' }}>Anotasi manual</div>
                <div className="dg-mono" style={{ fontSize: '0.53em', marginTop: '0.2em', lineHeight: 1.6 }}>
                  ambigu · mahal · sulit diaudit · bergantung tafsir
                </div>
              </div>
              <div style={{ border: '1px solid var(--tone-line)', borderRadius: '0.35em', padding: '0.45em 0.55em', background: 'var(--tone-soft)' }}>
                <div className="dg-kicker" style={{ color: 'var(--tone-ink)' }}>Catatan eksekusi</div>
                <div className="dg-mono" style={{ fontSize: '0.53em', marginTop: '0.2em', lineHeight: 1.6 }}>
                  waktu · host · teknik · perintah · dapat dilacak
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7em' }}>
            <div>
              <div className="dg-kicker">Laporan operasi CALDERA</div>
              <div className="dg-title" style={{ fontSize: '0.75em', marginTop: '0.15em' }}>Setiap ability, satu catatan</div>
              <div className="dg-mono" style={{ fontSize: '0.54em', marginTop: '0.35em', lineHeight: 1.8 }}>
                • waktu mulai dan selesai<br />
                • agen dan host<br />
                • teknik ATT&CK<br />
                • perintah yang dijalankan
              </div>
            </div>
            <div className="code-card">
              <div className="code-line"><span className="c">{'{'}</span></div>
              <div className="code-line">  <span className="k">"ability"</span>: <span className="s">"T1003.001"</span>,</div>
              <div className="code-line">  <span className="k">"host"</span>: <span className="s">"WS01"</span>,</div>
              <div className="code-line">  <span className="k">"agent"</span>: <span className="s">"caldera-agent"</span>,</div>
              <div className="code-line">  <span className="k">"start"</span>: <span className="s">"2027-03-12T02:14:08.512Z"</span>,</div>
              <div className="code-line">  <span className="k">"command"</span>: <span className="s">"powershell -enc ..."</span></div>
              <div className="code-line"><span className="c">{'}'}</span></div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7em' }}>
            <div>
              <div className="dg-kicker">Invoke-AtomicRedTeam</div>
              <div className="dg-title" style={{ fontSize: '0.75em', marginTop: '0.15em' }}>Pencatatan eksekusi</div>
              <div className="dg-mono" style={{ fontSize: '0.54em', marginTop: '0.35em', lineHeight: 1.8 }}>
                • teknik dan nomor uji<br />
                • waktu eksekusi<br />
                • host dan perintah<br />
                • hasil eksekusi
              </div>
            </div>
            <div className="code-card">
              <div className="code-line"><span className="c">{'{'}</span></div>
              <div className="code-line">  <span className="k">"technique"</span>: <span className="s">"T1059.001"</span>,</div>
              <div className="code-line">  <span className="k">"test"</span>: <span className="n">1</span>,</div>
              <div className="code-line">  <span className="k">"host"</span>: <span className="s">"WS01"</span>,</div>
              <div className="code-line">  <span className="k">"time"</span>: <span className="s">"2027-03-12T02:14:09.003Z"</span>,</div>
              <div className="code-line">  <span className="k">"command"</span>: <span className="s">"Get-Process ..."</span></div>
              <div className="code-line"><span className="c">{'}'}</span></div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="dg-kicker">Pencocokan ke event host</div>
            <div className="dg-title" style={{ fontSize: '0.78em', marginTop: '0.15em' }}>Host + rentang waktu + baris perintah</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '0.5em', marginTop: '0.45em' }}>
              <div style={{ border: '1px solid var(--line)', borderRadius: '0.4em', padding: '0.45em 0.55em', background: 'var(--sheet)' }}>
                <div className="dg-kicker">Catatan eksekusi</div>
                <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.2em' }}>WS01 · 02:14:08–02:14:12 · powershell -enc ...</div>
              </div>
              <div style={{ border: '1px solid var(--tone)', borderRadius: '0.4em', padding: '0.45em 0.55em', background: 'var(--tone-soft)' }}>
                <div className="dg-kicker" style={{ color: 'var(--tone-ink)' }}>Event Sysmon</div>
                <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.2em' }}>Event 1 · ProcessGuid 8F2A · cmdline cocok</div>
              </div>
            </div>
            <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.45em', lineHeight: 1.7 }}>
              ↳ Proses turunan, berkas, dan koneksi yang dibuatnya ikut dilabeli lewat ProcessGuid / pid induk.
            </div>
            <span className="dg-stamp" style={{ position: 'absolute', right: '1.2em', bottom: '0.9em', fontSize: '0.5em' }}>matched</span>
          </div>
        )}

        {step === 4 && (
          <div>
            <div className="dg-kicker">Pencocokan ke catatan jaringan</div>
            <div className="dg-title" style={{ fontSize: '0.78em', marginTop: '0.15em' }}>Lima elemen koneksi + waktu</div>
            <div style={{ overflow: 'hidden', border: '1px solid var(--line)', borderRadius: '0.4em', marginTop: '0.45em' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.1fr 1fr 1.2fr', background: 'var(--paper-2)', fontSize: '0.5em', fontWeight: 800 }}>
                {['sumber', 'tujuan', 'waktu', 'proses'].map((h) => <div key={h} style={{ padding: '0.45em 0.5em', borderRight: '1px solid var(--line)' }}>{h}</div>)}
              </div>
              {[
                ['10.10.10.11:49152', '10.10.99.5:443', '02:14:09.410Z', 'powershell.exe'],
                ['10.10.10.11:49152', '10.10.99.5:443', '02:14:09.412Z', 'uid C1x9 (Zeek)'],
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.1fr 1fr 1.2fr', fontSize: '0.52em', borderTop: '1px solid var(--line)', background: i === 0 ? 'var(--sheet)' : 'var(--tone-soft)' }}>
                  {row.map((c, j) => <div key={j} style={{ padding: '0.45em 0.5em', borderRight: '1px solid var(--line)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c}</div>)}
                </div>
              ))}
            </div>
            <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.45em' }}>
              Kedua baris cocok → koneksi host dan koneksi jaringan menjadi satu event berlabel.
            </div>
          </div>
        )}

        {step === 5 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '0.7em' }}>
            <div>
              <div className="dg-kicker">Skema label</div>
              <div className="dg-title" style={{ fontSize: '0.76em', marginTop: '0.15em' }}>Sembilan kolom, satu event</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.22em', marginTop: '0.4em' }}>
                {['scenario_id', 'step', 'tactic', 'technique', 'host', 'source', 'event_ref', 't_start, t_end', 'is_key'].map((k) => (
                  <span key={k} className="dg-chip" style={{ fontSize: '0.5em' }}>{k}</span>
                ))}
              </div>
              <div className="dg-mono" style={{ fontSize: '0.54em', marginTop: '0.4em' }}>
                Tabel label dapat digabungkan dengan anotasi DARPA TC.
              </div>
            </div>
            <div className="code-card">
              <div className="code-line"><span className="k">"scenario_id"</span>: <span className="s">"SA1-r2"</span>,</div>
              <div className="code-line"><span className="k">"step"</span>: <span className="n">5</span>,</div>
              <div className="code-line"><span className="k">"tactic"</span>: <span className="s">"Credential Access"</span>,</div>
              <div className="code-line"><span className="k">"technique"</span>: <span className="s">"T1003.001"</span>,</div>
              <div className="code-line"><span className="k">"host"</span>: <span className="s">"WS01"</span>,</div>
              <div className="code-line"><span className="k">"source"</span>: <span className="s">"sysmon"</span>,</div>
              <div className="code-line"><span className="k">"event_ref"</span>: <span className="s">"8F2A..."</span>,</div>
              <div className="code-line"><span className="k">"t_start"</span>: <span className="s">"2027-03-12T02:14:08.512Z"</span>,</div>
              <div className="code-line"><span className="k">"is_key"</span>: <span className="n">true</span></div>
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          position: 'absolute',
          left: '4.6%',
          right: '4.6%',
          bottom: '7.2%',
          borderTop: '1px dashed var(--line)',
          paddingTop: '0.4em',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4em',
          flexWrap: 'wrap',
        }}
      >
        <span className="dg-kicker">output</span>
        {['SA1-r2', 'step 5', 'T1003.001', 'WS01', 'sysmon', 'is_key = true'].map((x) => (
          <span key={x} className="dg-chip" style={{ fontSize: '0.48em' }}>{x}</span>
        ))}
        <span className="dg-stamp" style={{ marginLeft: 'auto', fontSize: '0.46em' }}>label</span>
      </div>

      <div className="dg-caption" style={{ bottom: '0.7%' }}>
        Label yang baik dapat diaudit: setiap baris menunjuk ke event asli pada log.
      </div>
    </div>
  );
}

export function KeyEvents({ step }: { step: number }) {
  const chain = ['Phishing', 'PowerShell', 'Persistensi', 'Discovery', 'LSASS', 'Lateral', 'Collection', 'Eksfiltrasi'];
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.4%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Event kunci</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Bukti minimum untuk setiap langkah</div>
        </div>
        <div className="dg-chip tone">1–3 event per langkah</div>
      </div>

      <div style={{ position: 'absolute', left: '4.6%', top: '13.5%', width: '90.8%', display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '0.28em' }}>
        {chain.map((c, i) => (
          <div
            key={c}
            style={{
              border: `1px solid ${i === 4 ? 'var(--tone)' : 'var(--line)'}`,
              background: i === 4 ? 'var(--tone-soft)' : i < 4 ? 'color-mix(in srgb, var(--green) 30%, var(--sheet))' : 'var(--sheet)',
              borderRadius: '0.3em',
              padding: '0.3em 0.2em',
              textAlign: 'center',
              fontSize: '0.52em',
              fontWeight: 700,
              opacity: i > 4 && step > 0 ? 0.45 : 1,
              transition: '0.3s ease',
            }}
          >
            {i + 1}. {c}
          </div>
        ))}
      </div>

      <div style={{ position: 'absolute', left: '4.6%', top: '24%', width: '57%' }}>
        <div className="dg-kicker" style={{ marginBottom: '0.35em' }}>Kandidat event · langkah 5 (credential access)</div>
        {[
          { text: 'Sysmon 10 — proses mengakses lsass.exe', key: true, reason: 'menunjukkan tindakan spesifik' },
          { text: 'Sysmon 1 — powershell.exe lahir', key: false, reason: 'terlalu umum, terjadi di langkah 2' },
          { text: 'Sysmon 11 — berkas dump dibuat', key: true, reason: 'bukti hasil pembacaan memori' },
          { text: 'Sysmon 3 — koneksi C2 keluar', key: false, reason: 'milik langkah 8, bukan langkah 5' },
        ].map((e) => (
          <div
            key={e.text}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.55em',
              border: `1px solid ${e.key ? 'var(--tone)' : 'var(--line)'}`,
              background: e.key ? 'var(--tone-soft)' : 'var(--sheet)',
              borderRadius: '0.4em',
              padding: '0.45em 0.55em',
              marginBottom: '0.3em',
              opacity: step === 0 ? 1 : step === 1 || step === 2 ? 1 : 0.55,
            }}
          >
            <span
              style={{
                width: '1.35em',
                height: '1.35em',
                display: 'grid',
                placeItems: 'center',
                borderRadius: '0.3em',
                border: `1px solid ${e.key ? 'var(--tone)' : 'var(--line-strong)'}`,
                background: e.key ? 'var(--tone)' : 'var(--paper-2)',
                color: e.key ? 'var(--paper)' : 'var(--muted)',
                fontSize: '0.65em',
                fontWeight: 800,
                flex: '0 0 auto',
              }}
            >
              {e.key ? '★' : '·'}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.64em', fontWeight: 700 }}>{e.text}</div>
              <div className="dg-mono" style={{ fontSize: '0.5em' }}>{e.reason}</div>
            </div>
            <span className={`dg-chip ${e.key ? 'tone' : ''}`} style={{ fontSize: '0.44em' }}>{e.key ? 'is_key' : 'bukan'}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          left: '64%',
          top: '24%',
          width: '31.5%',
          height: '54%',
          border: '1px solid var(--line)',
          borderRadius: '0.5em',
          background: 'var(--paper-2)',
          padding: '0.65em',
          textAlign: 'center',
          opacity: step === 2 || step === 3 || step === 0 ? 1 : 0.45,
          transition: '0.3s ease',
        }}
      >
        <div className="dg-kicker">Cakupan bukti (EC)</div>
        <div className="dg-huge" style={{ fontSize: '2.9em', marginTop: '0.1em' }}>
          {step >= 2 ? '2' : '—'}
          <span style={{ fontSize: '0.4em', color: 'var(--muted)' }}>/2</span>
        </div>
        <div className="dg-mono" style={{ fontSize: '0.52em' }}>event kunci ditemukan</div>
        <div style={{ height: '0.5em', background: 'var(--line-soft)', borderRadius: 3, marginTop: '0.6em', overflow: 'hidden' }}>
          <div style={{ width: step >= 2 ? '100%' : '0%', height: '100%', background: 'var(--tone)', transition: '0.5s ease' }} />
        </div>
        <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.55em', textAlign: 'left', lineHeight: 1.6 }}>
          Deteksi menjawab “apakah”.<br />EC menjawab “berdasarkan apa”.
        </div>
        {step === 3 && <span className="dg-stamp" style={{ marginTop: '0.5em', fontSize: '0.5em' }}>audit 10%</span>}
      </div>

      <div className="dg-caption" style={{ bottom: '1%' }}>
        {step === 3
          ? 'Peneliti menandai event kunci; anotator kedua memeriksa ulang 10% event berlabel.'
          : 'Jika model menunjuk event yang salah, deteksi bisa benar tetapi penjelasannya gagal.'}
      </div>
    </div>
  );
}

const GANTT = [
  { label: 'Persiapan server dan izin', start: 0, end: 1, n: 1, weeks: 'M1' },
  { label: 'Instalasi jaringan dan VM', start: 1, end: 3, n: 2, weeks: 'M2–M3' },
  { label: 'Konfigurasi dan uji sensor', start: 3, end: 4, n: 3, weeks: 'M4' },
  { label: 'Aktivitas normal 14 hari', start: 4, end: 6, n: 4, weeks: 'M5–M6' },
  { label: 'Skenario serangan SA1–SA5', start: 6, end: 8, n: 5, weeks: 'M7–M8' },
  { label: 'Pelabelan dan kontrol mutu', start: 7, end: 9, n: 6, weeks: 'M8–M9' },
  { label: 'Konversi graph dan dokumentasi', start: 9, end: 10, n: 7, weeks: 'M10' },
];

export function GanttBoard({ step }: { step: number }) {
  const X = (n: number) => `${(n / 960) * 100}%`;
  const Y = (n: number) => `${(n / 560) * 100}%`;
  const x0 = 280;
  const colW = 65;
  const top = 130;
  const rowH = 44;

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.4%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Jadwal pelaksanaan</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Sepuluh minggu, delapan pekerjaan</div>
        </div>
        <div className="dg-chip tone">dataset siap akhir M10</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: X(22),
          top: Y(84),
          width: X(916),
          height: Y(444),
          border: '1px solid var(--line)',
          borderRadius: '0.5em',
          background: 'var(--sheet)',
        }}
      />

      {Array.from({ length: 11 }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: X(x0 + i * colW), top: Y(84), height: Y(444), borderLeft: i === 0 || i === 10 ? '1px solid var(--line-strong)' : '1px solid var(--line-soft)' }} />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="dg-mono" style={{ position: 'absolute', left: X(x0 + i * colW + colW / 2), top: Y(93), transform: 'translateX(-50%)', fontSize: '0.5em', fontWeight: 700 }}>
          M{i + 1}
        </div>
      ))}
      <div className="dg-mono" style={{ position: 'absolute', left: X(36), top: Y(93), fontSize: '0.48em', color: 'var(--muted-2)' }}>
        pekerjaan
      </div>

      {GANTT.map((row, i) => {
        const on = step === 0 || step === row.n;
        const rowY = top + i * rowH;
        return (
          <div key={row.label}>
            <div
              style={{
                position: 'absolute',
                left: X(36),
                top: Y(rowY),
                width: X(232),
                height: Y(26),
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.56em',
                fontWeight: on && step !== 0 ? 800 : 500,
                color: on ? 'var(--ink)' : 'var(--muted)',
                transition: '0.3s ease',
              }}
            >
              {row.label}
            </div>
            <div
              style={{
                position: 'absolute',
                left: X(x0 + row.start * colW + 3),
                top: Y(rowY + 5),
                width: X((row.end - row.start) * colW - 6),
                height: Y(17),
                borderRadius: '99px',
                border: `1px solid ${on && step !== 0 ? 'var(--tone)' : 'var(--line-strong)'}`,
                background: on && step !== 0 ? 'var(--tone)' : 'var(--line-soft)',
                opacity: step === 0 || on ? 1 : 0.32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.44em',
                fontWeight: 800,
                color: on && step !== 0 ? 'var(--paper)' : 'var(--muted)',
                transition: '0.3s ease',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              {row.weeks}
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: X(x0),
          top: Y(top + 7 * rowH - 2),
          width: X(10 * colW),
          height: Y(24),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '0.45em',
          paddingRight: X(5),
          opacity: step >= 7 || step === 0 ? 1 : 0.3,
        }}
      >
        <span style={{ fontSize: '0.58em', fontWeight: 800 }}>dataset siap · akhir M10</span>
        <span style={{ width: '0.75em', height: '0.75em', background: 'var(--blue-2)', transform: 'rotate(45deg)', border: '1px solid var(--ink)' }} />
      </div>

      {step === 6 && (
        <div className="dg-tag" style={{ left: X(x0 + 6 * colW - 20), top: Y(top + 5 * rowH - 12), background: 'var(--tone-soft)', color: 'var(--tone-ink)', borderColor: 'var(--tone-line)', fontSize: '0.46em' }}>
          pelabelan mulai M8
        </div>
      )}

      <div className="dg-caption" style={{ bottom: '1.6%' }}>
        {step === 7
          ? 'Jika testbed dibangun, jadwal ini diletakkan setelah eksperimen utama DARPA TC E3 dan OpTC.'
          : 'Periode normal 14 hari menempati M5–M6 dan tidak dapat dipersingkat.'}
      </div>
    </div>
  );
}

const QC = [
  { code: 'Q1', title: 'Selisih jam', rule: '< 1 detik', action: 'Perbaiki NTP, tandai rentang', n: 1 },
  { code: 'Q2', title: 'Kelengkapan log', rule: 'jeda < 5 menit', action: 'Ulangi hari / keluarkan', n: 2 },
  { code: 'Q3', title: 'Kebersihan normal', rule: 'tanpa CALDERA/Atomic', action: 'Keluarkan rentang', n: 3 },
  { code: 'Q4', title: 'Jejak langkah', rule: '≥ 1 event host', action: 'Ulangi langkah / skenario', n: 4 },
  { code: 'Q5', title: 'Penyelarasan', rule: '≥ 95% koneksi cocok', action: 'Periksa mirror dan waktu', n: 5 },
  { code: 'Q6', title: 'Konsistensi label', rule: '10% diperiksa ulang', action: 'Perbaiki aturan pencocokan', n: 6 },
  { code: 'Q7', title: 'Kemiripan DARPA', rule: 'graph yang sama', action: 'Sesuaikan modul parsing', n: 7 },
];

export function QcBoard({ step }: { step: number }) {
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.4%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Validasi data</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Tujuh gerbang sebelum data dipakai</div>
        </div>
        <div className="dg-chip">harian Q1–Q3 · akhir Q4–Q7</div>
      </div>

      {QC.map((q, i) => {
        const x = 40 + (i % 4) * 230;
        const y = 70 + Math.floor(i / 4) * 196;
        const on = step === 0 || step === q.n;
        return (
          <Tile key={q.code} x={x} y={y} w={210} h={168} on={on && step !== 0} dim={step !== 0 && !on}>
            <div className="dg-between">
              <span className="dg-big" style={{ fontSize: '1.5em' }}>{q.code}</span>
              <span className={`dg-num ${step === q.n ? 'on' : ''}`} style={{ width: '1.55em', height: '1.55em' }}>{q.n}</span>
            </div>
            <div style={{ fontSize: '0.7em', fontWeight: 800, marginTop: '0.2em' }}>{q.title}</div>
            <div className="dg-mono" style={{ fontSize: '0.52em', marginTop: '0.2em' }}>lolos: {q.rule}</div>
            <div style={{ marginTop: '0.4em', paddingTop: '0.3em', borderTop: '1px dashed var(--line)', fontSize: '0.5em', color: 'var(--muted)' }}>
              gagal → {q.action}
            </div>
          </Tile>
        );
      })}

      <Tile x={730} y={266} w={210} h={168} faint dim={step > 0} className="ghost">
        <div className="dg-kicker">Cara pakai</div>
        <div style={{ fontSize: '0.68em', fontWeight: 800, marginTop: '0.2em' }}>Lembar kendali mutu</div>
        <div className="dg-mono" style={{ fontSize: '0.52em', marginTop: '0.25em', lineHeight: 1.6 }}>
          Catat tanggal, pemeriksaan, hasil, tindakan, dan penanggung jawab. Simpan bersama dataset.
        </div>
      </Tile>

      {step === 7 && (
        <div className="dg-tag" style={{ left: '72%', top: '73.5%', background: 'var(--tone-soft)', color: 'var(--tone-ink)', borderColor: 'var(--tone-line)' }}>
          Q7 menghubungkan testbed dengan skema DARPA
        </div>
      )}

      <div className="dg-caption" style={{ bottom: '1.8%' }}>
        Data yang gagal tidak dihapus diam-diam. Ia diperbaiki atau ditandai agar dapat diaudit.
      </div>
    </div>
  );
}

export function QcLedger({ step }: { step: number }) {
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.4%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Kendali mutu</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Diperiksa setiap hari, diaudit di akhir</div>
        </div>
        <div className="dg-chip tone">Q1–Q3 harian</div>
      </div>

      <div style={{ position: 'absolute', left: '4.6%', top: '14%', width: '70%', border: '1px solid var(--line)', borderRadius: '0.5em', background: 'var(--sheet)', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1fr 1fr 1fr', background: 'var(--paper-2)', fontSize: '0.52em', fontWeight: 800 }}>
          {['hari', 'Q1 jam', 'Q2 log', 'Q3 normal'].map((h) => <div key={h} style={{ padding: '0.45em 0.5em', borderRight: '1px solid var(--line)' }}>{h}</div>)}
        </div>
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '0.8fr 1fr 1fr 1fr', borderTop: '1px solid var(--line-soft)', opacity: step === 1 ? 0.35 : 1 }}>
            <div className="dg-mono" style={{ padding: '0.28em 0.5em', fontSize: '0.48em', borderRight: '1px solid var(--line-soft)' }}>D{i + 1}</div>
            {['✓', '✓', i === 8 ? '!' : '✓'].map((mark, j) => (
              <div key={j} style={{ padding: '0.28em 0.5em', fontSize: '0.52em', borderRight: '1px solid var(--line-soft)', color: mark === '!' ? 'var(--orange-2)' : 'var(--green-3)', fontWeight: 800 }}>
                {mark}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          left: '77%',
          top: '14%',
          width: '18.5%',
          height: '68%',
          border: '1px solid var(--line)',
          borderRadius: '0.5em',
          background: 'var(--paper-2)',
          padding: '0.65em',
        }}
      >
        {step === 0 && (
          <>
            <div className="dg-kicker">Selama pengumpulan</div>
            <div className="dg-title" style={{ fontSize: '0.74em', marginTop: '0.2em' }}>Tiga pemeriksaan harian</div>
            <div style={{ display: 'grid', gap: '0.3em', marginTop: '0.5em' }}>
              {['Q1 selisih jam', 'Q2 kelengkapan', 'Q3 kebersihan'].map((q) => <span key={q} className="dg-chip" style={{ fontSize: '0.5em' }}>{q}</span>)}
            </div>
            <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.5em', lineHeight: 1.6 }}>
              Menunggu akhir berarti kehilangan kesempatan mengulang hari yang bermasalah.
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <div className="dg-kicker">Setelah semua skenario</div>
            <div className="dg-title" style={{ fontSize: '0.74em', marginTop: '0.2em' }}>Empat pemeriksaan akhir</div>
            <div style={{ display: 'grid', gap: '0.3em', marginTop: '0.5em' }}>
              {['Q4 jejak langkah', 'Q5 penyelarasan', 'Q6 label', 'Q7 graph DARPA'].map((q) => <span key={q} className="dg-chip" style={{ fontSize: '0.5em' }}>{q}</span>)}
            </div>
            <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.5em', lineHeight: 1.6 }}>
              Memastikan data tetap koheren sebagai satu dataset.
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="dg-kicker">Dokumen wajib</div>
            <div className="dg-title" style={{ fontSize: '0.74em', marginTop: '0.2em' }}>Lembar kendali mutu</div>
            <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.5em', lineHeight: 1.7 }}>
              tanggal<br />pemeriksaan<br />hasil<br />tindakan<br />penanggung jawab
            </div>
            <span className="dg-stamp" style={{ marginTop: '0.6em', fontSize: '0.48em' }}>disertakan</span>
          </>
        )}
        {step === 3 && (
          <>
            <div className="dg-kicker">Saat diuji</div>
            <div className="dg-title" style={{ fontSize: '0.74em', marginTop: '0.2em' }}>Pertanggungjawaban</div>
            <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.5em', lineHeight: 1.65 }}>
              Penguji tidak perlu percaya pada klaim. Mereka bisa memeriksa jejak pemeriksaan.
            </div>
            <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.5em', color: 'var(--green-3)' }}>
              ✓ transparan<br />✓ dapat diaudit<br />✓ kegagalan tercatat
            </div>
          </>
        )}
      </div>

      <div className="dg-caption" style={{ bottom: '1.8%' }}>
        Catatan kegagalan lebih bernilai daripada data yang terlihat bersih tetapi tidak dapat diaudit.
      </div>
    </div>
  );
}

const PHASES = [
  {
    title: 'Persiapan',
    items: ['Spesifikasi server + izin', 'Proxmox VE + 4 bridge', 'OPNsense + aturan'],
  },
  {
    title: 'Lingkungan',
    items: ['DC01 + domain + akun', 'WS01, WS02, FS01, WEB01', 'Aplikasi rentan WEB01', 'ATK01 + CALDERA'],
  },
  {
    title: 'Sensor & log',
    items: ['Sysmon + auditd', 'Zeek + Suricata', 'Wazuh/Elastic + agen', 'NTP LOG01 + UTC', 'Uji satu langkah'],
  },
  {
    title: 'Pengumpulan',
    items: ['Snapshot bersih', 'Normal 14 hari + Q1–Q3', 'SA1–SA5, 2–3×', 'Ekspor laporan'],
  },
  {
    title: 'Pelabelan & serah',
    items: ['Label + event kunci', 'Q4–Q7 + lembar', 'Konversi graph DARPA', 'Simpan dataset'],
  },
];

export function ChecklistBoard({ step }: { step: number }) {
  const [checked, setChecked] = useStored<number[]>('apt:checklist', []);
  const total = PHASES.reduce((n, p) => n + p.items.length, 0);
  let idx = -1;
  const toggle = (n: number) => setChecked((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]));

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.2%', width: '91%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="dg-kicker">Daftar periksa</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Lima fase, {total} butir</div>
        </div>
        <div className="dg-row">
          <span className="dg-chip tone">{checked.length}/{total} selesai</span>
          <span className="dg-chip">klik untuk menandai</span>
        </div>
      </div>

      {PHASES.map((phase, pi) => {
        const on = step === 0 || step === pi + 1;
        const offset = PHASES.slice(0, pi).reduce((n, p) => n + p.items.length, 0);
        const phaseDone = phase.items.filter((_, ii) => checked.includes(offset + ii)).length;
        return (
          <div
            key={phase.title}
            style={{
              position: 'absolute',
              left: `${3.8 + pi * 18.9}%`,
              top: '14%',
              width: '17.6%',
              height: '72%',
              border: `1px solid ${on && step !== 0 ? 'var(--tone)' : 'var(--line)'}`,
              borderRadius: '0.5em',
              background: on && step !== 0 ? 'color-mix(in srgb, var(--tone-soft) 50%, var(--sheet))' : 'var(--sheet)',
              padding: '0.55em 0.5em',
              opacity: step === 0 || on ? 1 : 0.4,
              transition: '0.3s ease',
            }}
          >
            <div className="dg-between" style={{ marginBottom: '0.4em' }}>
              <span className="dg-chip dark" style={{ fontSize: '0.48em' }}>F{pi + 1}</span>
              <span className="dg-num" style={{ width: '1.4em', height: '1.4em' }}>{pi + 1}</span>
            </div>
            <div style={{ fontSize: '0.64em', fontWeight: 800, marginBottom: '0.35em' }}>{phase.title}</div>
            <div style={{ display: 'grid', gap: '0.25em' }}>
              {phase.items.map((item) => {
                idx += 1;
                const isChecked = checked.includes(idx);
                return (
                  <button
                    key={item}
                    onClick={() => toggle(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.35em',
                      border: '0',
                      background: 'transparent',
                      textAlign: 'left',
                      padding: '0.15em 0',
                      cursor: 'pointer',
                      color: isChecked ? 'var(--muted-2)' : 'var(--ink-2)',
                      textDecoration: isChecked ? 'line-through' : 'none',
                      fontSize: '0.54em',
                      lineHeight: 1.35,
                      fontFamily: 'inherit',
                    }}
                  >
                    <span
                      style={{
                        width: '1em',
                        height: '1em',
                        flex: '0 0 1em',
                        marginTop: '0.1em',
                        display: 'grid',
                        placeItems: 'center',
                        border: `1px solid ${isChecked ? 'var(--green-3)' : 'var(--line-strong)'}`,
                        background: isChecked ? 'var(--green)' : 'var(--paper-2)',
                        color: '#2f5526',
                        borderRadius: '0.15em',
                        fontSize: '0.7em',
                        fontWeight: 800,
                      }}
                    >
                      {isChecked ? '✓' : ''}
                    </span>
                    {item}
                  </button>
                );
              })}
            </div>
            <div style={{ position: 'absolute', left: '0.5em', right: '0.5em', bottom: '0.5em' }}>
              <div className="dg-between" style={{ marginBottom: '0.18em' }}>
                <span className="dg-mono" style={{ fontSize: '0.45em' }}>progres fase</span>
                <span className="dg-mono" style={{ fontSize: '0.45em' }}>{phaseDone}/{phase.items.length}</span>
              </div>
              <div style={{ height: '0.35em', borderRadius: 99, background: 'var(--paper-2)', border: '1px solid var(--line)', overflow: 'hidden' }}>
                <div style={{ width: `${(phaseDone / phase.items.length) * 100}%`, height: '100%', background: 'var(--green-2)', transition: '0.3s ease' }} />
              </div>
            </div>
          </div>
        );
      })}

      <div className="dg-caption" style={{ bottom: '1.5%' }}>
        {step === 5
          ? 'Dataset siap digunakan pada akhir M10. Daftar ini mengikuti urutan dependensi, bukan urutan dokumen.'
          : 'Progres centang tersimpan di browser. Gunakan sebagai alat audit, bukan sekadar daftar bacaan.'}
      </div>
    </div>
  );
}

export function Readiness({ step }: { step: number }) {
  const pillars = [
    {
      title: 'Lingkungan',
      sub: 'terbangun & terisolasi',
      items: ['8 VM + 4 segmen', 'sensor terekam', '0 rute keluar'],
      n: 0,
    },
    {
      title: 'Data',
      sub: 'lengkap & lolos QC',
      items: ['14 hari normal', '5 skenario', 'Q1–Q7 tercatat'],
      n: 1,
    },
    {
      title: 'Label',
      sub: 'dapat digabungkan',
      items: ['tingkat event', 'is_key + EC', 'graph DARPA'],
      n: 0,
    },
  ];

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.4%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Kesiapan</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Tiga pilar, satu dataset</div>
        </div>
        <div className="dg-chip tone">{MODULES.length} modul · {LESSON_COUNT} pelajaran</div>
      </div>

      {pillars.map((p, i) => (
        <Tile key={p.title} x={80 + i * 280} y={70} w={240} h={200} on={step === 0 || step === p.n} dim={step !== 0 && step !== p.n}>
          <div className="dg-between">
            <span className="dg-big" style={{ fontSize: '1.6em' }}>{i + 1}</span>
            <span className="dg-chip" style={{ fontSize: '0.48em' }}>{p.sub}</span>
          </div>
          <div className="dg-title" style={{ fontSize: '0.86em', marginTop: '0.2em' }}>{p.title}</div>
          <div style={{ display: 'grid', gap: '0.28em', marginTop: '0.5em' }}>
            {p.items.map((it) => (
              <div key={it} className="dg-row" style={{ fontSize: '0.55em' }}>
                <span style={{ width: '0.4em', height: '0.4em', borderRadius: '50%', background: 'var(--green-3)' }} />
                {it}
              </div>
            ))}
          </div>
        </Tile>
      ))}

      <div
        style={{
          position: 'absolute',
          left: '8%',
          top: '55%',
          width: '84%',
          height: '32%',
          border: '1px solid var(--line)',
          borderRadius: '0.6em',
          background: 'var(--paper-2)',
          padding: '0.7em 0.9em',
          opacity: step >= 1 || step === 0 ? 1 : 0.4,
          transition: '0.3s ease',
        }}
      >
        {step === 0 && (
          <>
            <div className="dg-kicker">Definisi siap</div>
            <div style={{ fontSize: '0.78em', fontWeight: 700, marginTop: '0.2em', lineHeight: 1.5 }}>
              Dataset dapat dipakai untuk menjawab pertanyaan riset, bukan sekadar selesai dikerjakan.
            </div>
            <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.4em' }}>
              Lingkungan tanpa data = laboratorium · data tanpa label = arsip · label tanpa kualitas = klaim.
            </div>
          </>
        )}
        {step === 1 && (
          <div style={{ display: 'flex', gap: '0.5em', alignItems: 'center', height: '100%', flexWrap: 'wrap' }}>
            <span className="dg-kicker" style={{ width: '100%' }}>Bukti yang harus ada</span>
            {['Q1–Q7 tercatat', '≥ 1 event host per langkah', '≥ 95% koneksi cocok', '10% label diperiksa', 'graph DARPA'].map((c) => (
              <span key={c} className="dg-chip tone" style={{ fontSize: '0.55em' }}>✓ {c}</span>
            ))}
          </div>
        )}
        {step === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.4em', height: '100%', alignItems: 'center' }}>
            {[
              ['12', 'modul'],
              [String(LESSON_COUNT), 'pelajaran'],
              ['5', 'skenario'],
              ['7', 'gerbang QC'],
              ['10', 'minggu'],
            ].map(([v, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div className="dg-big" style={{ fontSize: '1.7em' }}>{v}</div>
                <div className="dg-mono" style={{ fontSize: '0.52em' }}>{l}</div>
              </div>
            ))}
          </div>
        )}
        {step === 3 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', gap: '0.7em' }}>
            <div>
              <div className="dg-kicker">Langkah berikutnya</div>
              <div className="dg-title" style={{ fontSize: '0.8em', marginTop: '0.2em' }}>Validasi tambahan untuk DARPA TC E3 & OpTC</div>
              <div className="dg-mono" style={{ fontSize: '0.54em', marginTop: '0.2em' }}>bukan pengganti dataset utama</div>
            </div>
            <span style={{ fontSize: '2em', color: 'var(--tone)' }}>→</span>
            <span className="dg-stamp" style={{ fontSize: '0.55em' }}>akhir M10</span>
          </div>
        )}
      </div>

      <div className="dg-caption" style={{ bottom: '1.2%' }}>
        Jika validasi tidak diperlukan, testbed tidak dibangun. Keputusan itu sah dan sudah diperhitungkan.
      </div>
    </div>
  );
}
