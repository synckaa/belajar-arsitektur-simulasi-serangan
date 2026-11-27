import { Edge, Label, Tile } from '../components/DiagramKit';

type Props = { mode: 'architecture' | 'sensor'; step: number };

const HOSTS = [
  { name: 'DC01', os: 'Windows Server 2022', sensor: 'Sysmon + Security', x: 56 },
  { name: 'WS01', os: 'Windows 11', sensor: 'Sysmon', x: 274 },
  { name: 'WS02', os: 'Windows 10', sensor: 'Sysmon', x: 492 },
  { name: 'FS01', os: 'Ubuntu 22.04', sensor: 'auditd', x: 710 },
];

export function NetworkMap({ mode, step }: Props) {
  const arch = mode === 'architecture';
  const all = step === 0;

  const activeSeg = arch
    ? { attacker: step === 1, dmz: step === 2 || step === 6, internal: step === 3 || step === 6, mgmt: step === 4 || step === 6 }
    : { attacker: false, dmz: step === 2, internal: step === 2, mgmt: step >= 1 };

  const routerHot = arch && step === 5;
  const mirrorHot = arch ? step === 6 : step >= 1 && step !== 3;
  const logHot = arch ? step === 7 : step === 3 || step === 4;
  const planes = !arch && step === 4;

  const hostDim = (segment: 'internal' | 'dmz') => {
    if (all) return false;
    if (arch) {
      if (segment === 'internal') return step !== 3 && step !== 6;
      return step !== 2 && step !== 6;
    }
    return step === 1 || step === 3;
  };

  return (
    <div className="dg">
      <div style={{ position: 'absolute', left: '4.2%', top: '3%', width: '92%', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <div className="dg-kicker">Testbed APT · topologi</div>
          <div className="dg-title" style={{ marginTop: 2 }}>
            {arch ? 'Empat segmen, satu router, satu jalur log' : 'Sensor menerima salinan, bukan lalu lintas asli'}
          </div>
        </div>
        <div className="dg-mono" style={{ textAlign: 'right' }}>
          observe · mirror · ship
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '4%',
          top: '10%',
          width: '26%',
          height: '20%',
          border: `1px ${activeSeg.attacker ? 'solid' : 'dashed'} ${activeSeg.attacker ? 'var(--tone)' : 'var(--line-strong)'}`,
          borderRadius: '0.8em',
          background: activeSeg.attacker ? 'var(--tone-soft)' : 'color-mix(in srgb, var(--card) 55%, transparent)',
          transition: '0.35s ease',
        }}
      />
      <div style={{ position: 'absolute', left: '5.2%', top: '11%' }}>
        <div className="dg-kicker">Segmen penyerang</div>
        <div className="dg-mono" style={{ fontSize: '0.7em' }}>10.10.99.0/24</div>
      </div>
      <Tile x={56} y={84} w={218} h={56} on={activeSeg.attacker} dim={!all && !activeSeg.attacker}>
        <div className="dg-between">
          <div className="dg-title">ATK01</div>
          <span className="dg-chip tone">CALDERA</span>
        </div>
        <div className="dg-mono">Kali Linux · penyerang</div>
      </Tile>

      <div
        style={{
          position: 'absolute',
          left: '69.5%',
          top: '10%',
          width: '26%',
          height: '20%',
          border: `1px ${activeSeg.dmz ? 'solid' : 'dashed'} ${activeSeg.dmz ? 'var(--tone)' : 'var(--line-strong)'}`,
          borderRadius: '0.8em',
          background: activeSeg.dmz ? 'var(--tone-soft)' : 'color-mix(in srgb, var(--card) 55%, transparent)',
          transition: '0.35s ease',
        }}
      />
      <div style={{ position: 'absolute', left: '70.5%', top: '11%' }}>
        <div className="dg-kicker">DMZ</div>
        <div className="dg-mono" style={{ fontSize: '0.7em' }}>10.10.20.0/24</div>
      </div>
      <Tile x={670} y={84} w={218} h={56} on={activeSeg.dmz} dim={!all && !activeSeg.dmz}>
        <div className="dg-between">
          <div className="dg-title">WEB01</div>
          <span className="dg-chip tone">Nginx</span>
        </div>
        <div className="dg-mono">Ubuntu 22.04 · aplikasi rentan</div>
      </Tile>

      <Tile x={386} y={74} w={188} h={78} on={routerHot} dim={!all && !routerHot && arch}>
        <div className="dg-kicker">Router</div>
        <div className="dg-title">OPNsense</div>
        <div className="dg-mono">firewall antarsegmen</div>
      </Tile>

      <div
        style={{
          position: 'absolute',
          left: '4%',
          top: '34%',
          width: '92%',
          height: '27%',
          border: `1px ${activeSeg.internal ? 'solid' : 'dashed'} ${activeSeg.internal ? 'var(--tone)' : 'var(--line-strong)'}`,
          borderRadius: '0.8em',
          background: activeSeg.internal ? 'var(--tone-soft)' : 'color-mix(in srgb, var(--card) 55%, transparent)',
          transition: '0.35s ease',
        }}
      />
      <div style={{ position: 'absolute', left: '5.2%', top: '35.2%' }}>
        <div className="dg-kicker">Segmen internal</div>
        <div className="dg-mono" style={{ fontSize: '0.7em' }}>10.10.10.0/24 · workstation, domain, berkas</div>
      </div>
      {HOSTS.map((host, i) => {
        const dim = hostDim('internal');
        const highlight = i === 0 ? activeSeg.internal : activeSeg.internal;
        return (
          <Tile key={host.name} x={host.x} y={238} w={200} h={80} on={highlight && !all} dim={dim}>
            <div className="dg-between">
              <div className="dg-title">{host.name}</div>
              <span className="dg-chip">{host.sensor}</span>
            </div>
            <div className="dg-mono" style={{ marginTop: '0.25em' }}>{host.os}</div>
          </Tile>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: '4%',
          top: '69.5%',
          width: '92%',
          height: '25%',
          border: `1px ${activeSeg.mgmt ? 'solid' : 'dashed'} ${activeSeg.mgmt ? 'var(--tone)' : 'var(--line-strong)'}`,
          borderRadius: '0.8em',
          background: activeSeg.mgmt ? 'var(--tone-soft)' : 'color-mix(in srgb, var(--card) 55%, transparent)',
          transition: '0.35s ease',
        }}
      />
      <div style={{ position: 'absolute', left: '5.2%', top: '70.5%' }}>
        <div className="dg-kicker">Segmen manajemen</div>
        <div className="dg-mono" style={{ fontSize: '0.7em' }}>10.10.0.0/24 · log dan administrasi</div>
      </div>
      <Tile x={120} y={430} w={280} h={78} on={activeSeg.mgmt} dim={!all && !activeSeg.mgmt}>
        <div className="dg-between">
          <div className="dg-title">SEN01</div>
          <span className="dg-chip tone">sensor</span>
        </div>
        <div className="dg-mono">Zeek + Suricata · segmen manajemen</div>
      </Tile>
      <Tile x={560} y={430} w={280} h={78} on={activeSeg.mgmt} dim={!all && !activeSeg.mgmt}>
        <div className="dg-between">
          <div className="dg-title">LOG01</div>
          <span className="dg-chip tone">collector + NTP</span>
        </div>
        <div className="dg-mono">Wazuh / Elastic · segmen manajemen</div>
      </Tile>

      <svg className="dg-svg" viewBox="0 0 960 560" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="nm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        <path
          d="M 290 108 L 380 108"
          className={routerHot ? 'hot' : ''}
          markerEnd="url(#nm-arrow)"
          style={{ opacity: all || activeSeg.attacker || routerHot ? 1 : 0.35 }}
        />
        <path
          d="M 574 108 L 664 108"
          className={routerHot ? 'hot' : ''}
          markerEnd="url(#nm-arrow)"
          style={{ opacity: all || activeSeg.dmz || routerHot ? 1 : 0.35 }}
        />
        <path
          d="M 480 152 L 480 194"
          className={routerHot ? 'hot' : ''}
          markerEnd="url(#nm-arrow)"
          style={{ opacity: all || activeSeg.internal || routerHot ? 1 : 0.35 }}
        />

        <path
          d="M 326 346 L 326 366 L 944 366"
          className={`flow ${mirrorHot ? 'hot mirror' : ''}`}
          style={{ opacity: mirrorHot || all ? 1 : 0.18 }}
        />
        <path
          d="M 944 150 L 944 366"
          className={`flow ${mirrorHot ? 'hot mirror' : ''}`}
          style={{ opacity: mirrorHot || all ? 1 : 0.18 }}
        />
        <path
          d="M 260 366 L 260 430"
          className={`flow ${mirrorHot ? 'hot mirror' : ''}`}
          markerEnd="url(#nm-arrow)"
          style={{ opacity: mirrorHot || all ? 1 : 0.18 }}
        />

        <path
          d="M 700 346 L 700 430"
          className={logHot ? 'hot logline' : ''}
          markerEnd="url(#nm-arrow)"
          style={{ opacity: logHot || all ? 1 : 0.22 }}
        />
        <path
          d="M 400 469 L 556 469"
          className={logHot ? 'hot logline' : ''}
          markerEnd="url(#nm-arrow)"
          style={{ opacity: logHot || all ? 1 : 0.22 }}
        />
        <path
          d="M 920 132 L 938 132 L 938 412 L 840 412 L 840 432"
          className={logHot ? 'hot logline' : 'flow-slow'}
          markerEnd="url(#nm-arrow)"
          style={{ opacity: logHot || all ? 1 : 0.18 }}
        />
      </svg>

      <div className="dg-tag" style={{ left: '34%', top: '28.5%' }}>
        {arch && step === 5 ? 'aturan: web only / terbatas / default deny' : 'OPNsense'}
      </div>
      <div className="dg-tag" style={{ left: '68%', top: '65.6%', color: 'var(--violet-2)' }}>
        port mirror ← internal + DMZ
      </div>
      <div className="dg-tag" style={{ left: '72.5%', top: '61.8%', color: 'var(--blue-2)' }}>
        log host
      </div>
      <div className="dg-tag" style={{ left: '41%', top: '82.2%', color: 'var(--blue-2)' }}>
        log jaringan
      </div>

      {planes && (
        <>
          <div className="dg-tag" style={{ left: '31.5%', top: '56.5%', background: 'var(--ink)', color: 'var(--paper)', borderColor: 'var(--ink)' }}>
            DIAMATI
          </div>
          <div className="dg-tag" style={{ left: '24%', top: '88%', background: 'var(--violet-2)', color: '#fff', borderColor: 'var(--violet-2)' }}>
            MENGAMATI
          </div>
          <div className="dg-tag" style={{ left: '67%', top: '88%', background: 'var(--blue-2)', color: '#fff', borderColor: 'var(--blue-2)' }}>
            BUKTI
          </div>
        </>
      )}
    </div>
  );
}
