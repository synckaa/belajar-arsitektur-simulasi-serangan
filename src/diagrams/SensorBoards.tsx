import { Edge, Tile } from '../components/DiagramKit';

export function SensorGraph({ step }: { step: number }) {
  const sourceOn = (n: number) => step === 0 || step === n;
  const show = (n: number) => step === 0 || step >= n;
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.6%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Dari event ke graph</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Node adalah entitas, edge adalah kejadian</div>
        </div>
        <div style={{ display: 'flex', gap: '0.5em', alignItems: 'center' }}>
          <span className="dg-chip">● proses</span>
          <span className="dg-chip">▭ berkas</span>
          <span className="dg-chip">◇ soket</span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '4%',
          top: '14%',
          width: '22.5%',
          height: '72%',
          border: '1px dashed var(--line-strong)',
          borderRadius: '0.7em',
          background: 'color-mix(in srgb, var(--card) 45%, transparent)',
        }}
      />
      <div className="dg-kicker" style={{ position: 'absolute', left: '5.2%', top: '15.2%' }}>Sensor</div>

      <Tile x={52} y={100} w={190} h={104} on={sourceOn(5) || sourceOn(1)} dim={step !== 0 && step !== 5 && step !== 1}>
        <div className="dg-between">
          <div className="dg-title" style={{ fontSize: '0.82em' }}>Sysmon</div>
          <span className="dg-chip" style={{ fontSize: '0.5em' }}>Windows</span>
        </div>
        <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.25em', lineHeight: 1.55 }}>
          Event 1 · 3 · 7 · 8 · 10<br />11 · 12–14 · 22 · 23
        </div>
        <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.2em', color: 'var(--tone-ink)' }}>
          ProcessGuid · CommandLine
        </div>
      </Tile>
      <Tile x={52} y={216} w={190} h={104} on={sourceOn(5)} dim={step !== 0 && step !== 5}>
        <div className="dg-between">
          <div className="dg-title" style={{ fontSize: '0.82em' }}>auditd</div>
          <span className="dg-chip" style={{ fontSize: '0.5em' }}>Linux</span>
        </div>
        <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.25em', lineHeight: 1.55 }}>
          execve · open · write<br />connect · accept · unlink
        </div>
        <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.2em', color: 'var(--tone-ink)' }}>
          pid · ppid · exe · path
        </div>
      </Tile>
      <Tile x={52} y={332} w={190} h={104} on={sourceOn(6)} dim={step !== 0 && step !== 6}>
        <div className="dg-between">
          <div className="dg-title" style={{ fontSize: '0.82em' }}>Zeek · Suricata</div>
          <span className="dg-chip" style={{ fontSize: '0.5em' }}>jaringan</span>
        </div>
        <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.25em', lineHeight: 1.55 }}>
          conn · dns · http · ssl<br />files · alert · flow
        </div>
        <div className="dg-mono" style={{ fontSize: '0.5em', marginTop: '0.2em', color: 'var(--tone-ink)' }}>
          5-tuple · waktu · durasi
        </div>
      </Tile>

      <div
        style={{
          position: 'absolute',
          left: '31%',
          top: '14%',
          width: '65%',
          height: '72%',
          border: '1px dashed var(--line-strong)',
          borderRadius: '0.7em',
          background: 'color-mix(in srgb, var(--sheet) 35%, transparent)',
        }}
      />
      <div className="dg-kicker" style={{ position: 'absolute', left: '32.2%', top: '15.2%' }}>Graph aktivitas · WS01</div>

      <Tile x={330} y={218} w={180} h={80} on={show(1)} dim={step !== 0 && step < 1}>
        <div className="dg-kicker">● proses</div>
        <div className="dg-title" style={{ fontSize: '0.76em' }}>powershell.exe</div>
        <div className="dg-mono" style={{ fontSize: '0.53em' }}>ProcessGuid · parent</div>
      </Tile>
      <Tile x={560} y={100} w={190} h={62} on={show(2)} dim={step !== 0 && step < 2}>
        <div className="dg-kicker">▭ registry</div>
        <div className="dg-title" style={{ fontSize: '0.72em' }}>Run key</div>
        <div className="dg-mono" style={{ fontSize: '0.5em' }}>Event 12–14</div>
      </Tile>
      <Tile x={560} y={190} w={190} h={62} on={show(2)} dim={step !== 0 && step < 2}>
        <div className="dg-kicker">▭ berkas</div>
        <div className="dg-title" style={{ fontSize: '0.72em' }}>payload.dll</div>
        <div className="dg-mono" style={{ fontSize: '0.5em' }}>Event 11 · write</div>
      </Tile>
      <Tile x={560} y={300} w={190} h={70} on={show(3)} dim={step !== 0 && step < 3}>
        <div className="dg-kicker">◇ soket</div>
        <div className="dg-title" style={{ fontSize: '0.72em' }}>10.10.99.5:443</div>
        <div className="dg-mono" style={{ fontSize: '0.5em' }}>Event 3 · connect</div>
      </Tile>
      <Tile x={790} y={300} w={110} h={70} on={show(3)} dim={step !== 0 && step < 3}>
        <div className="dg-kicker">tujuan</div>
        <div className="dg-title" style={{ fontSize: '0.7em' }}>ATK01</div>
        <div className="dg-mono" style={{ fontSize: '0.48em' }}>C2</div>
      </Tile>

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="sg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        <path d="M 510 245 C 530 190, 540 150, 558 140" className={show(4) ? 'flow hot' : ''} style={{ opacity: show(4) ? 1 : 0.15 }} markerEnd="url(#sg-arrow)" />
        <path d="M 510 258 C 530 240, 540 225, 558 220" className={show(4) ? 'flow hot' : ''} style={{ opacity: show(4) ? 1 : 0.15 }} markerEnd="url(#sg-arrow)" />
        <path d="M 510 274 C 530 300, 540 325, 558 330" className={show(4) ? 'flow hot' : ''} style={{ opacity: show(4) ? 1 : 0.15 }} markerEnd="url(#sg-arrow)" />
        <path d="M 750 335 L 788 335" className={show(4) ? 'flow hot' : ''} style={{ opacity: show(4) ? 1 : 0.15 }} markerEnd="url(#sg-arrow)" />
      </svg>

      <span className="dg-tag" style={{ left: '62%', top: '22.5%', fontSize: '0.5em' }}>persistensi</span>
      <span className="dg-tag" style={{ left: '61.5%', top: '40%', fontSize: '0.5em' }}>akses berkas</span>
      <span className="dg-tag" style={{ left: '62.5%', top: '62.2%', fontSize: '0.5em' }}>koneksi jaringan</span>

      {step === 6 && (
        <div className="dg-tag" style={{ left: '40%', top: '78%', background: 'var(--tone-soft)', borderColor: 'var(--tone-line)', color: 'var(--tone-ink)' }}>
          join: 5-tuple + waktu → proses pemilik koneksi
        </div>
      )}

      <div className="dg-caption" style={{ bottom: '1.6%' }}>
        Alamat dan 5-tuple pada contoh bersifat ilustratif. Tanpa identitas entitas dan waktu, edge tidak bisa dibentuk.
      </div>
    </div>
  );
}

export function SyncJoin({ step }: { step: number }) {
  const aligned = step >= 1;
  const joined = step >= 4;
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.6%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Penyelarasan</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Satu koneksi, tiga catatan, satu kebenaran</div>
        </div>
        <div className="dg-chip tone">&lt; 1 detik · UTC · ms</div>
      </div>

      <Tile x={405} y={54} w={150} h={46} on={step === 1 || step === 0} dim={step > 1}>
        <div className="dg-between">
          <div className="dg-title" style={{ fontSize: '0.7em' }}>LOG01 · NTP</div>
          <span className="dg-chip tone" style={{ fontSize: '0.48em' }}>sumber waktu</span>
        </div>
      </Tile>

      {[
        { name: 'WS01', ip: '10.10.10.0/24', offset: '+0.420 s', x: 85 },
        { name: 'WEB01', ip: '10.10.20.0/24', offset: '−0.310 s', x: 370 },
        { name: 'FS01', ip: '10.10.10.0/24', offset: '+0.180 s', x: 655 },
      ].map((host, i) => (
        <Tile key={host.name} x={host.x} y={128} w={220} h={112} on={step === 3} dim={step === 4}>
          <div className="dg-between">
            <div className="dg-title" style={{ fontSize: '0.88em' }}>{host.name}</div>
            <span className={`dg-chip ${aligned ? 'tone' : ''}`} style={{ fontSize: '0.52em' }}>
              {aligned ? 'tersinkron' : host.offset}
            </span>
          </div>
          <div className="dg-huge" style={{ fontSize: '1.5em', marginTop: '0.15em', letterSpacing: '-0.05em' }}>
            12:00:00<span style={{ fontSize: '0.55em', color: 'var(--muted)' }}>.000</span>
          </div>
          <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.2em' }}>
            {step === 2 ? 'stempel waktu UTC' : step === 3 ? host.ip : aligned ? 'jam disamakan' : 'jam belum disamakan'}
          </div>
          {step === 2 && <span className="dg-chip tone" style={{ fontSize: '0.48em', marginTop: '0.25em' }}>UTC</span>}
        </Tile>
      ))}

      <Tile x={70} y={268} w={820} h={210} on={joined} dim={!joined && step !== 0}>
        <div className="dg-between">
          <div>
            <div className="dg-kicker">Contoh satu koneksi keluar</div>
            <div className="dg-title" style={{ fontSize: '0.9em' }}>
              {joined ? 'Satu event berlabel, tiga sumber' : 'Kunci gabung: 5-tuple + waktu'}
            </div>
          </div>
          <span className="dg-chip tone" style={{ fontSize: '0.5em' }}>10.10.10.11:49152 → 10.10.99.5:443</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.55em', marginTop: '0.55em' }}>
          {[
            { src: 'Sysmon', title: 'powershell.exe', sub: 'ProcessGuid 8F2A · Event 3', tone: 'var(--violet-2)' },
            { src: 'Zeek', title: 'conn.log', sub: 'uid C1x9 · 0.842 s · 4.1 KB', tone: 'var(--blue-2)' },
            { src: 'Suricata', title: 'eve.json', sub: 'alert: possible C2 · flow', tone: 'var(--red-2)' },
          ].map((s) => (
            <div
              key={s.src}
              style={{
                border: '1px solid var(--line)',
                borderRadius: '0.4em',
                padding: '0.45em 0.55em',
                background: 'var(--paper-2)',
                opacity: joined ? 1 : 0.55,
              }}
            >
              <div className="dg-between">
                <span className="dg-kicker" style={{ color: s.tone }}>{s.src}</span>
                <span style={{ width: '0.4em', height: '0.4em', borderRadius: '50%', background: s.tone }} />
              </div>
              <div style={{ fontSize: '0.68em', fontWeight: 800, marginTop: '0.2em' }}>{s.title}</div>
              <div className="dg-mono" style={{ fontSize: '0.5em' }}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: '0.55em',
            padding: '0.45em 0.6em',
            border: '1px solid var(--tone-line)',
            borderRadius: '0.4em',
            background: 'var(--tone-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.6em',
          }}
        >
          <div>
            <div className="dg-kicker" style={{ color: 'var(--tone-ink)' }}>Event berlabel</div>
            <div style={{ fontSize: '0.66em', fontWeight: 700 }}>
              SA1 · step 8 · T1041 · WS01 → ATK01
            </div>
          </div>
          <span className="dg-stamp" style={{ fontSize: '0.52em' }}>label</span>
        </div>
      </Tile>

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="sync-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        {step === 1 && (
          <>
            <path d="M 430 100 L 210 126" className="flow hot" markerEnd="url(#sync-arrow)" />
            <path d="M 480 100 L 480 126" className="flow hot" markerEnd="url(#sync-arrow)" />
            <path d="M 530 100 L 755 126" className="flow hot" markerEnd="url(#sync-arrow)" />
          </>
        )}
        <path d="M 195 240 L 195 266" className={joined ? 'hot' : 'flow'} style={{ opacity: 0.5 }} />
        <path d="M 480 240 L 480 266" className={joined ? 'hot' : 'flow'} style={{ opacity: 0.5 }} />
        <path d="M 765 240 L 765 266" className={joined ? 'hot' : 'flow'} style={{ opacity: 0.5 }} />
      </svg>

      <div className="dg-tag" style={{ left: '59%', top: '10.2%' }}>
        {step === 2 ? 'semua log dalam UTC · presisi milidetik' : 'NTP · selisih < 1 detik'}
      </div>
      <div className="dg-caption" style={{ bottom: '1.4%' }}>
        Alamat host pada contoh bersifat ilustratif; dokumen menetapkan subnet per segmen. Jika jam melenceng lebih dari δ = 2 detik, korelasi gagal.
      </div>
    </div>
  );
}

const DAYS = Array.from({ length: 20 }, (_, i) => i + 1);

export function ActivityCalendar({ step }: { step: number }) {
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.6%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Periode normal</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Empat belas hari sebelum serangan pertama</div>
        </div>
        <div className="dg-chip tone">normal tetap berjalan saat serangan</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '5%',
          top: '17%',
          width: '90%',
          display: 'grid',
          gridTemplateColumns: 'repeat(20, 1fr)',
          gap: '0.24em',
        }}
      >
        {DAYS.map((d) => {
          const normal = d <= 14;
          const attack = d >= 15;
          const activeNormal = step === 1 || step === 0;
          const activeNight = step === 2;
          const activeAdmin = step === 3;
          const activeAttack = step === 4;
          return (
            <div
              key={d}
              style={{
                border: `1px solid ${d === 14 && step === 4 ? 'var(--red-2)' : normal ? 'var(--line)' : 'var(--line)'}`,
                borderLeft: d === 15 && step === 4 ? '2px solid var(--red-2)' : undefined,
                borderRadius: '0.3em',
                background: attack && step >= 4 ? 'color-mix(in srgb, var(--red-2) 9%, var(--sheet))' : 'var(--sheet)',
                padding: '0.25em 0.14em 0.3em',
                opacity: step === 0 || step >= 1 ? 1 : 0.45,
                transition: '0.3s ease',
              }}
            >
              <div className="dg-mono" style={{ fontSize: '0.48em', textAlign: 'center', color: attack && step >= 4 ? 'var(--red-2)' : 'var(--muted-2)' }}>
                D{d}
              </div>
              <div style={{ height: '15.5em', margin: '0.2em auto 0.25em', width: '76%', background: 'var(--paper-2)', border: '1px solid var(--line-soft)', borderRadius: '0.2em', position: 'relative', overflow: 'hidden' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: '33%',
                    height: '38%',
                    background: normal ? (activeNormal ? 'var(--green-2)' : 'color-mix(in srgb, var(--green-2) 60%, var(--sheet))') : 'color-mix(in srgb, var(--red-2) 30%, var(--sheet))',
                    transition: '0.3s ease',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '20%',
                    right: '20%',
                    bottom: '5%',
                    height: '10%',
                    background: activeNight ? 'var(--violet-2)' : 'color-mix(in srgb, var(--violet-2) 35%, var(--sheet))',
                    borderRadius: 1,
                  }}
                />
                {d % 3 === 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: '36%',
                      top: '18%',
                      width: '28%',
                      height: '8%',
                      background: activeAdmin ? 'var(--orange-2)' : 'color-mix(in srgb, var(--orange-2) 35%, var(--sheet))',
                    }}
                  />
                )}
                {attack && step >= 4 && (
                  <div style={{ position: 'absolute', left: '30%', right: '30%', top: '78%', height: '9%', background: 'var(--red-2)' }} />
                )}
              </div>
              <div className="dg-mono" style={{ fontSize: '0.42em', textAlign: 'center', color: 'var(--muted-2)' }}>
                {normal ? 'normal' : 'serangan'}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', left: '5%', top: '66%', width: '90%', display: 'flex', gap: '1em', flexWrap: 'wrap' }}>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--green-2)' }} /> jam kerja 08–17</span>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--violet-2)' }} /> tugas malam</span>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--orange-2)' }} /> admin mirip serangan</span>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--red-2)' }} /> langkah serangan</span>
      </div>

      <div style={{ position: 'absolute', left: '5%', top: '74%', width: '90%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5em' }}>
        {[
          ['D1–D14', 'data latih', 'dua minggu penuh, tidak dipotong'],
          ['D15+', 'serangan dimulai', 'setelah periode normal'],
          ['normal', 'tetap berjalan', 'serangan tersamar di antara aktivitas'],
        ].map(([code, title, sub], i) => (
          <div
            key={code}
            style={{
              border: `1px solid ${step >= 4 || step === 0 ? 'var(--tone-line)' : 'var(--line)'}`,
              background: step >= 4 || step === 0 ? 'var(--tone-soft)' : 'var(--sheet)',
              borderRadius: '0.4em',
              padding: '0.45em 0.55em',
              transition: '0.3s ease',
            }}
          >
            <div className="dg-between">
              <span className="dg-chip" style={{ fontSize: '0.46em' }}>{code}</span>
              <span className="dg-mono" style={{ fontSize: '0.44em' }}>0{i + 1}</span>
            </div>
            <div style={{ fontSize: '0.66em', fontWeight: 800, marginTop: '0.2em' }}>{title}</div>
            <div className="dg-mono" style={{ fontSize: '0.46em', marginTop: '0.1em' }}>{sub}</div>
          </div>
        ))}
      </div>

      {step === 5 && (
        <div className="dg-tag" style={{ left: '36%', top: '91%', background: 'var(--tone-soft)', borderColor: 'var(--tone-line)', color: 'var(--tone-ink)' }}>
          jadwal dan parameter skrip didokumentasikan agar periode normal dapat direproduksi
        </div>
      )}

      <div className="dg-caption" style={{ bottom: '1.1%' }}>
        D1–D14 adalah data latih. Hari serangan dimulai setelah periode ini, sementara aktivitas normal terus berjalan.
      </div>
    </div>
  );
}

const HOURS = Array.from({ length: 25 }, (_, i) => i);

const LANES = [
  { name: 'WS01', blocks: [{ from: 8, to: 12, label: 'dokumen · web', kind: 'work' }, { from: 13, to: 17, label: 'surel · unduh', kind: 'work' }, { from: 10.6, to: 11.1, label: 'admin: PowerShell', kind: 'admin' }] },
  { name: 'WS02', blocks: [{ from: 8, to: 11.5, label: 'login · dokumen', kind: 'work' }, { from: 12.5, to: 17, label: 'web · FS', kind: 'work' }, { from: 14, to: 14.8, label: 'admin: RDP', kind: 'admin' }] },
  { name: 'DC01', blocks: [{ from: 7.8, to: 17.2, label: 'autentikasi · DNS', kind: 'sync' }] },
  { name: 'FS01', blocks: [{ from: 0, to: 2, label: 'backup', kind: 'night' }, { from: 8, to: 17, label: 'kueri · berkas', kind: 'work' }] },
  { name: 'WEB01', blocks: [{ from: 0, to: 24, label: 'permintaan HTTP dari segmen penyerang', kind: 'web' }] },
];

export function ActivityDay({ step }: { step: number }) {
  const kindColor: Record<string, string> = {
    work: 'var(--green-2)',
    admin: 'var(--orange-2)',
    sync: 'var(--violet-2)',
    night: 'var(--violet-2)',
    web: 'var(--blue-2)',
  };
  const adminEvents = [
    { host: 'WS01', from: 10.6, to: 11.2, label: 'PowerShell', step: 1 },
    { host: 'WS02', from: 14, to: 14.8, label: 'RDP', step: 2 },
    { host: 'FS01', from: 16, to: 16.8, label: 'SMB copy', step: 3 },
  ];
  const lanes = [
    { name: 'WS01', blocks: [{ from: 8, to: 12, label: 'docs · web', kind: 'work' }, { from: 13, to: 17, label: 'email · unduh', kind: 'work' }, { from: 10.6, to: 11.2, label: 'PowerShell', kind: 'admin' }] },
    { name: 'WS02', blocks: [{ from: 8, to: 11.5, label: 'login · docs', kind: 'work' }, { from: 12.5, to: 17, label: 'web · FS', kind: 'work' }, { from: 14, to: 14.8, label: 'RDP', kind: 'admin' }] },
    { name: 'DC01', blocks: [{ from: 7.8, to: 17.2, label: 'autentikasi · DNS', kind: 'sync' }] },
    { name: 'FS01', blocks: [{ from: 0, to: 2, label: 'backup', kind: 'night' }, { from: 8, to: 17, label: 'kueri · berkas', kind: 'work' }, { from: 16, to: 16.8, label: 'SMB copy', kind: 'admin' }] },
    { name: 'WEB01', blocks: [{ from: 0, to: 24, label: 'permintaan HTTP dari segmen penyerang', kind: 'web' }] },
  ];

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.6%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Ritme harian</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Aktivitas sah yang menyerupai serangan</div>
        </div>
        <div className="dg-chip" style={{ color: 'var(--orange-2)', borderColor: 'var(--orange-2)' }}>68% false positive dari alat sah</div>
      </div>

      <div style={{ position: 'absolute', left: '10%', top: '17%', width: '84%', height: '50%' }}>
        <div style={{ position: 'relative', height: '100%', borderLeft: '1px solid var(--line-strong)', borderBottom: '1px solid var(--line-strong)' }}>
          {Array.from({ length: 13 }, (_, i) => i * 2).map((h) => (
            <div key={h} style={{ position: 'absolute', left: `${(h / 24) * 100}%`, top: 0, bottom: 0, borderLeft: h % 4 === 0 ? '1px solid var(--line)' : '1px dashed var(--line-soft)' }}>
              <span className="dg-mono" style={{ position: 'absolute', top: '-1.5em', transform: 'translateX(-50%)', fontSize: '0.46em' }}>{h.toString().padStart(2, '0')}</span>
            </div>
          ))}
          {lanes.map((lane, li) => (
            <div key={lane.name} style={{ position: 'absolute', left: 0, right: 0, top: `${li * 20}%`, height: '20%', background: li % 2 === 0 ? 'color-mix(in srgb, var(--card) 36%, transparent)' : 'transparent' }}>
              <span className="dg-mono" style={{ position: 'absolute', left: '-5.2em', top: '50%', transform: 'translateY(-50%)', fontSize: '0.55em', fontWeight: 700 }}>{lane.name}</span>
              {lane.blocks.map((b, bi) => {
                const admin = b.kind === 'admin';
                const adminEvent = admin ? adminEvents.find((e) => e.label === b.label) : undefined;
                const isActive = adminEvent ? step === 0 || step === 4 || step === adminEvent.step : false;
                const showLabel = !admin && b.to - b.from >= 2;
                return (
                  <div
                    key={bi}
                    title={`${b.label} · ${b.from.toFixed(1)}–${b.to.toFixed(1)}`}
                    style={{
                      position: 'absolute',
                      left: `${(b.from / 24) * 100}%`,
                      width: `${((b.to - b.from) / 24) * 100}%`,
                      top: admin ? '54%' : '12%',
                      height: admin ? '30%' : '44%',
                      background: admin
                        ? isActive
                          ? 'var(--orange-2)'
                          : 'color-mix(in srgb, var(--orange-2) 48%, var(--sheet))'
                        : kindColor[b.kind],
                      border: `1px solid color-mix(in srgb, var(--ink) 20%, transparent)`,
                      borderRadius: '0.2em',
                      boxShadow: admin && isActive ? '0 0 0 0.14em color-mix(in srgb, var(--orange-2) 28%, transparent)' : 'none',
                      transition: '0.3s ease',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 0.25em',
                      fontSize: '0.46em',
                      color: '#1d1b18',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {showLabel ? b.label : ''}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', left: '10%', top: '70.5%', width: '84%', display: 'flex', gap: '0.7em', flexWrap: 'wrap' }}>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--green-2)' }} /> kerja</span>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--orange-2)' }} /> admin sah</span>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--violet-2)' }} /> backup / malam</span>
        <span className="dg-chip"><span style={{ width: '0.5em', height: '0.5em', background: 'var(--blue-2)' }} /> web</span>
      </div>

      <div style={{ position: 'absolute', left: '10%', top: '77.5%', width: '84%', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5em' }}>
        {adminEvents.map((e) => {
          const active = step === 0 || step === 4 || step === e.step;
          return (
            <div
              key={e.label}
              style={{
                border: `1px solid ${active ? 'var(--orange-2)' : 'var(--line)'}`,
                background: active ? 'color-mix(in srgb, var(--orange-2) 16%, var(--sheet))' : 'var(--sheet)',
                borderRadius: '0.4em',
                padding: '0.4em 0.55em',
                opacity: active ? 1 : 0.5,
                transition: '0.3s ease',
              }}
            >
              <div className="dg-between">
                <span className="dg-kicker">{e.host}</span>
                <span className="dg-mono" style={{ fontSize: '0.44em' }}>{String(Math.floor(e.from)).padStart(2, '0')}.{Math.round((e.from % 1) * 60).toString().padStart(2, '0')}</span>
              </div>
              <div style={{ fontSize: '0.64em', fontWeight: 800, marginTop: '0.15em' }}>{e.label}</div>
              <div className="dg-mono" style={{ fontSize: '0.45em' }}>aktivitas administrasi sah</div>
            </div>
          );
        })}
      </div>

      <div className="dg-caption" style={{ bottom: '1.1%' }}>
        Tanpa contoh RDP, SMB, dan PowerShell yang sah, model akan menganggap aktivitas admin sebagai serangan.
      </div>
    </div>
  );
}
