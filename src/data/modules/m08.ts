import type { Module } from '../types';

export const m08: Module = {
  id: 'pelabelan',
  num: '08',
  title: 'Pelabelan',
  blurb: 'Mengubah catatan eksekusi serangan menjadi ground truth tingkat event.',
  tone: 'orange',
  lessons: [
    {
      id: 'label-dari-eksekusi',
      title: 'Label dari catatan eksekusi',
      subtitle: 'Empat langkah dari laporan CALDERA sampai rantai acuan.',
      minutes: 10,
      level: 'Menengah',
      stats: [
        { value: '4', label: 'langkah' },
        { value: '4', label: 'sumber log' },
        { value: '9', label: 'kolom label' },
      ],
      outcomes: [
        'Menjelaskan keunggulan label testbed dibanding anotasi manual',
        'Menyebut isi laporan operasi CALDERA',
        'Mengurutkan empat langkah pelabelan',
        'Menjelaskan pencocokan event host dan jaringan',
      ],
      visual: { kind: 'labeling' },
      visualNote: 'Label tidak ditebak dari log. Ia diturunkan dari catatan eksekusi yang diketahui.',
      steps: [
        {
          label: 'Keunggulan',
          title: 'Label dari eksekusi, bukan anotasi',
          body: [
            'Keunggulan utama testbed dibanding DARPA TC adalah label diperoleh langsung dari catatan eksekusi serangan, bukan dari anotasi manual.',
            'Anotasi manual berguna, tetapi ambigu dan mahal. Catatan eksekusi memberi waktu, host, teknik, dan perintah yang pasti — bahan yang jauh lebih kuat untuk ground truth.',
          ],
          key: 'Semakin dekat label ke eksekusi sebenarnya, semakin kecil ruang tafsir.',
        },
        {
          label: 'CALDERA',
          title: 'Laporan operasi CALDERA',
          body: [
            'CALDERA menyimpan laporan operasi yang berisi setiap ability yang dijalankan, beserta waktu, agen, host, teknik ATT&CK, dan perintahnya.',
            'Laporan ini diekspor dalam format JSON setelah setiap skenario selesai. Ia menjadi daftar kebenaran tentang apa yang seharusnya terjadi.',
          ],
          bullets: [
            'Waktu mulai dan selesai ability',
            'Agen dan host yang menjalankan',
            'Teknik ATT&CK dan perintah',
            'Ekspor JSON per skenario',
          ],
        },
        {
          label: 'Atomic',
          title: 'Pencatatan Atomic Red Team',
          body: [
            'Invoke-AtomicRedTeam dapat dijalankan dengan modul pencatatan eksekusi yang merekam informasi serupa: teknik, perintah, waktu, dan host.',
            'Dengan begitu, skenario yang tidak dijalankan penuh oleh CALDERA tetap memiliki catatan eksekusi yang bisa dipakai sebagai label.',
          ],
          key: 'Dua alat emulasi, satu format catatan: waktu, host, teknik, perintah.',
        },
        {
          label: 'Cocokkan host',
          title: 'Dari catatan ke event host',
          body: [
            'Setiap langkah serangan dicocokkan dengan event Sysmon atau auditd berdasarkan host, rentang waktu eksekusi, dan baris perintah.',
            'Proses turunan dari proses yang cocok, beserta berkas dan koneksi yang dibuatnya, ikut diberi label melalui penelusuran ProcessGuid atau pid induk.',
          ],
          bullets: [
            'Kunci: host + rentang waktu + command line',
            'Telusuri ProcessGuid / pid induk',
            'Label ikut ke berkas dan koneksi turunan',
          ],
        },
        {
          label: 'Cocokkan jaringan',
          title: 'Dari event host ke catatan jaringan',
          body: [
            'Koneksi jaringan yang dibuat oleh proses berlabel dicocokkan dengan catatan Zeek dan Suricata melalui lima elemen koneksi dan waktu.',
            'Prosedur penyelarasannya sama dengan Subbab 3.5.2 pada Bab III. Di sini toleransi waktu dan identitas host yang konsisten benar-benar diuji.',
          ],
          key: 'Label host dan label jaringan harus bertemu di koneksi yang sama, bukan hanya di host yang sama.',
        },
        {
          label: 'Rantai',
          title: 'Menyusun rantai acuan',
          body: [
            'Event berlabel diurutkan menurut waktu dan dikelompokkan per langkah skenario, sehingga terbentuk rantai acuan tingkat tahap.',
            'Setiap event disimpan dengan skema yang sama dengan label DARPA TC: scenario_id, step, tactic, technique, host, source, event_ref, t_start, t_end, dan is_key.',
          ],
          bullets: [
            'scenario_id — SA1-r2',
            'step — urutan langkah',
            'tactic / technique — ATT&CK',
            'event_ref — ProcessGuid, uid Zeek, nomor audit',
            'is_key — event kunci untuk metrik EC',
          ],
          note: 'Skema ini memungkinkan label testbed digabungkan dengan label hasil anotasi DARPA TC.',
        },
      ],
    },
    {
      id: 'event-kunci',
      title: 'Event kunci dan rantai acuan',
      subtitle: 'Menandai satu sampai tiga event per langkah untuk mengukur cakupan bukti.',
      minutes: 7,
      level: 'Lanjut',
      stats: [
        { value: '1–3', label: 'event kunci' },
        { value: 'EC', label: 'metrik' },
        { value: '10%', label: 'diperiksa ulang' },
      ],
      outcomes: [
        'Menjelaskan fungsi kolom is_key',
        'Memilih event yang mewakili sebuah langkah',
        'Menghitung cakupan bukti secara konseptual',
        'Menjelaskan peran anotator kedua',
      ],
      visual: { kind: 'keyevents' },
      visualNote: 'Event kunci adalah bukti minimum yang harus ditemukan model untuk sebuah langkah.',
      steps: [
        {
          label: 'is_key',
          title: 'Satu sampai tiga event per langkah',
          body: [
            'Kolom is_key menandai satu sampai tiga event yang paling mewakili setiap langkah, misalnya pembuatan proses yang menjalankan teknik tersebut.',
            'Bukan semua event sama pentingnya. Event kunci adalah bukti minimum yang harus ditemukan model agar langkah itu dianggap terjelaskan.',
          ],
          key: 'Event kunci menjawab: bukti apa yang cukup untuk membenarkan sebuah langkah?',
        },
        {
          label: 'Contoh',
          title: 'Memilih event untuk satu langkah',
          body: [
            'Untuk langkah pencurian kredensial, event kunci bisa berupa akses proses ke LSASS (Sysmon 10) dan pembacaan memori oleh proses turunan.',
            'Keduanya dipilih karena bersama-sama menunjukkan tindakan spesifik, bukan sekadar keberadaan proses yang mencurigakan.',
          ],
          bullets: [
            'Event 1 — akses ke lsass.exe',
            'Event 2 — proses pembaca memori',
            'Bukan event kunci: pembukaan PowerShell biasa',
          ],
        },
        {
          label: 'EC',
          title: 'Cakupan bukti',
          body: [
            'Event kunci dipakai untuk menghitung cakupan bukti (EC) pada Bab III. EC mengukur berapa banyak bukti kunci yang berhasil ditemukan dan dijelaskan model.',
            'Ini metrik yang berbeda dari deteksi. Model bisa mendeteksi serangan tetapi menunjuk bukti yang salah; EC akan menangkap perbedaan itu.',
          ],
          key: 'Deteksi menjawab “apakah”, EC menjawab “berdasarkan apa”.',
        },
        {
          label: 'Kontrol',
          title: 'Ditandai manual, diperiksa ulang',
          body: [
            'Penandaan event kunci dilakukan secara manual oleh peneliti dan diperiksa ulang oleh anotator kedua. Pemeriksaan ulang menyasar sekitar 10% event berlabel.',
            'Jika ditemukan kesalahan sistematis, aturan pencocokan pada Bagian 8 diperbaiki — bukan event per event. Ini menjaga konsistensi seluruh dataset.',
          ],
          bullets: [
            'Peneliti menandai event kunci',
            'Anotator kedua memeriksa',
            'Kesalahan sistematis memperbaiki aturan',
            'Hasil masuk lembar kendali mutu',
          ],
          note: 'QC Q6: pemeriksaan ulang 10% event berlabel tidak boleh menemukan kesalahan sistematis.',
        },
      ],
    },
  ],
};
