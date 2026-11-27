import type { Module } from '../types';

export const m05: Module = {
  id: 'sensor-log',
  num: '05',
  title: 'Sensor & Log',
  blurb: 'Merekam cukup untuk membentuk node dan edge, lalu menyelaraskannya lintas sumber.',
  tone: 'violet',
  lessons: [
    {
      id: 'event-jadi-graph',
      title: 'Dari event menjadi graph',
      subtitle: 'Apa yang harus direkam setiap sensor agar aktivitas bisa direkonstruksi.',
      minutes: 11,
      level: 'Menengah',
      stats: [
        { value: '3', label: 'jenis node' },
        { value: '3', label: 'jenis edge' },
        { value: '4', label: 'sensor' },
      ],
      outcomes: [
        'Membedakan node proses, berkas, dan soket',
        'Menyebut event Sysmon dan system call auditd yang wajib',
        'Menjelaskan peran lima elemen koneksi',
        'Memetakan event mentah menjadi graph aktivitas',
      ],
      legend: [
        { label: 'proses', color: 'var(--violet-2)' },
        { label: 'berkas', color: 'var(--amber)' },
        { label: 'soket', color: 'var(--blue-2)' },
      ],
      visual: { kind: 'sensorgraph' },
      visualNote: 'Node adalah entitas; edge adalah kejadian. Graph lahir dari keduanya.',
      steps: [
        {
          label: 'Node & edge',
          title: 'Graph terdiri dari dua pertanyaan',
          body: [
            'Graph aktivitas menjawab dua hal: entitas apa yang terlibat (node) dan kejadian apa yang menghubungkannya (edge).',
            'Node yang dipakai konsisten dengan DARPA TC: proses, berkas, dan soket. Edge menggambarkan eksekusi, akses berkas, dan koneksi jaringan.',
          ],
          key: 'Jika sensor tidak merekam identitas entitas dan waktu kejadian, edge tidak bisa dibentuk.',
        },
        {
          label: 'Proses',
          title: 'Proses adalah node yang bergerak',
          body: [
            'Proses diidentifikasi oleh ProcessGuid pada Sysmon atau pid pada auditd, ditambah nama image dan baris perintah.',
            'Relasi induk–anak menyimpan asal eksekusi. Inilah yang membuat penelusuran turunan serangan mungkin: proses anak dari proses berlabel ikut diberi label.',
          ],
          bullets: [
            'Sysmon Event ID 1 — process creation',
            'ProcessGuid, ParentProcessGuid, Image, CommandLine, User',
            'auditd execve, clone, fork — pid, ppid, exe, cwd',
          ],
        },
        {
          label: 'Berkas',
          title: 'Berkas dan registry adalah bukti persistensi',
          body: [
            'Akses dan pembuatan berkas direkam Sysmon Event ID 11, sedangkan registry Event ID 12 sampai 14. Di Linux, auditd merekam open, openat, read, write, unlink, dan rename.',
            'Kunci registry Run dan scheduled task meninggalkan jejak yang menghubungkan proses ke persistensi. Tanpa node berkas dan registry, rantai hanya terlihat sebagai proses yang muncul entah dari mana.',
          ],
          key: 'Persistensi hampir selalu menyentuh berkas atau registry. Rekam keduanya.',
        },
        {
          label: 'Soket',
          title: 'Soket menghubungkan host ke jaringan',
          body: [
            'Soket diidentifikasi oleh lima elemen koneksi: alamat dan port sumber, alamat dan port tujuan, serta protokol. Sysmon Event ID 3 dan 22 merekam koneksi serta kueri DNS.',
            'Di Linux, auditd merekam connect, accept, sendto, dan recvfrom. Soket inilah yang nantinya dicocokkan dengan catatan Zeek dan Suricata.',
          ],
          bullets: [
            'Sysmon 3 — network connection',
            'Sysmon 22 — DNS query',
            'auditd connect, accept, sendto, recvfrom',
          ],
        },
        {
          label: 'Edge',
          title: 'Tiga edge yang membentuk rantai',
          body: [
            'Edge eksekusi menghubungkan proses induk ke proses anak. Edge akses berkas menghubungkan proses ke berkas. Edge koneksi menghubungkan proses ke soket, lalu soket ke tujuan jaringan.',
            'Ketika ketiganya tersedia, perjalanan dari lampiran email ke koneksi keluar bisa dibaca sebagai satu jalur, bukan tiga log terpisah.',
          ],
          key: 'Rantai serangan adalah jalur di graph, bukan urutan baris log.',
        },
        {
          label: 'Sysmon & auditd',
          title: 'Event yang wajib direkam',
          body: [
            'Sysmon harus merekam Event ID 1, 3, 7, 8, 10, 11, 12–14, 22, dan 23. Informasi kuncinya adalah ProcessGuid, ParentProcessGuid, Image, CommandLine, User, serta alamat dan port koneksi.',
            'auditd harus merekam execve, clone, fork, open, openat, read, write, unlink, rename, connect, accept, sendto, dan recvfrom. Informasi kuncinya pid, ppid, exe, cwd, path, dan alamat soket.',
          ],
          note: 'Event 7 (image load) dan 8/10 (akses antarproses) penting untuk mendeteksi injeksi dan pembacaan LSASS.',
        },
        {
          label: 'Zeek & Suricata',
          title: 'Sisi jaringan melengkapi sisi host',
          body: [
            'Zeek menghasilkan conn.log, dns.log, http.log, ssl.log, dan files.log. Suricata menghasilkan eve.json berisi alert dan flow.',
            'Keduanya memberi lima elemen koneksi, waktu mulai, durasi, volume, dan layanan. Informasi ini dicocokkan dengan soket pada Sysmon atau auditd untuk mengetahui proses pemilik koneksi.',
          ],
          key: 'Host memberi “siapa”, jaringan memberi “ke mana”. Korelasi menggabungkan keduanya.',
          bullets: [
            'Zeek: conn, dns, http, ssl, files',
            'Suricata: alert IDS + flow',
            'Kunci gabung: 5-tuple + waktu',
          ],
        },
      ],
    },
    {
      id: 'tiga-syarat-penyelarasan',
      title: 'Tiga syarat penyelarasan',
      subtitle: 'Jam, zona waktu, dan identitas host: prasyarat sebelum korelasi dihitung.',
      minutes: 8,
      level: 'Menengah',
      stats: [
        { value: '<1 s', label: 'selisih jam' },
        { value: 'UTC', label: 'zona waktu' },
        { value: 'ms', label: 'presisi' },
      ],
      outcomes: [
        'Menjelaskan mengapa selisih jam harus di bawah 1 detik',
        'Menyebut tiga syarat teknis penyelarasan',
        'Mencocokkan koneksi Zeek dengan proses pemiliknya',
        'Menjelaskan risiko jika identitas host tidak konsisten',
      ],
      visual: { kind: 'sync' },
      visualNote: 'Satu event jaringan dapat dilacak kembali ke proses, berkas, dan host asalnya.',
      steps: [
        {
          label: 'Masalah jam',
          title: 'Tiga host, tiga jam',
          body: [
            'Setiap host punya jam sendiri. Tanpa sinkronisasi, event yang sebenarnya berurutan bisa tampak terbalik, dan koneksi tidak lagi cocok dengan proses yang membuatnya.',
            'Pada testbed, selisih kecil berdampak besar karena penyelarasan memakai toleransi δ = 2 detik. Jika jam host melenceng lebih dari itu, korelasi lintas sumber gagal secara sistematis.',
          ],
          key: 'Korelasi lintas sumber adalah soal waktu. Jam yang salah membuat bukti yang benar terlihat palsu.',
        },
        {
          label: 'NTP',
          title: 'LOG01 menjadi sumber waktu tunggal',
          body: [
            'Seluruh mesin menggunakan LOG01 sebagai server NTP. Selisih jam antarmesin diperiksa setiap hari dan harus di bawah 1 detik — lebih ketat dari toleransi penyelarasan δ = 2 detik pada Bab III.',
            'Batas 1 detik memberi ruang cadangan. Jika pemeriksaan menemukan selisih lebih besar, rentang waktu yang terdampak harus ditandai agar tidak dipakai sebagai bukti bersih.',
          ],
          bullets: [
            'Satu server NTP: LOG01',
            'Pemeriksaan harian, catat selisih',
            'Ambang: < 1 detik',
            'Jika gagal: perbaiki NTP, tandai rentang terdampak',
          ],
        },
        {
          label: 'UTC',
          title: 'Semua log dalam UTC milidetik',
          body: [
            'Stempel waktu disimpan dalam UTC dengan presisi milidetik. Zona waktu lokal hanya untuk tampilan, tidak pernah untuk penyimpanan.',
            'Konversi zona waktu yang dilakukan belakangan sering menghilangkan informasi dan menimbulkan perbedaan pembulatan. Menyimpan UTC sejak awal menghindari kelas kesalahan itu.',
          ],
          key: 'Satu zona waktu untuk semua sumber. Lokal hanya untuk manusia, UTC untuk mesin.',
        },
        {
          label: 'Identitas host',
          title: 'Nama host dan IP harus konsisten',
          body: [
            'Setiap log membawa nama host dan alamat IP yang sama dengan tabel Bagian 4. Koneksi pada Zeek bisa dicocokkan dengan proses pemiliknya pada Sysmon atau auditd hanya jika identitas ini konsisten.',
            'Perubahan alamat, DHCP, atau nama host yang berbeda antara agen dan sensor akan memutus rantai. Karena itu alamat dibuat statis dan dicatat sebagai bagian kondisi eksperimen.',
          ],
          bullets: [
            'Nama host sama di semua sumber',
            'Alamat IP statis sesuai tabel',
            'Agent dan sensor memakai identitas yang sama',
          ],
        },
        {
          label: 'Gabung',
          title: 'Satu koneksi, tiga catatan',
          body: [
            'Perhatikan satu koneksi keluar dari WS01. Sysmon mencatat proses dan soketnya, Zeek mencatat lima elemen koneksi beserta waktu, dan Suricata mungkin menambahkan alert.',
            'Dengan tiga syarat terpenuhi, ketiganya bisa digabung menjadi satu event berlabel: proses apa, berkas apa yang dibaca, ke mana koneksi pergi, dan pada tahap apa kejadian itu terjadi.',
          ],
          key: 'Penyelarasan yang benar menghasilkan satu kebenaran dari tiga sensor, bukan tiga log yang berserakan.',
          note: 'Prosedur penyelarasan yang sama dipakai pada Subbab 3.5.2 di Bab III.',
        },
      ],
    },
  ],
};
