import type { Module } from '../types';

export const m02: Module = {
  id: 'arsitektur',
  num: '02',
  title: 'Arsitektur',
  blurb: 'Empat segmen, satu router, dan sensor yang tidak berada di jalur lalu lintas.',
  tone: 'blue',
  lessons: [
    {
      id: 'empat-segmen',
      title: 'Empat segmen, delapan mesin',
      subtitle: 'Menelusuri topologi testbed dari segmen penyerang sampai pengumpul log.',
      minutes: 11,
      level: 'Dasar',
      stats: [
        { value: '4', label: 'segmen' },
        { value: '8', label: 'VM' },
        { value: '1', label: 'router' },
        { value: '2', label: 'jalur sensor' },
      ],
      outcomes: [
        'Menggambar ulang topologi empat segmen tanpa melihat dokumen',
        'Menjelaskan fungsi setiap segmen dan host di dalamnya',
        'Menyebut aturan firewall antarsegmen yang utama',
        'Membedakan jalur lalu lintas yang diamati dari jalur pengiriman log',
      ],
      legend: [
        { label: 'lalu lintas diamati', color: 'var(--ink)' },
        { label: 'salinan sensor', color: 'var(--violet-2)' },
        { label: 'pengiriman log', color: 'var(--blue-2)' },
      ],
      visual: { kind: 'network', mode: 'architecture' },
      visualNote: 'Prinsipnya: pisahkan yang diamati, yang mengamati, dan jalur log.',
      steps: [
        {
          label: 'Empat segmen',
          title: 'Topologi dalam satu pandangan',
          body: [
            'Testbed meniru organisasi kecil dengan empat segmen: internal, DMZ, penyerang, dan manajemen. Router OPNsense menghubungkan ketiga segmen pertama.',
            'Segmen manajemen hanya dipakai untuk mengalirkan log dan akses administrasi peneliti. Ia sengaja dipisahkan agar pengiriman log tidak ikut terekam sebagai aktivitas yang diamati.',
          ],
          key: 'Empat segmen, tiga fungsi: korban, penyerang, dan jalur kendali.',
        },
        {
          label: 'Penyerang',
          title: 'Segmen penyerang berperan sebagai internet',
          body: [
            'Segmen 10.10.99.0/24 berisi ATK01, mesin Kali Linux yang menjalankan server CALDERA dan alat penyerangan. Segmen ini meniru host di internet.',
            'ATK01 hanya dapat menjangkau layanan web di DMZ. Ia tidak punya rute langsung ke segmen internal, sehingga pergerakan lateral harus melewati host yang sudah dikuasai.',
          ],
          key: 'Penyerang bukan anggota jaringan internal. Ia harus merebut jalan masuk.',
        },
        {
          label: 'DMZ',
          title: 'DMZ adalah titik masuk yang sengaja rentan',
          body: [
            'DMZ 10.10.20.0/24 berisi WEB01, server Nginx dengan aplikasi rentan yang sengaja dipasang. Server ini dapat diakses dari segmen penyerang.',
            'DMZ memiliki akses terbatas ke segmen internal. Keterbatasan inilah yang membuat perpindahan dari WEB01 ke FS01 pada skenario SA2 menjadi peristiwa yang layak dianalisis.',
          ],
          bullets: [
            'WEB01 menjalankan Nginx dan aplikasi uji',
            'auditd merekam eksekusi, berkas, dan soket',
            'Log WEB01 tetap dikirim ke LOG01 lewat segmen manajemen',
          ],
        },
        {
          label: 'Internal',
          title: 'Internal adalah dunia pengguna',
          body: [
            'Segmen internal 10.10.10.0/24 berisi domain controller DC01, dua workstation WS01 dan WS02, serta server berkas FS01. Di sinilah sebagian besar aktivitas normal dan pergerakan lateral terjadi.',
            'Karena workstation saling berkomunikasi melalui bridge internal, sensor jaringan dapat merekam pergerakan antar-workstation — sesuatu yang tidak terlihat jika hanya trafik keluar yang diamati.',
          ],
          key: 'Pergerakan lateral di dalam segmen internal tetap harus terlihat oleh sensor.',
        },
        {
          label: 'Manajemen',
          title: 'Segmen manajemen hanya untuk log dan admin',
          body: [
            'Segmen 10.10.0.0/24 berisi SEN01 dan LOG01. Semua log host, termasuk dari WEB01 di DMZ, dikirim ke LOG01 melalui segmen ini.',
            'Akses peneliti juga masuk lewat segmen manajemen, dengan firewall yang menolak lalu lintas dari segmen lain. Ini memisahkan pekerjaan administrasi dari lingkungan yang diamati.',
          ],
          key: 'Log tidak boleh menumpang jalur yang sedang diukur.',
        },
        {
          label: 'Router',
          title: 'OPNsense mengatur lintas segmen',
          body: [
            'Router OPNsense menerapkan aturan firewall yang menyerupai organisasi umum. Penyerang hanya boleh mengakses layanan web di DMZ, sedangkan DMZ hanya punya akses terbatas ke internal.',
            'Aturan ini bukan sekadar pagar keamanan. Ia membentuk jalur yang harus dilalui serangan, sehingga rantai acuan menjadi masuk akal secara topologi.',
          ],
          bullets: [
            'Penyerang → DMZ: hanya layanan web',
            'DMZ → internal: terbatas',
            'Internal → penyerang: ditolak',
            'Manajemen: akses administrasi terbatas',
          ],
        },
        {
          label: 'Port mirror',
          title: 'SEN01 menerima salinan, bukan lalu lintas asli',
          body: [
            'SEN01 tidak berada di jalur lalu lintas. Ia menerima salinan trafik dari bridge internal dan DMZ melalui port mirroring.',
            'Dengan cara ini sensor dapat melihat trafik antar-workstation dan trafik DMZ tanpa menjadi titik kegagalan. Jika sensor mati, jaringan tetap berjalan; yang hilang hanya visibilitas.',
          ],
          key: 'Sensor di luar jalur: aman untuk jaringan, tetapi harus dipantau agar tidak diam-diam berhenti merekam.',
        },
        {
          label: 'Jalur log',
          title: 'Log dikirim lewat jalur yang terpisah',
          body: [
            'Log host dari seluruh mesin, termasuk WEB01, serta log dari SEN01 dikirim ke LOG01 melalui segmen manajemen. Pengiriman ini tidak melewati jalur yang diamati sensor.',
            'Pemisahan tiga bidang — lalu lintas yang diamati, sensor yang mengamati, dan jalur pengiriman log — adalah inti arsitektur testbed. Tanpa itu, korelasi akan tercemar oleh lalu lintas alat pengumpul itu sendiri.',
          ],
          key: 'Tiga bidang terpisah: observe, observe the observer, dan ship the evidence.',
        },
      ],
    },
    {
      id: 'sensor-di-luar-jalur',
      title: 'Sensor di luar jalur',
      subtitle: 'Mengapa port mirroring lebih tepat daripada sensor inline untuk testbed ini.',
      minutes: 8,
      level: 'Menengah',
      stats: [
        { value: '1', label: 'salinan' },
        { value: '2', label: 'bridge sumber' },
        { value: '0', label: 'titik gagal' },
      ],
      outcomes: [
        'Membandingkan sensor inline dan port mirroring',
        'Menjelaskan cakupan mirroring internal dan DMZ',
        'Menjelaskan mengapa log dikirim lewat segmen manajemen',
        'Menyebut konsekuensi pemisahan bagi validitas korelasi',
      ],
      legend: [
        { label: 'trafik asli', color: 'var(--ink)' },
        { label: 'salinan', color: 'var(--violet-2)' },
        { label: 'log', color: 'var(--blue-2)' },
      ],
      visual: { kind: 'network', mode: 'sensor' },
      visualNote: 'SEN01 melihat salinan; LOG01 menerima log; tidak ada yang berada di jalur data.',
      steps: [
        {
          label: 'Inline?',
          title: 'Sensor inline mengubah jaringan',
          body: [
            'Sensor inline ditempatkan tepat di jalur data. Semua paket melewatinya, sehingga ia bisa memblokir atau memperlambat lalu lintas.',
            'Untuk testbed yang sedang mengukur aktivitas, posisi itu mengubah objek yang diukur. Ia juga menjadi titik kegagalan: jika sensor mati, segmen ikut terputus.',
          ],
          key: 'Mengukur tanpa mengubah: itulah alasan sensor dipindahkan ke luar jalur.',
        },
        {
          label: 'Mirror',
          title: 'Port mirroring menyalin tanpa mengganggu',
          body: [
            'SEN01 menerima salinan seluruh lalu lintas dari bridge internal dan DMZ. Lalu lintas asli tetap mengalir normal.',
            'Karena internal ikut di-mirror, trafik antar-workstation juga terekam. Ini penting untuk melihat pergerakan lateral yang tidak pernah keluar segmen.',
          ],
          bullets: [
            'Bridge internal → salinan ke SEN01',
            'Bridge DMZ → salinan ke SEN01',
            'Trafik asli tidak melewati SEN01',
          ],
        },
        {
          label: 'Log',
          title: 'Log lewat segmen manajemen',
          body: [
            'Agen di setiap host mengirim log ke LOG01 melalui segmen manajemen. Log Zeek dan Suricata dari SEN01 juga dikirim dengan cara yang sama.',
            'Karena jalur ini terpisah dari bridge yang di-mirror, lalu lintas pengiriman log tidak muncul sebagai koneksi yang dianalisis. Data yang masuk ke graph tetap bersih.',
          ],
          key: 'Log adalah metadata tentang kejadian, bukan kejadian yang diamati.',
        },
        {
          label: 'Tiga bidang',
          title: 'Pisahkan yang diamati, pengamat, dan bukti',
          body: [
            'Ada tiga bidang yang harus tetap berbeda: lalu lintas yang diamati, sensor yang mengamati, dan jalur pengiriman log. Arsitektur testbed memisahkan ketiganya secara fisik lewat segmen.',
            'Pemisahan ini membuat korelasi host–jaringan dapat diuji tanpa kontaminasi. Jika log menumpang jalur yang diamati, koneksi ke pengumpul akan ikut menjadi edge di graph dan mengaburkan evaluasi.',
          ],
          key: 'Validitas korelasi dimulai dari topologi, bukan dari algoritma.',
        },
        {
          label: 'Konsekuensi',
          title: 'Yang harus dijaga saat operasional',
          body: [
            'Pemisahan yang baik di atas kertas bisa rusak saat dijalankan. Port mirror harus diperiksa, kapasitas SEN01 harus dipantau, dan jalur log tidak boleh diubah tanpa mencatatnya.',
            'Jika salah satu jalur bercampur, data testbed masih bisa dikumpulkan, tetapi klaim tentang korelasi lintas sumber menjadi lemah. Karena itu konfigurasi ini masuk pemeriksaan kualitas Q5.',
          ],
          bullets: [
            'Periksa port mirror sebelum setiap skenario',
            'Pantau disk dan drops pada SEN01',
            'Catat setiap perubahan jalur log sebagai bagian kondisi eksperimen',
          ],
          note: 'Q5: minimal 95% koneksi pada log host harus cocok dengan catatan Zeek.',
        },
      ],
    },
  ],
};
