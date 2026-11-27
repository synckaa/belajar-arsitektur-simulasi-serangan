import type { Module } from '../types';

export const m04: Module = {
  id: 'vm-jaringan',
  num: '04',
  title: 'VM & Jaringan',
  blurb: 'Delapan mesin, empat subnet, dan aturan yang menentukan siapa boleh bicara dengan siapa.',
  tone: 'teal',
  lessons: [
    {
      id: 'delapan-vm',
      title: 'Delapan mesin virtual',
      subtitle: 'Peran, sistem operasi, alokasi, dan sensor pada setiap VM.',
      minutes: 9,
      level: 'Dasar',
      stats: [
        { value: '28', label: 'vCPU' },
        { value: '88 GB', label: 'RAM' },
        { value: '8', label: 'VM' },
        { value: '2', label: 'OS keluarga' },
      ],
      outcomes: [
        'Menyebut peran setiap VM dan segmennya',
        'Mencocokkan sensor host dengan sistem operasinya',
        'Menghitung total vCPU dan RAM',
        'Menjelaskan mengapa ATK01 tidak punya sensor',
      ],
      visual: { kind: 'vms' },
      visualNote: 'Total alokasi: 28 vCPU dan 88 GB RAM. ATK01 sengaja tidak disensor.',
      steps: [
        {
          label: 'Semua VM',
          title: 'Delapan peran yang berbeda',
          body: [
            'Delapan VM bukan delapan salinan mesin yang sama. Masing-masing mengisi peran yang tidak bisa digantikan: domain controller, workstation, server berkas, server web, penyerang, sensor jaringan, dan pengumpul log.',
            'Alokasi sumber daya mengikuti peran. LOG01 paling besar karena menyimpan seluruh log; workstation paling kecil karena hanya menjalankan aktivitas pengguna.',
          ],
          key: 'Setiap VM harus punya alasan keberadaan yang jelas. Jika tidak, ia hanya menambah noise.',
        },
        {
          label: 'DC01',
          title: 'Domain controller dan DNS internal',
          body: [
            'DC01 menjalankan Windows Server 2022 sebagai domain controller dan DNS internal. Ia menjadi pusat autentikasi, kebijakan grup, dan replikasi DNS.',
            'Sensornya adalah Sysmon ditambah log keamanan Windows. Karena hampir semua host melakukan autentikasi ke DC01, log-nya menjadi simpul penting dalam korelasi lintas host.',
          ],
          bullets: [
            '4 vCPU · 8 GB RAM · segmen internal',
            'Peran: domain controller, DNS internal',
            'Sensor: Sysmon, log keamanan Windows',
          ],
        },
        {
          label: 'Workstation',
          title: 'WS01 dan WS02',
          body: [
            'WS01 menjalankan Windows 11, WS02 menjalankan Windows 10. Keduanya adalah workstation pengguna dengan 2 vCPU dan 8 GB RAM.',
            'Dua workstation memberi ruang untuk pergerakan lateral SMB pada SA1 serta aktivitas normal yang bervariasi. Keduanya memakai Sysmon sebagai sensor host.',
          ],
          bullets: [
            'WS01 — Windows 11, target awal SA1',
            'WS02 — Windows 10, target SA3 dan tujuan lateral SA1',
            'Sensor: Sysmon pada keduanya',
          ],
        },
        {
          label: 'FS01',
          title: 'Server berkas dan basis data',
          body: [
            'FS01 menjalankan Ubuntu Server 22.04 sebagai server berkas dan basis data. Ia berada di segmen internal dan memakai auditd sebagai sensor.',
            'FS01 menjadi tujuan pergerakan lateral dari WEB01 pada SA2 dan dari WS02 pada SA3. Karena itu auditd harus merekam open, read, write, rename, dan koneksi soket dengan lengkap.',
          ],
          key: 'Server berkas adalah tempat data berkumpul, sehingga jejak aksesnya harus paling rinci.',
        },
        {
          label: 'WEB01',
          title: 'Server web di DMZ',
          body: [
            'WEB01 menjalankan Ubuntu Server 22.04, Nginx, dan aplikasi rentan yang sengaja dipasang. Ia berada di DMZ dan dapat diakses dari segmen penyerang.',
            'Meskipun berada di DMZ, log WEB01 tetap dikirim ke LOG01 melalui segmen manajemen. Ini memastikan host yang paling mungkin diserang tetap terlihat oleh pengumpul.',
          ],
          bullets: [
            '2 vCPU · 4 GB RAM · segmen DMZ',
            'Nginx + aplikasi rentan yang disengaja',
            'Sensor: auditd',
          ],
        },
        {
          label: 'ATK01',
          title: 'Mesin penyerang tanpa sensor',
          body: [
            'ATK01 menjalankan Kali Linux dan menjadi server CALDERA sekaligus mesin penyerang. Ia berada di segmen 10.10.99.0/24 yang berperan sebagai internet.',
            'ATK01 tidak memiliki sensor. Aktivitas penyerang tetap terekam dari sisi korban dan sensor jaringan; ketiadaan sensor di sini disengaja agar pengamatan berfokus pada apa yang terlihat oleh organisasi.',
          ],
          key: 'Kita tidak mengamati penyerang. Kita mengamati jejak yang ditinggalkannya.',
        },
        {
          label: 'SEN01 & LOG01',
          title: 'Mata dan arsip',
          body: [
            'SEN01 menjalankan Zeek dan Suricata dengan 4 vCPU serta 16 GB RAM. Ia menerima salinan trafik dari bridge internal dan DMZ.',
            'LOG01 menjalankan pengumpul log dan server NTP dengan 8 vCPU serta 32 GB RAM. Ia adalah tujuan semua log dan sumber waktu seluruh testbed.',
          ],
          bullets: [
            'SEN01 — mirror + manajemen, Zeek + Suricata',
            'LOG01 — Wazuh/Elastic + NTP',
            'Tidak ada sensor host pada keduanya; log operasional tetap dikirim ke LOG01',
          ],
        },
        {
          label: 'Total',
          title: 'Angka yang harus cocok',
          body: [
            'Jumlahkan alokasi: 4 + 2 + 2 + 2 + 2 + 4 + 4 + 8 = 28 vCPU. RAM: 8 + 8 + 8 + 4 + 4 + 8 + 16 + 32 = 88 GB.',
            'Angka ini harus cocok dengan kebutuhan server fisik di Bagian 3. Jika salah satu VM ditambah, cadangan 30% harus dihitung ulang.',
          ],
          key: 'Konsistensi angka adalah bagian dari validitas rencana, bukan urusan administratif.',
          note: 'Semua alamat pada kartu mengikuti tabel Bagian 4 dokumen sumber.',
        },
      ],
    },
    {
      id: 'alamat-aturan',
      title: 'Alamat, aturan, dan mirror',
      subtitle: 'Empat subnet dan matriks izin yang membentuk jalur serangan.',
      minutes: 8,
      level: 'Menengah',
      stats: [
        { value: '4', label: 'subnet' },
        { value: '16', label: 'sel aturan' },
        { value: '2', label: 'bridge di-mirror' },
      ],
      outcomes: [
        'Menghafal empat subnet dan fungsinya',
        'Membaca matriks izin antarsegmen',
        'Menjelaskan arti aturan default-deny untuk isolasi',
        'Menjelaskan cakupan port mirroring',
      ],
      visual: { kind: 'addresses' },
      visualNote: 'Hijau = diizinkan, merah = ditolak, garis putus-putus = salinan mirror.',
      steps: [
        {
          label: 'Subnet',
          title: 'Empat alamat, empat fungsi',
          body: [
            'Internal 10.10.10.0/24, DMZ 10.10.20.0/24, penyerang 10.10.99.0/24, dan manajemen 10.10.0.0/24.',
            'Penomoran ini bukan kosmetik. Ia memudahkan pencocokan log: setiap alamat menunjukkan segmen asal, sehingga koneksi lintas segmen langsung terlihat sebagai peristiwa yang perlu dijelaskan.',
          ],
          key: 'Alamat adalah metadata pertama yang dipakai saat menyelaraskan log.',
        },
        {
          label: 'Internal',
          title: '10.10.10.0/24',
          body: [
            'Segmen internal berisi workstation pengguna, domain controller, dan server berkas. Di sinilah aktivitas normal paling padat dan pergerakan lateral paling mungkin terjadi.',
            'Semua host internal mengirim log ke LOG01 lewat segmen manajemen, bukan lewat segmen internal. Dengan begitu, lalu lintas pengiriman log tidak muncul sebagai koneksi internal yang diamati.',
          ],
          bullets: ['DC01 · WS01 · WS02 · FS01', 'Semua host memakai alamat di 10.10.10.0/24', 'Alamat host ditetapkan statis saat instalasi'],
        },
        {
          label: 'DMZ',
          title: '10.10.20.0/24',
          body: [
            'DMZ berisi WEB01, server web yang menjadi titik masuk serangan. Ia dapat dijangkau dari segmen penyerang hanya pada layanan web.',
            'DMZ memiliki akses terbatas ke internal. Aturan ini penting: tanpa akses itu, SA2 tidak bisa berjalan; dengan akses terlalu longgar, topologi tidak lagi menyerupai organisasi nyata.',
          ],
          bullets: ['WEB01 di 10.10.20.0/24', 'Nginx + aplikasi rentan', 'Akses internal terbatas'],
        },
        {
          label: 'Penyerang',
          title: '10.10.99.0/24',
          body: [
            'Segmen penyerang berisi ATK01 dan berperan sebagai internet. Ia tidak memiliki rute ke segmen manajemen maupun ke jaringan kampus.',
            'Karena posisinya di luar, semua akses masuk ke DMZ harus melewati OPNsense. Inilah yang membuat aturan firewall menjadi bagian dari skenario, bukan hanya konfigurasi keamanan.',
          ],
          key: 'Penyerang diizinkan masuk hanya lewat pintu yang memang dirancang terbuka.',
        },
        {
          label: 'Manajemen',
          title: '10.10.0.0/24',
          body: [
            'Segmen manajemen berisi SEN01 dan LOG01. Ia menerima log dari semua host dan menjadi jalur akses peneliti.',
            'Firewall menolak lalu lintas dari segmen lain ke manajemen, kecuali log yang memang diizinkan. Pemisahan ini menjaga jalur bukti tetap bersih dan akses administrasi tetap terkendali.',
          ],
          bullets: ['SEN01 dan LOG01 di 10.10.0.0/24', 'Jalur log dan akses peneliti', 'Firewall menolak segmen lain'],
        },
        {
          label: 'Aturan & mirror',
          title: 'Matriks izin dan cakupan salinan',
          body: [
            'Matriks izin menunjukkan siapa boleh berbicara dengan siapa. Penyerang hanya ke DMZ; DMZ ke internal terbatas; internal tidak boleh keluar; manajemen hanya menerima log dan admin.',
            'Port mirroring mengambil salinan dari bridge internal dan DMZ. Trafik antar-workstation ikut terekam, termasuk pergerakan lateral SMB yang tidak pernah meninggalkan segmen internal.',
          ],
          bullets: [
            'Default deny untuk semua arah yang tidak disebutkan',
            'Mirror internal + DMZ → SEN01',
            'Log semua host + SEN01 → LOG01 lewat manajemen',
            'Periksa aturan sebelum setiap skenario',
          ],
          note: 'Q5 menguji apakah minimal 95% koneksi host dapat dicocokkan dengan catatan Zeek.',
        },
      ],
    },
  ],
};
