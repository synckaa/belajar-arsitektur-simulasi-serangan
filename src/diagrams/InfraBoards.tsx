import { Fragment } from 'react';
import { Edge, Tile } from '../components/DiagramKit';

export function HardwareBoard({ step }: { step: number }) {
  const rows = [
    {
      n: 1,
      label: 'CPU',
      value: '32 inti · 64 thread',
      sub: 'alokasi 28 vCPU · sebagian overcommit',
      bar: <Bar segments={[{ value: 28, color: 'var(--tone)', label: '28 vCPU teralokasi' }, { value: 4, color: 'var(--line)', label: 'cadangan' }]} max={32} />,
    },
    {
      n: 2,
      label: 'RAM',
      value: '128 GB',
      sub: '88 GB untuk 8 VM · 40 GB hypervisor + cadangan',
      bar: <Bar segments={[{ value: 88, color: 'var(--tone)', label: '88 GB teralokasi' }, { value: 40, color: 'var(--line)', label: 'cadangan' }]} max={128} />,
    },
    {
      n: 3,
      label: 'SSD',
      value: '2 TB',
      sub: 'log 14 hari · pcap terpilih · snapshot VM',
      bar: <Bar segments={[{ value: 55, color: 'var(--tone)', label: 'log' }, { value: 25, color: 'var(--violet-2)', label: 'pcap' }, { value: 20, color: 'var(--line)', label: 'snapshot' }]} max={100} />,
    },
    {
      n: 4,
      label: 'HDD',
      value: 'HDD eksternal 4 TB',
      sub: 'dataset mentah · hasil ekspor · dokumentasi',
      bar: <Bar segments={[{ value: 70, color: 'var(--tone)', label: 'dataset' }, { value: 30, color: 'var(--line)', label: 'ruang' }]} max={100} />,
    },
    {
      n: 5,
      label: 'NIC',
      value: '1 port manajemen',
      sub: 'seluruh topologi testbed dibuat sebagai bridge virtual',
      bar: <Bar segments={[{ value: 100, color: 'var(--tone)', label: '1 port' }]} max={100} />,
    },
  ];

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '4.2%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Perangkat keras</div>
          <div className="dg-title" style={{ fontSize: '1.05em' }}>Satu server, delapan tamu</div>
        </div>
        <div className="dg-chip">total alokasi + cadangan 30%</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '15%',
          top: '13%',
          width: '68%',
          height: '78%',
          border: '1.5px solid var(--line-strong)',
          borderRadius: '1em',
          background: 'color-mix(in srgb, var(--card) 72%, transparent)',
          boxShadow: '0 0.35em 0 color-mix(in srgb, var(--ink) 6%, transparent)',
        }}
      />
      <div style={{ position: 'absolute', left: '17%', top: '14.6%', display: 'flex', alignItems: 'center', gap: '0.5em' }}>
        <span className="live-dot" />
        <span className="dg-kicker" style={{ fontSize: '0.66em' }}>Server fisik · hypervisor</span>
        <span className="dg-chip tone">Proxmox VE</span>
      </div>

      {rows.map((r, i) => {
        const on = step === 0 || step === r.n;
        return (
          <div
            key={r.label}
            style={{
              position: 'absolute',
              left: '17.5%',
              top: `${27 + i * 12.6}%`,
              width: '65%',
              height: '10.4%',
              display: 'flex',
              alignItems: 'center',
              gap: '0.7em',
              padding: '0.45em 0.6em',
              border: `1px solid ${on && step !== 0 ? 'var(--tone)' : 'var(--line)'}`,
              borderRadius: '0.5em',
              background: on && step !== 0 ? 'var(--tone-soft)' : 'var(--sheet)',
              opacity: step === 0 || on ? 1 : 0.38,
              transition: '0.3s ease',
            }}
          >
            <span
              style={{
                width: '2.1em',
                height: '2.1em',
                display: 'grid',
                placeItems: 'center',
                borderRadius: '0.35em',
                border: '1px solid var(--line)',
                background: 'var(--paper-2)',
                fontSize: '0.62em',
                fontWeight: 800,
                flex: '0 0 auto',
              }}
            >
              {r.label.slice(0, 4).toUpperCase()}
            </span>
            <div style={{ flex: '0 0 10.5em' }}>
              <div style={{ fontSize: '0.72em', fontWeight: 800 }}>{r.value}</div>
              <div className="dg-mono" style={{ fontSize: '0.56em' }}>{r.sub}</div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>{r.bar}</div>
            <span className={`dg-chip ${on && step !== 0 ? 'tone' : ''}`} style={{ fontSize: '0.55em' }}>{r.label}</span>
          </div>
        );
      })}

      <div className="dg-tag" style={{ left: '17.6%', top: '89%' }}>
        spesifikasi minimum · cadangan ±30%
      </div>
      <div className="dg-tag" style={{ left: '70%', top: '89%' }}>
        SSD 2 TB + HDD 4 TB
      </div>
    </div>
  );
}

function Bar({ segments, max }: { segments: { value: number; color: string; label?: string }[]; max: number }) {
  return (
    <div style={{ display: 'flex', gap: 2, height: '0.5em', width: '100%' }}>
      {segments.map((s, i) => (
        <div
          key={i}
          title={s.label}
          style={{
            width: `${(s.value / max) * 100}%`,
            background: s.color,
            borderRadius: 2,
            border: '1px solid color-mix(in srgb, var(--ink) 12%, transparent)',
            transition: '0.4s ease',
          }}
        />
      ))}
    </div>
  );
}

const STACK = [
  { n: 8, title: 'Sinkronisasi waktu', tools: 'NTP internal di LOG01 · UTC milidetik', tag: 'waktu', tone: true },
  { n: 7, title: 'Aktivitas normal', tools: 'Skrip Python / PowerShell · kerangka GHOSTS', tag: 'data latih' },
  { n: 6, title: 'Emulasi serangan', tools: 'MITRE CALDERA · Invoke-AtomicRedTeam', tag: 'serangan' },
  { n: 5, title: 'Pengumpul log', tools: 'Wazuh atau Elastic Stack · Winlogbeat / Filebeat', tag: 'LOG01' },
  { n: 4, title: 'Sensor jaringan', tools: 'Zeek (conn, dns, http, ssl, files) · Suricata eve.json', tag: 'SEN01' },
  { n: 3, title: 'Sensor host', tools: 'Sysmon (Windows) · auditd (Linux)', tag: 'host' },
  { n: 2, title: 'Sistem operasi korban', tools: 'Windows Server 2022 · Windows 10/11 · Ubuntu 22.04', tag: 'target' },
  { n: 1, title: 'Router & firewall', tools: 'OPNsense · empat segmen · default deny', tag: 'jaringan' },
  { n: 0, title: 'Hypervisor', tools: 'Proxmox VE · bridge virtual · port mirroring', tag: 'fondasi' },
];

export function StackBoard({ step }: { step: number }) {
  const ordered = STACK;
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '4.2%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Perangkat lunak</div>
          <div className="dg-title" style={{ fontSize: '1.05em' }}>Delapan lapis, satu tumpukan</div>
        </div>
        <div className="dg-chip">pasang dari bawah ke atas</div>
      </div>

      {ordered.map((layer, i) => {
        const active = step === 0 || (layer.n <= 5 ? step === layer.n + 1 : step === 7);
        return (
          <div
            key={layer.title}
            style={{
              position: 'absolute',
              left: '9%',
              top: `${11 + i * 9}%`,
              width: '76%',
              height: '7.8%',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6em',
              padding: '0.3em 0.6em',
              border: `1px solid ${active && step !== 0 ? 'var(--tone)' : 'var(--line-strong)'}`,
              borderRadius: '0.45em',
              background: active && step !== 0 ? 'var(--tone-soft)' : 'var(--sheet)',
              boxShadow: active && step !== 0 ? '0 0.25em 0 color-mix(in srgb, var(--tone) 22%, transparent)' : 'none',
              opacity: step === 0 || active ? 1 : 0.38,
              transform: active && step !== 0 ? 'translateX(0.25em)' : 'none',
              transition: '0.3s ease',
            }}
          >
            <span
              style={{
                width: '1.9em',
                height: '1.9em',
                borderRadius: '0.3em',
                display: 'grid',
                placeItems: 'center',
                background: active && step !== 0 ? 'var(--tone)' : 'var(--paper-2)',
                color: active && step !== 0 ? 'var(--paper)' : 'var(--muted)',
                border: '1px solid var(--line)',
                fontSize: '0.6em',
                fontWeight: 800,
                flex: '0 0 auto',
              }}
            >
              {layer.n}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.75em', fontWeight: 800 }}>{layer.title}</div>
              <div className="dg-mono" style={{ fontSize: '0.57em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{layer.tools}</div>
            </div>
            <span className={`dg-chip ${layer.tone ? 'tone' : ''}`} style={{ fontSize: '0.55em' }}>{layer.tag}</span>
          </div>
        );
      })}

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="stack-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        <path d="M 880 460 L 880 100" className="flow" markerEnd="url(#stack-arrow)" style={{ opacity: 0.55 }} />
        <text x={890} y={285} style={{ fontSize: 8, fill: 'var(--muted)' }} transform="rotate(90 890 285)">graph siap · korelasi</text>
      </svg>
      <div className="dg-caption" style={{ bottom: '1.8%' }}>
        Kesalahan di lapis bawah tidak bisa diperbaiki oleh alat di lapis atas.
      </div>
    </div>
  );
}

const VMS = [
  { name: 'DC01', os: 'Windows Server 2022', seg: 'Internal', role: 'Domain controller, DNS internal', spec: '4 vCPU · 8 GB', sensor: 'Sysmon + Security', n: 1, tag: 'AD' },
  { name: 'WS01', os: 'Windows 11', seg: 'Internal', role: 'Workstation pengguna 1', spec: '2 vCPU · 8 GB', sensor: 'Sysmon', n: 2, tag: 'user' },
  { name: 'WS02', os: 'Windows 10', seg: 'Internal', role: 'Workstation pengguna 2', spec: '2 vCPU · 8 GB', sensor: 'Sysmon', n: 2, tag: 'user' },
  { name: 'FS01', os: 'Ubuntu Server 22.04', seg: 'Internal', role: 'Server berkas dan basis data', spec: '2 vCPU · 4 GB', sensor: 'auditd', n: 3, tag: 'data' },
  { name: 'WEB01', os: 'Ubuntu Server 22.04', seg: 'DMZ', role: 'Nginx + aplikasi rentan', spec: '2 vCPU · 4 GB', sensor: 'auditd', n: 4, tag: 'masuk' },
  { name: 'ATK01', os: 'Kali Linux', seg: 'Penyerang', role: 'Server CALDERA, mesin penyerang', spec: '4 vCPU · 8 GB', sensor: 'tanpa sensor', n: 5, tag: 'merah' },
  { name: 'SEN01', os: 'Ubuntu Server 22.04', seg: 'Manajemen', role: 'Zeek dan Suricata', spec: '4 vCPU · 16 GB', sensor: 'sensor jaringan', n: 6, tag: 'mata' },
  { name: 'LOG01', os: 'Ubuntu Server 22.04', seg: 'Manajemen', role: 'Wazuh/Elastic, server NTP', spec: '8 vCPU · 32 GB', sensor: 'tidak ada', n: 6, tag: 'arsip' },
];

export function VmGrid({ step }: { step: number }) {
  const active = (n: number) => step === 0 || step === n;
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.6%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Delapan mesin virtual</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Satu peran, satu alasan keberadaan</div>
        </div>
        <div className="dg-chip">28 vCPU · 88 GB</div>
      </div>

      {VMS.map((vm, i) => {
        const x = 52 + (i % 4) * 224;
        const y = 70 + Math.floor(i / 4) * 200;
        const on = active(vm.n);
        return (
          <Tile key={vm.name} x={x} y={y} w={208} h={182} on={on && step !== 0} dim={step !== 0 && !on}>
            <div className="dg-between">
              <div className="dg-title" style={{ fontSize: '0.95em' }}>{vm.name}</div>
              <span className={`dg-chip ${vm.seg === 'DMZ' ? 'tone' : ''}`} style={{ fontSize: '0.5em' }}>{vm.seg}</span>
            </div>
            <div className="dg-mono" style={{ fontSize: '0.55em', marginTop: '0.16em' }}>{vm.os}</div>
            <div style={{ fontSize: '0.63em', lineHeight: 1.35, marginTop: '0.4em', minHeight: '2.6em' }}>{vm.role}</div>
            <div style={{ display: 'flex', gap: '0.28em', flexWrap: 'wrap', marginTop: '0.3em' }}>
              <span className="dg-chip" style={{ fontSize: '0.5em' }}>{vm.spec}</span>
              <span className="dg-chip" style={{ fontSize: '0.5em' }}>{vm.tag}</span>
            </div>
            <div
              style={{
                marginTop: '0.4em',
                paddingTop: '0.3em',
                borderTop: '1px dashed var(--line)',
                fontSize: '0.55em',
                color: vm.sensor === 'tanpa sensor' ? 'var(--red-2)' : 'var(--muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3em',
              }}
            >
              <span style={{ width: '0.4em', height: '0.4em', borderRadius: '50%', background: vm.sensor === 'tanpa sensor' ? 'var(--red-2)' : 'var(--green-3)' }} />
              {vm.sensor}
            </div>
          </Tile>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: '5.4%',
          top: '86%',
          width: '89%',
          border: `1px solid ${step === 7 ? 'var(--tone)' : 'var(--line)'}`,
          borderRadius: '0.55em',
          background: step === 7 ? 'var(--tone-soft)' : 'var(--paper-2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.55em 0.9em',
          transition: '0.3s ease',
        }}
      >
        <span className="dg-kicker">Total alokasi</span>
        <div style={{ display: 'flex', gap: '1.4em', alignItems: 'baseline' }}>
          <span><b className="dg-title" style={{ fontSize: '1em' }}>28</b> <span className="dg-mono">vCPU</span></span>
          <span><b className="dg-title" style={{ fontSize: '1em' }}>88</b> <span className="dg-mono">GB RAM</span></span>
          <span><b className="dg-title" style={{ fontSize: '1em' }}>4</b> <span className="dg-mono">segmen</span></span>
        </div>
        <span className="dg-chip tone">8 VM</span>
      </div>

      <div className="dg-caption" style={{ bottom: '0.7%' }}>
        ATK01 sengaja tanpa sensor: yang diamati adalah jejak dari sisi korban dan jaringan.
      </div>
    </div>
  );
}

const SEGMENTS = [
  { name: 'Internal', cidr: '10.10.10.0/24', hosts: 'DC01 · WS01 · WS02 · FS01', color: 'var(--green-3)', n: 1 },
  { name: 'DMZ', cidr: '10.10.20.0/24', hosts: 'WEB01', color: 'var(--blue-2)', n: 2 },
  { name: 'Penyerang', cidr: '10.10.99.0/24', hosts: 'ATK01 · berperan sebagai internet', color: 'var(--red-2)', n: 3 },
  { name: 'Manajemen', cidr: '10.10.0.0/24', hosts: 'SEN01 · LOG01 · akses peneliti', color: 'var(--violet-2)', n: 4 },
];

const MATRIX = [
  ['—', '—', '—', 'log'],
  ['terbatas', '—', '—', 'log'],
  ['tolak', 'web', '—', 'tolak'],
  ['—', '—', '—', '—'],
];

function cellStyle(value: string) {
  if (value === '—') return { color: 'var(--muted-2)', background: 'transparent', borderColor: 'var(--line)' };
  if (value === 'tolak') return { color: 'var(--red-2)', background: 'color-mix(in srgb, var(--red-2) 12%, var(--sheet))', borderColor: 'color-mix(in srgb, var(--red-2) 30%, var(--line))' };
  return { color: 'var(--green-3)', background: 'color-mix(in srgb, var(--green-3) 11%, var(--sheet))', borderColor: 'color-mix(in srgb, var(--green-3) 30%, var(--line))' };
}

export function AddressBoard({ step }: { step: number }) {
  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.6%', top: '3.8%', width: '91%', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="dg-kicker">Pengalamatan</div>
          <div className="dg-title" style={{ fontSize: '1.02em' }}>Empat subnet, aturan yang membentuk jalur</div>
        </div>
        <div className="dg-chip">alamat statis · tabel Bagian 4</div>
      </div>

      {SEGMENTS.map((seg, i) => {
        const on = step === 0 || step === seg.n;
        return (
          <Tile key={seg.name} x={44} y={66 + i * 100} w={340} h={88} on={on && step !== 0} dim={step !== 0 && !on}>
            <div className="dg-between">
              <div className="dg-row">
                <span style={{ width: '0.5em', height: '0.5em', borderRadius: '0.15em', background: seg.color }} />
                <span className="dg-title" style={{ fontSize: '0.86em' }}>{seg.name}</span>
              </div>
              <span className="dg-chip" style={{ fontSize: '0.52em' }}>{seg.cidr}</span>
            </div>
            <div className="dg-mono" style={{ marginTop: '0.3em' }}>{seg.hosts}</div>
          </Tile>
        );
      })}

      <div style={{ position: 'absolute', left: '44%', top: '9.5%', width: '48%' }}>
        <div className="dg-kicker" style={{ marginBottom: '0.3em' }}>Aturan utama · dari → ke</div>
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1fr 1fr 1fr 1fr', gap: '0.22em' }}>
          <div />
          {SEGMENTS.map((s) => (
            <div key={s.name} className="dg-mono" style={{ fontSize: '0.5em', textAlign: 'center', paddingBottom: '0.2em' }}>{s.name}</div>
          ))}
          {MATRIX.map((row, r) => (
            <Fragment key={`row-${r}`}>
              <div className="dg-mono" style={{ fontSize: '0.5em', display: 'flex', alignItems: 'center' }}>{SEGMENTS[r].name}</div>
              {row.map((value, c) => (
                <div
                  key={`${r}-${c}`}
                  style={{
                    ...cellStyle(value),
                    border: '1px solid',
                    borderRadius: '0.3em',
                    textAlign: 'center',
                    fontSize: '0.55em',
                    padding: '0.38em 0.1em',
                    fontWeight: 700,
                    transition: '0.3s ease',
                    opacity: step === 5 || step === 0 ? 1 : 0.45,
                  }}
                >
                  {value}
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      </div>

      <Tile x={430} y={386} w={486} h={90} on={step === 5} dim={step !== 0 && step !== 5}>
        <div className="dg-between">
          <div>
            <div className="dg-kicker">Port mirroring</div>
            <div className="dg-title" style={{ fontSize: '0.82em' }}>Internal + DMZ → SEN01</div>
          </div>
          <span className="dg-chip tone">salinan, bukan inline</span>
        </div>
        <div className="dg-mono" style={{ marginTop: '0.3em' }}>
          Lalu lintas antar-workstation ikut terekam · log semua host lewat manajemen
        </div>
      </Tile>

      <div className="dg-caption" style={{ bottom: '1.2%' }}>
        Hijau = diizinkan, merah = ditolak, — = tidak dirinci dalam dokumen. Matriks ini bukan daftar aturan lengkap.
      </div>
    </div>
  );
}
