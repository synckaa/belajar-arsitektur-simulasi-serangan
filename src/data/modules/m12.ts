import type { Module } from '../types';

export const m12: Module = {
  id: 'checklist',
  num: '12',
  title: 'Daftar Periksa',
  blurb: 'Lima fase dari server kosong sampai dataset yang siap dipakai.',
  tone: 'lime',
  lessons: [
    {
      id: 'lima-fase',
      title: 'Lima fase pelaksanaan',
      subtitle: 'Urutan pekerjaan yang bisa dicentang dan diaudit.',
      minutes: 8,
      level: 'Dasar',
      stats: [
        { value: '5', label: 'fase' },
        { value: '20', label: 'butir' },
        { value: '10', label: 'minggu' },
      ],
      outcomes: [
        'Menyebut lima fase pelaksanaan',
        'Mengurutkan pekerjaan dari persiapan sampai penyerahan',
        'Menjelaskan pentingnya snapshot dan ekspor laporan',
        'Menggunakan daftar periksa sebagai alat audit',
      ],
      visual: { kind: 'checklist' },
      visualNote: 'Centang setiap butir. Daftar ini mengikuti urutan dependensi, bukan urutan dokumen.',
      steps: [
        {
          label: 'Persiapan',
          title: 'Fase 1 — Server dan izin',
          body: [
            'Fase pertama memastikan server memenuhi spesifikasi minimum, memperoleh izin penggunaan, dan memasang fondasi virtualisasi.',
            'Proxmox VE dipasang dan bridge virtual untuk empat segmen dibuat. OPNsense dipasang dan aturan firewall antarsegmen diterapkan.',
          ],
          bullets: [
            'Verifikasi spesifikasi server dan izin',
            'Pasang Proxmox VE dan empat bridge',
            'Pasang OPNsense dan aturan firewall',
          ],
        },
        {
          label: 'Lingkungan',
          title: 'Fase 2 — Domain dan host',
          body: [
            'DC01 dipasang dan domain Active Directory dibangun dengan akun sintetis. WS01, WS02, FS01, dan WEB01 dipasang; host Windows digabungkan ke domain.',
            'WEB01 diberi aplikasi web rentan yang disengaja. ATK01 dipasang dengan server CALDERA dan Invoke-AtomicRedTeam.',
          ],
          bullets: [
            'DC01 + domain + akun sintetis',
            'WS01, WS02, FS01, WEB01',
            'Aplikasi rentan di WEB01',
            'ATK01 + CALDERA + Atomic',
          ],
        },
        {
          label: 'Sensor',
          title: 'Fase 3 — Sensor dan log',
          body: [
            'Sysmon dipasang di host Windows, auditd di host Linux. Zeek dan Suricata dipasang di SEN01 dengan port mirroring dari bridge internal dan DMZ.',
            'Wazuh atau Elastic Stack dipasang di LOG01 beserta agen pengirim log. Semua mesin memakai NTP dari LOG01 dan zona waktu UTC.',
          ],
          bullets: [
            'Sysmon + auditd',
            'Zeek + Suricata + port mirror',
            'Wazuh/Elastic + agen',
            'NTP LOG01 + UTC',
            'Uji satu langkah di semua sensor',
          ],
        },
        {
          label: 'Pengumpulan',
          title: 'Fase 4 — Normal dan serangan',
          body: [
            'Snapshot bersih diambil untuk seluruh VM. Aktivitas normal dijalankan 14 hari dengan pemeriksaan Q1 sampai Q3 harian.',
            'Skenario SA1 sampai SA5 dijalankan dua sampai tiga kali dengan snapshot sebelum setiap skenario. Laporan CALDERA dan log Atomic diekspor setelah setiap skenario.',
          ],
          bullets: [
            'Snapshot bersih',
            '14 hari normal + Q1–Q3',
            'SA1–SA5, 2–3 pengulangan',
            'Snapshot sebelum tiap skenario',
            'Ekspor laporan setelah tiap skenario',
          ],
        },
        {
          label: 'Serah',
          title: 'Fase 5 — Label dan penyerahan',
          body: [
            'Pelabelan dilakukan sesuai Bagian 8 dan event kunci ditandai. Pemeriksaan Q4 sampai Q7 dijalankan dan lembar kendali mutu diisi.',
            'Data dikonversi ke format graph yang sama dengan DARPA TC E3. Dataset mentah, dataset terlabel, dan dokumentasi disimpan pada penyimpanan cadangan.',
          ],
          bullets: [
            'Label + event kunci',
            'Q4–Q7 + lembar kendali mutu',
            'Konversi ke graph DARPA',
            'Simpan mentah, terlabel, dokumentasi',
          ],
          note: 'Daftar periksa ini juga tersedia sebagai halaman interaktif di tab “Checklist”.',
        },
      ],
    },
    {
      id: 'siap-atau-belum',
      title: 'Siap atau belum?',
      subtitle: 'Menilai kesiapan testbed dari bukti, bukan dari perasaan.',
      minutes: 6,
      level: 'Dasar',
      stats: [
        { value: '7', label: 'gerbang QC' },
        { value: '20', label: 'butir' },
        { value: '1', label: 'dataset' },
      ],
      outcomes: [
        'Menilai kesiapan dataset dengan kriteria yang jelas',
        'Membedakan “selesai” dan “layak dipakai”',
        'Menjelaskan tiga pilar kesiapan testbed',
        'Menentukan langkah berikutnya setelah dataset siap',
      ],
      visual: { kind: 'readiness' },
      visualNote: 'Kesiapan adalah gabungan kelengkapan, kualitas, dan keterhubungan dengan eksperimen utama.',
      steps: [
        {
          label: 'Tiga pilar',
          title: 'Apa arti “siap”',
          body: [
            'Dataset testbed dianggap siap jika tiga pilar terpenuhi: lingkungan terbangun dan terisolasi, data terkumpul dengan kualitas yang lolos pemeriksaan, serta label dapat digabungkan dengan skema DARPA.',
            'Ketiganya harus ada. Lingkungan tanpa data hanyalah laboratorium; data tanpa label hanyalah arsip; label tanpa kualitas hanyalah klaim.',
          ],
          key: 'Siap berarti dapat dipakai untuk menjawab pertanyaan riset, bukan sekadar selesai dikerjakan.',
        },
        {
          label: 'Gerbang',
          title: 'Bukti yang harus ada',
          body: [
            'Q1 sampai Q7 harus lolos atau memiliki rentang yang ditandai. Setiap langkah serangan harus punya event host berlabel, dan minimal 95% koneksi host harus cocok dengan Zeek.',
            'Lembar kendali mutu harus terisi. Tanpa lembar itu, tim lain tidak bisa menilai kualitas data tanpa mengulang seluruh pemeriksaan.',
          ],
          bullets: [
            'Q1–Q7 tercatat',
            'Setiap langkah punya event host',
            '≥ 95% koneksi cocok',
            '10% label diperiksa ulang',
            'Graph dapat dikonversi ke DARPA',
          ],
        },
        {
          label: 'Rekap',
          title: 'Yang sudah dipelajari',
          body: [
            'Kamu sudah menelusuri seluruh dokumen: tujuan, arsitektur, perangkat, VM, sensor, aktivitas normal, lima skenario, pelabelan, jadwal, validasi, keamanan, dan daftar periksa.',
            'Gunakan halaman “Serangan” untuk mengulang rantai SA1–SA5, “Jadwal” untuk melihat Gantt, dan “Checklist” untuk menandai butir yang sudah dipahami.',
          ],
          key: 'Pemahaman yang baik terlihat dari kemampuan menggambar ulang arsitektur dan menjelaskan setiap keputusan.',
        },
        {
          label: 'Langkah',
          title: 'Setelah dataset siap',
          body: [
            'Dataset siap digunakan pada akhir M10. Langkah berikutnya adalah memakainya sebagai validasi tambahan pada eksperimen DARPA TC E3 dan OpTC, bukan menggantikannya.',
            'Jika validasi tidak diperlukan, testbed tidak dibangun. Keputusan itu sah dan sudah diperhitungkan dalam rencana.',
          ],
          note: 'Sumber: “Skenario Pembangunan Testbed APT”, 29 Oktober 2026. Dokumen ini adalah rencana cadangan untuk Bab III.',
        },
      ],
    },
  ],
};
