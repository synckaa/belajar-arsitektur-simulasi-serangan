import type { Module } from '../types';

export const m09: Module = {
  id: 'jadwal',
  num: '09',
  title: 'Jadwal',
  blurb: 'Sepuluh minggu dari persiapan server sampai dataset siap dipakai.',
  tone: 'indigo',
  lessons: [
    {
      id: 'sepuluh-minggu',
      title: 'Sepuluh minggu',
      subtitle: 'Urutan pekerjaan, jalur kritis, dan mengapa pelabelan dimulai lebih awal.',
      minutes: 9,
      level: 'Dasar',
      stats: [
        { value: '10', label: 'minggu' },
        { value: '8', label: 'pekerjaan' },
        { value: 'M10', label: 'dataset siap' },
      ],
      outcomes: [
        'Menyusun urutan delapan pekerjaan utama',
        'Menjelaskan mengapa aktivitas normal butuh dua bulan',
        'Menjelaskan tumpang tindih pelabelan dan skenario terakhir',
        'Menempatkan jadwal testbed setelah eksperimen utama',
      ],
      visual: { kind: 'gantt' },
      visualNote: 'Batang abu-abu adalah rentang pekerjaan; berlian biru adalah milestone akhir M10.',
      steps: [
        {
          label: 'Gantt',
          title: 'Satu pandangan sepuluh minggu',
          body: [
            'Pembangunan testbed hingga dataset siap digunakan direncanakan selama sepuluh minggu. Delapan pekerjaan utama tersusun dari persiapan server sampai konversi graph.',
            'Jadwal ini bukan daftar keinginan. Ia menunjukkan dependensi: sensor tidak bisa diuji sebelum jaringan dan VM berdiri, dan aktivitas normal tidak bisa dimulai sebelum sensor teruji.',
          ],
          key: 'Jadwal adalah urutan dependensi, bukan pembagian waktu yang rata.',
        },
        {
          label: 'M1',
          title: 'Persiapan server dan izin',
          body: [
            'Minggu pertama dipakai memastikan server memenuhi spesifikasi minimum dan memperoleh izin penggunaan dari pengelola infrastruktur.',
            'Izin bukan formalitas. Tanpa izin, seluruh pekerjaan berikutnya berisiko dihentikan. Karena itu minggu pertama sengaja tidak dipakai untuk hal teknis.',
          ],
          bullets: [
            'Verifikasi CPU, RAM, dan penyimpanan',
            'Izin penggunaan server',
            'Rencana pengujian disampaikan ke pengelola',
          ],
        },
        {
          label: 'M2–M3',
          title: 'Instalasi jaringan dan VM',
          body: [
            'Dua minggu berikutnya dipakai memasang Proxmox VE, membuat bridge virtual untuk empat segmen, memasang OPNsense, dan membangun delapan VM.',
            'Di akhir M3, domain Active Directory harus sudah berdiri dan host Windows sudah bergabung ke domain. WEB01 juga sudah menjalankan aplikasi rentan yang disengaja.',
          ],
          key: 'Jaringan dan VM adalah fondasi; semua pekerjaan lain menunggu keduanya.',
        },
        {
          label: 'M4',
          title: 'Konfigurasi dan uji sensor',
          body: [
            'Sysmon dan auditd dipasang di host, Zeek dan Suricata di SEN01, serta pengumpul log di LOG01. Port mirroring diaktifkan dari bridge internal dan DMZ.',
            'Minggu ini ditutup dengan uji coba satu langkah serangan. Jejaknya harus muncul di semua sensor sebelum periode normal dimulai.',
          ],
          bullets: [
            'Sysmon + auditd',
            'Zeek + Suricata',
            'Wazuh/Elastic + agen',
            'NTP LOG01 dan zona waktu UTC',
            'Uji satu langkah di semua sensor',
          ],
        },
        {
          label: 'M5–M6',
          title: 'Aktivitas normal 14 hari',
          body: [
            'Periode normal berjalan 14 hari berturut-turut. Selama periode ini, pemeriksaan Q1 sampai Q3 dilakukan setiap hari: selisih jam, kelengkapan log, dan kebersihan periode normal.',
            'Dua minggu kalender ini tidak bisa dipersingkat. Ia menentukan kualitas data latih dan karenanya menentukan kualitas seluruh eksperimen.',
          ],
          key: 'Periode normal adalah pekerjaan yang berjalan sendiri, tetapi tetap harus diawasi setiap hari.',
        },
        {
          label: 'M7–M8',
          title: 'Skenario SA1 sampai SA5',
          body: [
            'Lima skenario dijalankan, masing-masing dua sampai tiga kali, dengan snapshot sebelum setiap skenario. Laporan operasi CALDERA dan log eksekusi Atomic diekspor setelah setiap skenario.',
            'Pengulangan dengan hari, jam, dan jeda berbeda memakan waktu. Karena itu alokasi dua minggu lebih realistis daripada menjadwalkan semua skenario dalam beberapa hari.',
          ],
          bullets: [
            'Snapshot sebelum setiap skenario',
            'SA1–SA3 diulang 2–3 kali',
            'SA4 tersebar tiga hari',
            'SA5 mencampur aktivitas sah',
          ],
        },
        {
          label: 'M8–M9',
          title: 'Pelabelan dan kontrol mutu',
          body: [
            'Pelabelan dimulai pada minggu ke-8, bersamaan dengan pengulangan skenario terakhir. Tujuannya agar kesalahan pencocokan ditemukan lebih awal, bukan setelah semua data terkumpul.',
            'Pemeriksaan Q4 sampai Q7 dijalankan setelah pelabelan. Jika ada langkah tanpa event host berlabel, langkah atau skenario harus dijalankan ulang.',
          ],
          key: 'Mulai melabeli lebih awal mengubah kesalahan menjadi perbaikan, bukan post-mortem.',
        },
        {
          label: 'M10',
          title: 'Konversi graph dan dokumentasi',
          body: [
            'Minggu terakhir dipakai mengonversi data ke format graph yang sama dengan DARPA TC E3, menyusun dokumentasi, dan menyimpan dataset mentah serta terlabel ke penyimpanan cadangan.',
            'Dataset dinyatakan siap digunakan pada akhir M10. Jika testbed diputuskan dibangun, jadwal ini sebaiknya diletakkan setelah eksperimen utama DARPA TC E3 dan OpTC berjalan.',
          ],
          note: 'Testbed bersifat opsional; skala dapat dikurangi menjadi 5 VM dan 3 skenario bila waktu tidak mencukupi.',
        },
      ],
    },
  ],
};
