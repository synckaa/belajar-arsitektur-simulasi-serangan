import type { Module } from '../types';

export const m10: Module = {
  id: 'validasi',
  num: '10',
  title: 'Validasi',
  blurb: 'Tujuh gerbang kualitas yang harus dilewati data sebelum dipakai.',
  tone: 'cyan',
  lessons: [
    {
      id: 'tujuh-gerbang',
      title: 'Tujuh gerbang kualitas',
      subtitle: 'Q1 sampai Q7: kriteria lolos dan tindakan jika gagal.',
      minutes: 11,
      level: 'Menengah',
      stats: [
        { value: '7', label: 'pemeriksaan' },
        { value: '95%', label: 'ambang Q5' },
        { value: '10%', label: 'sampel Q6' },
      ],
      outcomes: [
        'Menyebut tujuh pemeriksaan kualitas dan tujuannya',
        'Menjelaskan kriteria lolos Q1, Q4, dan Q5',
        'Menentukan tindakan yang tepat saat pemeriksaan gagal',
        'Menjelaskan mengapa Q7 menghubungkan testbed dengan DARPA',
      ],
      visual: { kind: 'qc' },
      visualNote: 'Setiap gerbang punya kriteria lolos dan tindakan perbaikan yang sudah ditentukan.',
      steps: [
        {
          label: 'Tujuh',
          title: 'Data yang belum diuji bukan data',
          body: [
            'Sebelum digunakan dalam eksperimen, data testbed harus lolos tujuh pemeriksaan. Pemeriksaan dilakukan setiap hari selama pengumpulan dan sekali lagi pada akhir pengumpulan.',
            'Tujuannya bukan mencari kesempurnaan, melainkan memastikan data yang dipakai memiliki batas kesalahan yang diketahui. Data yang gagal harus diperbaiki atau dikeluarkan, bukan dipakai diam-diam.',
          ],
          key: 'Kualitas data adalah klaim yang harus dibuktikan, bukan diasumsikan.',
        },
        {
          label: 'Q1',
          title: 'Selisih jam antarmesin',
          body: [
            'Selisih jam harus di bawah 1 detik. Jika gagal, perbaiki NTP dan tandai rentang waktu yang terdampak.',
            'Rentang yang ditandai tidak dihapus otomatis. Ia dicatat agar analisis dapat mengecualikannya atau mengoreksinya secara pascaproses.',
          ],
          bullets: [
            'Kriteria: < 1 detik',
            'Gagal: perbaiki NTP, tandai rentang',
            'Diperiksa harian selama pengumpulan',
          ],
        },
        {
          label: 'Q2',
          title: 'Kelengkapan log per sensor',
          body: [
            'Tidak boleh ada jeda pencatatan lebih dari 5 menit pada jam aktif. Jeda bisa berarti sensor berhenti, disk penuh, atau agen gagal mengirim.',
            'Jika gagal, hari tersebut diulang atau dikeluarkan dari data. Menambal log yang hilang tidak diperbolehkan karena bukti tidak boleh direkonstruksi.',
          ],
          key: 'Log yang hilang tidak bisa diganti dengan ingatan atau inferensi.',
        },
        {
          label: 'Q3',
          title: 'Kebersihan periode normal',
          body: [
            'Tidak boleh ada eksekusi CALDERA atau Atomic Red Team selama 14 hari periode normal. Jika ada, rentang waktu yang terkontaminasi dikeluarkan dari data.',
            'Pemeriksaan ini melindungi asumsi dasar: periode normal benar-benar normal. Satu langkah serangan yang tidak sengaja berjalan dapat merusak data latih.',
          ],
          bullets: [
            'Cek log CALDERA dan Atomic',
            'Cek proses mencurigakan yang terjadwal',
            'Keluarkan rentang terkontaminasi',
          ],
        },
        {
          label: 'Q4',
          title: 'Jejak setiap langkah serangan',
          body: [
            'Setiap langkah harus memiliki minimal satu event host berlabel. Langkah yang berkomunikasi lewat jaringan juga harus memiliki catatan Zeek.',
            'Jika gagal, langkah atau skenario dijalankan ulang. Ini pemeriksaan yang paling langsung menghubungkan skenario dengan ground truth.',
          ],
          key: 'Langkah tanpa jejak bukan langkah yang tidak terdeteksi; ia langkah yang tidak terekam.',
        },
        {
          label: 'Q5',
          title: 'Keberhasilan penyelarasan',
          body: [
            'Minimal 95% koneksi pada log host harus dapat dicocokkan dengan catatan Zeek. Jika gagal, periksa konfigurasi port mirroring dan toleransi waktu.',
            'Ambang 95% memberi ruang untuk koneksi yang memang tidak terlihat, misalnya loopback atau trafik sebelum mirror aktif. Ia tidak memberi ruang untuk kegagalan sistematis.',
          ],
          bullets: [
            'Kriteria: ≥ 95% koneksi cocok',
            'Gagal: periksa mirror dan waktu',
            'Catat koneksi yang tidak cocok beserta alasannya',
          ],
        },
        {
          label: 'Q6',
          title: 'Konsistensi label',
          body: [
            'Pemeriksaan ulang manual terhadap 10% event berlabel tidak boleh menemukan kesalahan sistematis. Kesalahan acak masih mungkin; pola kesalahan yang berulang tidak.',
            'Jika gagal, perbaiki aturan pencocokan pada Bagian 8, lalu periksa ulang sampel. Memperbaiki satu event tanpa memperbaiki aturan hanya memindahkan masalah.',
          ],
          key: 'Perbaiki aturan, bukan gejalanya.',
        },
        {
          label: 'Q7',
          title: 'Kemiripan dengan data DARPA',
          body: [
            'Data harus dapat dikonversi ke format graph yang sama dengan DARPA TC E3. Jika tidak, sesuaikan modul parsing.',
            'Pemeriksaan ini memastikan testbed benar-benar berfungsi sebagai validasi tambahan, bukan dataset terpisah dengan skema yang tidak bisa dibandingkan.',
          ],
          note: 'Hasil seluruh pemeriksaan dicatat dalam lembar kendali mutu yang disertakan bersama dataset.',
        },
      ],
    },
    {
      id: 'kendali-mutu-harian',
      title: 'Kendali mutu harian',
      subtitle: 'Ritme pemeriksaan selama pengumpulan dan jejak yang ditinggalkan.',
      minutes: 6,
      level: 'Dasar',
      stats: [
        { value: '14', label: 'hari pemeriksaan' },
        { value: 'Q1–Q3', label: 'harian' },
        { value: 'Q4–Q7', label: 'akhir' },
      ],
      outcomes: [
        'Membedakan pemeriksaan harian dan akhir',
        'Menjelaskan isi lembar kendali mutu',
        'Menjelaskan fungsi catatan kegagalan',
        'Memahami nilai auditabilitas dataset',
      ],
      visual: { kind: 'qcLedger' },
      visualNote: 'Lembar kendali mutu adalah bukti bahwa dataset layak dipertanggungjawabkan.',
      steps: [
        {
          label: 'Harian',
          title: 'Tiga pemeriksaan setiap hari',
          body: [
            'Selama periode pengumpulan, Q1 sampai Q3 diperiksa setiap hari: selisih jam, kelengkapan log, dan kebersihan periode normal.',
            'Pemeriksaan harian memungkinkan perbaikan sebelum data bertambah banyak. Menunggu sampai akhir berarti kehilangan kesempatan mengulang hari yang bermasalah.',
          ],
          key: 'Semakin cepat kegagalan ditemukan, semakin murah perbaikannya.',
        },
        {
          label: 'Akhir',
          title: 'Empat pemeriksaan di akhir',
          body: [
            'Q4 sampai Q7 dijalankan setelah semua skenario dan pelabelan selesai: jejak langkah, keberhasilan penyelarasan, konsistensi label, dan kemiripan dengan DARPA.',
            'Pemeriksaan akhir tidak menggantikan pemeriksaan harian. Ia memastikan bahwa data yang sudah terkumpul tetap koheren sebagai satu dataset.',
          ],
          bullets: [
            'Q4 — setiap langkah punya event host',
            'Q5 — ≥ 95% koneksi cocok',
            'Q6 — 10% label diperiksa ulang',
            'Q7 — dapat dikonversi ke graph DARPA',
          ],
        },
        {
          label: 'Lembar',
          title: 'Lembar kendali mutu',
          body: [
            'Hasil seluruh pemeriksaan dicatat dalam lembar kendali mutu yang disertakan bersama dataset. Lembar ini mencakup tanggal, pemeriksaan, hasil, tindakan, dan penanggung jawab.',
            'Tanpa lembar ini, penguji hanya bisa percaya pada klaim. Dengan lembar ini, mereka bisa memeriksa jejaknya.',
          ],
          key: 'Dataset yang baik membawa riwayat pemeriksaannya sendiri.',
        },
        {
          label: 'Pertanggungjawaban',
          title: 'Saat penguji mempertanyakan kualitas',
          body: [
            'Lembar kendali mutu menjadi bahan pertanggungjawaban apabila penguji mempertanyakan kualitas data testbed. Ia menunjukkan bahwa kegagalan diketahui, ditindaklanjuti, dan tidak disembunyikan.',
            'Ini juga alasan mengapa rentang yang terkontaminasi ditandai, bukan dihapus. Transparansi lebih bernilai daripada data yang terlihat bersih tetapi tidak dapat diaudit.',
          ],
          note: 'Simpan lembar kendali mutu bersama dataset mentah dan terlabel.',
        },
      ],
    },
  ],
};
