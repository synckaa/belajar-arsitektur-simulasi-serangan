import type { Module } from '../types';

export const m11: Module = {
  id: 'keamanan',
  num: '11',
  title: 'Keamanan & Risiko',
  blurb: 'Isolasi, etika, dan risiko yang harus dikendalikan sebelum serangan dijalankan.',
  tone: 'rose',
  lessons: [
    {
      id: 'isolasi',
      title: 'Isolasi tidak bisa ditawar',
      subtitle: 'Lima ketentuan yang harus dipenuhi sebelum testbed menjalankan serangan sungguhan.',
      minutes: 8,
      level: 'Dasar',
      stats: [
        { value: '0', label: 'rute keluar' },
        { value: '100%', label: 'data sintetis' },
        { value: '2', label: 'titik snapshot' },
      ],
      outcomes: [
        'Menjelaskan mengapa isolasi harus diverifikasi, bukan diasumsikan',
        'Menyebut lima ketentuan keamanan dan etika',
        'Menjelaskan fungsi snapshot sebelum periode dan skenario',
        'Menjelaskan kewajiban memberi tahu pengelola infrastruktur',
      ],
      visual: { kind: 'isolation' },
      visualNote: 'Tidak ada jalan keluar dari testbed; peneliti masuk lewat satu pintu manajemen.',
      steps: [
        {
          label: 'Batas',
          title: 'Serangan sungguhan, ruang tertutup',
          body: [
            'Testbed menjalankan teknik serangan sungguhan. Isolasi karena itu bukan lapisan tambahan, melainkan syarat agar eksperimen boleh dilakukan sama sekali.',
            'Segmen internal, DMZ, dan penyerang tidak memiliki rute ke internet maupun ke jaringan kampus. Tidak ada pengecualian untuk kenyamanan operasional.',
          ],
          key: 'Jika ada satu rute keluar, seluruh testbed berubah menjadi risiko keamanan kampus.',
        },
        {
          label: 'Rute',
          title: 'Tidak ada jalan keluar',
          body: [
            'Aturan firewall default menolak semua lalu lintas yang tidak secara eksplisit diizinkan. Segmen penyerang hanya bisa menjangkau layanan web DMZ.',
            'Akses peneliti hanya melalui segmen manajemen, dengan firewall yang menolak lalu lintas dari segmen lain. Pemeriksaan aturan dilakukan sebelum setiap skenario.',
          ],
          bullets: [
            'Default deny untuk semua arah keluar',
            'Penyerang → DMZ: hanya layanan web',
            'Admin → manajemen: terbatas',
            'Periksa aturan sebelum setiap skenario',
          ],
        },
        {
          label: 'Data',
          title: 'Semua akun dan data sintetis',
          body: [
            'Seluruh akun, kata sandi, dan data pada testbed bersifat sintetis. Tidak ada data pribadi atau data institusi yang dimasukkan.',
            'Payload hanya berasal dari CALDERA dan Atomic Red Team. Tidak digunakan malware dari sumber lain. Batas ini menjaga eksperimen tetap dapat dipertanggungjawabkan secara etis.',
          ],
          key: 'Data sintetis melindungi orang; payload terbatas melindungi lingkungan.',
        },
        {
          label: 'Snapshot',
          title: 'Pulih ke kondisi bersih',
          body: [
            'Snapshot setiap mesin virtual diambil sebelum periode normal dan sebelum setiap skenario serangan. Lingkungan dapat dipulihkan ke kondisi bersih setelah setiap pengulangan.',
            'Snapshot juga membuat pengulangan bermakna: skenario kedua dimulai dari kondisi yang sama, bukan dari sisa skenario pertama.',
          ],
          bullets: [
            'Snapshot bersih sebelum periode normal',
            'Snapshot sebelum setiap skenario',
            'Pulihkan setelah skenario selesai',
          ],
        },
        {
          label: 'Izin',
          title: 'Sampaikan sebelum dijalankan',
          body: [
            'Penggunaan server dan rencana pengujian disampaikan kepada pengelola infrastruktur kampus sebelum testbed dijalankan.',
            'Ini bukan sekadar etika. Pengelola perlu tahu bahwa akan ada emulasi serangan, agar insiden yang terdeteksi di jaringan kampus tidak disalahartikan sebagai serangan nyata.',
          ],
          key: 'Izin dan komunikasi adalah kontrol keamanan, bukan formalitas administratif.',
          note: 'Rencana pengujian mencakup waktu, segmen, jenis teknik, dan mekanisme isolasi.',
        },
      ],
    },
    {
      id: 'risiko',
      title: 'Risiko dan mitigasi',
      subtitle: 'Enam risiko yang bisa merusak data atau jadwal, dan cara mengendalikannya.',
      minutes: 9,
      level: 'Menengah',
      stats: [
        { value: '6', label: 'risiko' },
        { value: '6', label: 'mitigasi' },
        { value: '5 VM', label: 'rencana cadangan' },
      ],
      outcomes: [
        'Menyebut enam risiko utama testbed',
        'Menjelaskan dampak dan mitigasi masing-masing',
        'Menjelaskan mengapa antivirus bisa memutus rantai',
        'Memahami rencana pengurangan skala',
      ],
      visual: { kind: 'risk' },
      visualNote: 'Setiap risiko punya dampak yang terukur dan mitigasi yang sudah dipilih.',
      steps: [
        {
          label: 'Enam',
          title: 'Risiko yang sudah diketahui',
          body: [
            'Risiko testbed bukan hanya kebocoran serangan. Ada juga risiko data yang terlalu bersih, kapasitas penyimpanan, sinkronisasi waktu, dan jadwal yang melebar.',
            'Enam risiko utama dirangkum beserta dampak dan mitigasinya. Daftar ini menjadi bahan pemeriksaan sebelum dan selama pengumpulan.',
          ],
          key: 'Risiko yang tidak dinamai tidak bisa dimitigasi.',
        },
        {
          label: 'Realisme',
          title: 'Aktivitas normal kurang realistis',
          body: [
            'Jika aktivitas normal terlalu seragam, kinerja model pada testbed menjadi terlalu optimistis. Model terlihat bagus karena lingkungannya terlalu mudah.',
            'Mitigasinya: variasi jadwal dan aktivitas, aktivitas administrasi yang menyerupai serangan (SA5), dan pembandingan hasil dengan DARPA TC.',
          ],
          bullets: [
            'Variasi jadwal dan volume',
            'Sisipkan aktivitas admin yang mirip serangan',
            'Bandingkan dengan DARPA TC',
          ],
        },
        {
          label: 'Antivirus',
          title: 'Antivirus memblokir langkah serangan',
          body: [
            'Antivirus bawaan dapat memblokir langkah serangan, sehingga rantai tidak lengkap. Ini bukan kegagalan deteksi; ini kegagalan eksekusi eksperimen.',
            'Mitigasinya: catat kebijakan antivirus dan dokumentasikan pengecualian sebagai bagian dari kondisi eksperimen. Jangan mematikan antivirus tanpa jejak.',
          ],
          key: 'Pengecualian antivirus adalah variabel eksperimen yang harus dicatat, bukan disembunyikan.',
        },
        {
          label: 'Disk',
          title: 'Kapasitas penyimpanan tidak cukup',
          body: [
            'Log bisa hilang di tengah pengumpulan jika disk penuh. Pcap dan snapshot mempercepat konsumsi ruang, terutama selama periode serangan.',
            'Mitigasinya: pantau ruang disk harian, rotasi pcap, dan simpan cadangan eksternal. Q2 akan menangkap jeda pencatatan, tetapi pencegahan lebih baik.',
          ],
          bullets: [
            'Pemantauan disk harian',
            'Rotasi pcap',
            'HDD eksternal 4 TB',
            'Hapus snapshot lama setelah tidak diperlukan',
          ],
        },
        {
          label: 'Waktu',
          title: 'Sinkronisasi waktu gagal',
          body: [
            'Kegagalan sinkronisasi waktu membuat penyelarasan lintas sumber gagal. Event yang benar bisa tampak tidak cocok, dan label host tidak bertemu label jaringan.',
            'Mitigasinya: pemeriksaan Q1 harian dan pencatatan selisih jam untuk koreksi pascaproses. Jangan mengandalkan koreksi otomatis tanpa mencatatnya.',
          ],
          key: 'Waktu adalah infrastruktur. Ia harus dipantau seperti disk dan jaringan.',
        },
        {
          label: 'Jadwal',
          title: 'Pembangunan melebihi rencana',
          body: [
            'Waktu pembangunan bisa melebihi rencana dan mengganggu jadwal disertasi. Karena testbed bersifat opsional, ia tidak boleh menjadi jalur kritis.',
            'Mitigasinya: skala dapat dikurangi menjadi 5 mesin virtual dan 3 skenario. Pengurangan ini harus diputuskan sebelum pengumpulan, bukan di tengah jalan.',
          ],
          bullets: [
            'Testbed opsional',
            'Turunkan ke 5 VM dan 3 skenario',
            'Letakkan setelah eksperimen utama',
            'Putuskan lebih awal',
          ],
          note: 'Risiko kebocoran lalu lintas ditangani oleh isolasi segmen, firewall default deny, dan pemeriksaan aturan sebelum setiap skenario.',
        },
      ],
    },
  ],
};
