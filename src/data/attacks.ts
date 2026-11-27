export type AttackStep = {
  n: number;
  tactic: string;
  technique: string;
  name: string;
  host: string;
  from: string;
  to: string;
  detail: string;
};

export type Attack = {
  code: 'SA1' | 'SA2' | 'SA3';
  name: string;
  tests: string;
  platform: string;
  source: string;
  steps: AttackStep[];
};

export const ATTACKS: Record<'SA1' | 'SA2' | 'SA3', Attack> = {
  SA1: {
    code: 'SA1',
    name: 'Lampiran berbahaya hingga eksfiltrasi',
    tests: 'Korelasi lintas host dan lintas sumber pada rantai lengkap',
    platform: 'Windows',
    source: 'CALDERA',
    steps: [
      {
        n: 1,
        tactic: 'Initial Access',
        technique: 'T1566.001',
        name: 'Spearphishing Attachment',
        host: 'WS01',
        from: '',
        to: 'WS01',
        detail: 'Lampiran berbahaya dibuka di workstation pengguna pertama.',
      },
      {
        n: 2,
        tactic: 'Execution',
        technique: 'T1059.001',
        name: 'PowerShell',
        host: 'WS01',
        from: 'WS01',
        to: 'WS01',
        detail: 'Lampiran menjalankan PowerShell untuk memuat tahap berikutnya.',
      },
      {
        n: 3,
        tactic: 'Persistence',
        technique: 'T1547.001',
        name: 'Registry Run Keys',
        host: 'WS01',
        from: 'WS01',
        to: 'WS01',
        detail: 'Kunci Run ditambahkan agar eksekusi bertahan setelah reboot.',
      },
      {
        n: 4,
        tactic: 'Discovery',
        technique: 'T1082 · T1087',
        name: 'System & Account Discovery',
        host: 'WS01',
        from: 'WS01',
        to: 'WS01',
        detail: 'Penyerang memetakan sistem dan akun yang tersedia.',
      },
      {
        n: 5,
        tactic: 'Credential Access',
        technique: 'T1003.001',
        name: 'LSASS Memory',
        host: 'WS01',
        from: 'WS01',
        to: 'WS01',
        detail: 'Memori LSASS dibaca untuk mengambil kredensial domain.',
      },
      {
        n: 6,
        tactic: 'Lateral Movement',
        technique: 'T1021.002',
        name: 'SMB / Windows Admin Shares',
        host: 'WS01 → WS02, DC01',
        from: 'WS01',
        to: 'WS02',
        detail: 'Kredensial yang sama dipakai untuk bergerak ke WS02 dan DC01.',
      },
      {
        n: 7,
        tactic: 'Collection',
        technique: 'T1560.001',
        name: 'Archive via Utility',
        host: 'DC01',
        from: 'DC01',
        to: 'DC01',
        detail: 'Data dikumpulkan dan diarsipkan di domain controller.',
      },
      {
        n: 8,
        tactic: 'Exfiltration',
        technique: 'T1041',
        name: 'Exfiltration Over C2 Channel',
        host: 'DC01 → ATK01',
        from: 'DC01',
        to: 'ATK01',
        detail: 'Arsip dikirim keluar melalui kanal command and control.',
      },
    ],
  },
  SA2: {
    code: 'SA2',
    name: 'Dari server web ke server internal',
    tests: 'Korelasi dari DMZ ke segmen internal; mirip CADETS di DARPA TC E3',
    platform: 'Linux',
    source: 'CALDERA / Atomic Red Team',
    steps: [
      {
        n: 1,
        tactic: 'Initial Access',
        technique: 'T1190',
        name: 'Exploit Public-Facing Application',
        host: 'WEB01',
        from: 'ATK01',
        to: 'WEB01',
        detail: 'Aplikasi web rentan pada DMZ dieksploitasi dari segmen penyerang.',
      },
      {
        n: 2,
        tactic: 'Execution',
        technique: 'T1059.004',
        name: 'Unix Shell',
        host: 'WEB01',
        from: 'WEB01',
        to: 'WEB01',
        detail: 'Shell Unix diperoleh melalui aplikasi yang dieksploitasi.',
      },
      {
        n: 3,
        tactic: 'Command and Control',
        technique: 'T1105',
        name: 'Ingress Tool Transfer',
        host: 'WEB01',
        from: 'ATK01',
        to: 'WEB01',
        detail: 'Payload tambahan diunduh ke server web.',
      },
      {
        n: 4,
        tactic: 'Privilege Escalation',
        technique: 'T1068',
        name: 'Exploitation for Privilege Escalation',
        host: 'WEB01',
        from: 'WEB01',
        to: 'WEB01',
        detail: 'Hak akses dinaikkan menjadi root di WEB01.',
      },
      {
        n: 5,
        tactic: 'Lateral Movement',
        technique: 'T1021.004',
        name: 'SSH',
        host: 'WEB01 → FS01',
        from: 'WEB01',
        to: 'FS01',
        detail: 'Akses SSH dipakai menuju server berkas di segmen internal.',
      },
      {
        n: 6,
        tactic: 'Defense Evasion',
        technique: 'T1070.004',
        name: 'File Deletion',
        host: 'FS01',
        from: 'FS01',
        to: 'FS01',
        detail: 'Jejak berkas dihapus di server tujuan.',
      },
    ],
  },
  SA3: {
    code: 'SA3',
    name: 'Serangan senyap tanpa malware jelas',
    tests: 'Akun valid, scheduled task, dan C2 bervolume kecil',
    platform: 'Windows',
    source: 'CALDERA',
    steps: [
      {
        n: 1,
        tactic: 'Initial Access',
        technique: 'T1078',
        name: 'Valid Accounts',
        host: 'WS02',
        from: 'ATK01',
        to: 'WS02',
        detail: 'Akun yang sah dipakai masuk tanpa eksploitasi.',
      },
      {
        n: 2,
        tactic: 'Persistence',
        technique: 'T1053.005',
        name: 'Scheduled Task',
        host: 'WS02',
        from: 'WS02',
        to: 'WS02',
        detail: 'Scheduled task menjaga eksekusi tetap hidup.',
      },
      {
        n: 3,
        tactic: 'Command and Control',
        technique: 'T1071.001',
        name: 'Web Protocols',
        host: 'WS02 → ATK01',
        from: 'WS02',
        to: 'ATK01',
        detail: 'Beacon C2 kecil dan berkala menyamar sebagai lalu lintas web.',
      },
      {
        n: 4,
        tactic: 'Discovery',
        technique: 'T1018',
        name: 'Remote System Discovery',
        host: 'WS02',
        from: 'WS02',
        to: 'WS02',
        detail: 'Penyerang memindai sistem lain yang dapat dijangkau.',
      },
      {
        n: 5,
        tactic: 'Lateral Movement',
        technique: 'T1021.002',
        name: 'SMB / Windows Admin Shares',
        host: 'WS02 → FS01',
        from: 'WS02',
        to: 'FS01',
        detail: 'Perpindahan lateral memakai share administratif.',
      },
    ],
  },
};

export const TACTIC_COLORS: Record<string, string> = {
  'Initial Access': 'var(--tactic-initial)',
  Execution: 'var(--tactic-execution)',
  Persistence: 'var(--tactic-persistence)',
  Discovery: 'var(--tactic-discovery)',
  'Credential Access': 'var(--tactic-credential)',
  'Lateral Movement': 'var(--tactic-lateral)',
  Collection: 'var(--tactic-collection)',
  Exfiltration: 'var(--tactic-exfiltration)',
  'Command and Control': 'var(--tactic-c2)',
  'Privilege Escalation': 'var(--tactic-privilege)',
  'Defense Evasion': 'var(--tactic-evasion)',
};
