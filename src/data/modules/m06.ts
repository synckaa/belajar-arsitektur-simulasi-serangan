import type { Module } from '../types';

export const m06: Module = {
  id: 'aktivitas-normal',
  num: '06',
  title: 'Aktivitas Normal',
  blurb: 'Data latih yang cukup membosankan untuk dipercaya, tetapi cukup berisik untuk realistis.',
  tone: 'green',
  lessons: [
    {
      id: 'empat-belas-hari',
      title: 'Empat belas hari data latih',
      subtitle: 'Mengapa periode normal menentukan apakah model berguna di dunia nyata.',
      minutes: 9,
      level: 'Dasar',
      stats: [
        { value: '14', label: 'hari' },
        { value: '08–17', label: 'jam kerja' },
        { value: '2–15', label: 'menit jeda' },
      ],
      outcomes: [
        'Menjelaskan fungsi periode normal sebagai data latih',
        'Menyebut pola aktivitas tiap host',
        'Menjelaskan mengapa aktivitas normal tetap berjalan saat serangan',
        'Memahami risiko aktivitas yang terlalu seragam',
      ],
      visual: { kind: 'calendar' },
      visualNote: 'Hari 1–14 adalah periode normal; serangan dimulai setelahnya dan aktivitas normal tetap berjalan.',
      steps: [
        {
          label: 'Data latih',
          title: 'Normal adalah kelas mayoritas',
          body: [
            'Model deteksi belajar dari aktivitas normal. Jika data normalnya sempit, model menganggap hampir semua hal sebagai anomali — atau sebaliknya, menganggap serangan sebagai variasi biasa.',
            'Karena itu periode normal dijalankan 14 hari berturut-turut sebelum serangan pertama. Ia bukan waktu tunggu, melainkan bagian dari eksperimen.',
          ],
          key: 'Kualitas deteksi dibatasi oleh kualitas data normal, bukan oleh banyaknya serangan.',
        },
        {
          label: '14 hari',
          title: 'Mengapa harus dua minggu',
          body: [
            'Dua minggu mencakup dua siklus kerja lengkap, akhir pekan, dan variasi harian. Pola yang lebih pendek membuat model mudah menghafal jam tertentu.',
            'Durasi ini juga memberi cukup contoh untuk autentikasi, pencadangan, pembaruan, dan aktivitas administratif yang jarang terjadi.',
          ],
          bullets: [
            'Hari kerja dan akhir pekan',
            'Jam kerja dan malam',
            'Tugas harian, mingguan, dan insidental',
          ],
        },
        {
          label: 'Pola harian',
          title: 'Ritme tiap host',
          body: [
            'WS01 dan WS02 dipakai login domain, menyunting dokumen, menjelajah situs internal, mengunduh dari FS01, dan mengirim surel internal pada jam kerja 08.00–17.00 dengan jeda acak 2–15 menit.',
            'DC01 mengikuti aktivitas workstation melalui autentikasi, kebijakan grup, dan replikasi DNS. FS01 menjalankan pencadangan malam dan melayani kueri basis data dari WEB01 sepanjang hari.',
          ],
          key: 'Jeda acak mencegah model belajar ritme yang terlalu rapi.',
        },
        {
          label: 'Saat serangan',
          title: 'Normal tidak berhenti',
          body: [
            'Aktivitas normal tetap berjalan selama periode serangan. Ini penting agar serangan tersamar di antara aktivitas biasa, bukan muncul di atas jaringan yang kosong.',
            'Jika normal dihentikan saat serangan, deteksi menjadi terlalu mudah dan hasilnya tidak menggambarkan kondisi nyata.',
          ],
          key: 'Serangan yang terjadi di jaringan kosong bukan ujian yang jujur.',
        },
        {
          label: 'Risiko',
          title: 'Terlalu seragam membuat model rapuh',
          body: [
            'Aktivitas yang terlalu teratur membuat model mendeteksi serangan pada testbed tetapi gagal pada data nyata. Model belajar pola waktu, bukan perilaku.',
            'Solusinya bukan menambah serangan, melainkan menambah variasi normal: waktu, host, volume, dan urutan aktivitas.',
          ],
          bullets: [
            'Variasi jam dan durasi',
            'Variasi host dan volume',
            'Aktivitas administratif yang menyerupai serangan',
            'Pembandingan hasil dengan DARPA TC',
          ],
        },
        {
          label: 'Replikasi',
          title: 'Jadwal dan parameter harus terdokumentasi',
          body: [
            'Aktivitas dijalankan dengan skrip terjadwal. Seluruh jadwal dan parameter skrip didokumentasikan agar periode normal dapat direproduksi.',
            'Tanpa dokumentasi, testbed hanya menghasilkan satu dataset yang tidak bisa diulang. Dengan dokumentasi, ia menjadi eksperimen yang bisa diperiksa dan dibandingkan.',
          ],
          key: 'Reproducibility adalah fitur dataset, bukan lampiran administratif.',
          note: 'Wang (P054, 2025) melaporkan 68% false positive berasal dari alat administrasi yang sah.',
        },
      ],
    },
    {
      id: 'aktivitas-menyerupai-serangan',
      title: 'Aktivitas yang menyerupai serangan',
      subtitle: 'Mengapa administrator sah harus ikut dimasukkan ke data normal.',
      minutes: 7,
      level: 'Menengah',
      stats: [
        { value: '68%', label: 'FP dari alat sah' },
        { value: '3', label: 'contoh utama' },
        { value: '1', label: 'skenario uji' },
      ],
      outcomes: [
        'Menjelaskan mengapa aktivitas admin mirip serangan harus ada',
        'Menyebut tiga contoh aktivitas yang menyerupai serangan',
        'Menghubungkan noise ini dengan SA5',
        'Memahami risiko false positive yang terlalu optimistis',
      ],
      visual: { kind: 'day' },
      visualNote: 'Garis hijau adalah aktivitas sah; garis merah adalah langkah serangan yang menyerupainya.',
      steps: [
        {
          label: '68%',
          title: 'Kebisingan datang dari alat yang sah',
          body: [
            'Wang (P054, 2025) melaporkan bahwa 68% false positive berasal dari alat administrasi yang sah. Alat yang dipakai untuk mengelola jaringan terlihat sangat mirip dengan alat yang dipakai penyerang.',
            'Jika testbed hanya berisi aktivitas pengguna biasa, tingkat false positive akan terlalu optimistis. Model akan terlihat lebih baik daripada kenyataannya.',
          ],
          key: 'False positive yang paling mahal berasal dari aktivitas yang sah, bukan dari serangan.',
        },
        {
          label: 'PowerShell',
          title: 'Administrator menjalankan skrip',
          body: [
            'Administrator sah menjalankan skrip PowerShell untuk inventaris, pembersihan, dan konfigurasi. Penyerang juga memakai PowerShell.',
            'Perbedaan yang tersedia bagi model bukan nama alatnya, melainkan konteks: siapa yang menjalankan, dari mana, setelah autentikasi apa, dan apa yang terjadi sesudahnya.',
          ],
          bullets: [
            'Sertakan eksekusi PowerShell terjadwal',
            'Variasikan akun dan host asal',
            'Catat sebagai aktivitas normal, bukan pengecualian',
          ],
        },
        {
          label: 'RDP',
          title: 'Sesi RDP jarak jauh',
          body: [
            'Administrator membuka sesi RDP ke workstation untuk membantu pengguna. Penyerang memakai RDP untuk pergerakan lateral.',
            'Keduanya menghasilkan koneksi dan logon yang serupa. Tanpa contoh RDP sah, model akan memberi skor tinggi pada setiap sesi jarak jauh.',
          ],
          key: 'Sesi jarak jauh yang sah adalah guru terbaik bagi model tentang pergerakan lateral.',
        },
        {
          label: 'SMB',
          title: 'Menyalin berkas lewat SMB',
          body: [
            'Administrator menyalin berkas melalui SMB untuk distribusi perangkat lunak dan pencadangan. Penyerang menyalin data melalui SMB untuk pengumpulan dan eksfiltrasi.',
            'Sertakan pola salin sah dengan volume, waktu, dan pasangan host yang masuk akal. Dengan begitu, pergerakan lateral tidak otomatis dianggap anomali hanya karena memakai SMB.',
          ],
          bullets: [
            'Distribusi pembaruan terjadwal',
            'Pencadangan malam hari',
            'Akses share administratif oleh tim IT',
          ],
        },
        {
          label: 'SA5',
          title: 'Ujian bagi deteksi dan penjelasan',
          body: [
            'Skenario SA5 secara sengaja mencampur aktivitas administrasi sah dengan sebagian langkah SA1. Tujuannya menguji ketahanan terhadap false positive dan ketepatan penjelasan.',
            'Ini adalah ujian yang paling dekat dengan kenyataan: bukan apakah model bisa mendeteksi serangan yang jelas, melainkan apakah ia bisa membedakan serangan dari pekerjaan sah.',
          ],
          key: 'SA5 menguji dua hal sekaligus: tidak panik pada noise, dan tetap menunjuk bukti yang benar.',
          note: 'Seluruh jadwal dan parameter skrip aktivitas normal didokumentasikan agar dapat direproduksi.',
        },
      ],
    },
  ],
};
