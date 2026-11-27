import type { Module } from '../types';

export const m01: Module = {
  id: 'fondasi',
  num: '01',
  title: 'Fondasi',
  blurb: 'Posisi testbed dalam disertasi dan batas ruang lingkupnya.',
  tone: 'amber',
  lessons: [
    {
      id: 'mengapa-testbed',
      title: 'Mengapa testbed ini ada',
      subtitle: 'Posisi testbed di antara DARPA TC E3, OpTC, dan empat pertanyaan riset.',
      minutes: 9,
      level: 'Dasar',
      stats: [
        { value: '2', label: 'dataset utama' },
        { value: '3', label: 'kegunaan' },
        { value: 'RQ1–4', label: 'yang dilayani' },
      ],
      outcomes: [
        'Menjelaskan posisi testbed sebagai validasi tambahan, bukan dataset utama',
        'Menyebut dua keterbatasan DARPA TC E3 dan OpTC',
        'Menghubungkan testbed ke RQ1 sampai RQ4',
        'Membedakan sensor jaringan terpisah dari pencatatan di sisi host',
      ],
      legend: [
        { label: 'dataset utama', color: 'var(--green-2)' },
        { label: 'celah yang diisi', color: 'var(--orange)' },
        { label: 'testbed', color: 'var(--blue-2)' },
      ],
      visual: { kind: 'darpa' },
      visualNote: 'Testbed mengisi dua celah yang tidak dimiliki dataset utama.',
      steps: [
        {
          label: 'Dua dunia',
          title: 'Satu disertasi, dua sumber data',
          body: [
            'Eksperimen utama disertasi memakai DARPA TC E3 dan OpTC. Keduanya kaya: rekaman aktivitas host, graph, dan anotasi yang sudah dipakai banyak peneliti.',
            'Dokumen ini merencanakan sumber kedua yang lebih kecil: testbed APT. Ia bukan pengganti, melainkan rencana cadangan yang hanya dibangun jika validasi korelasi dengan sensor jaringan terpisah memang diperlukan.',
          ],
          key: 'Testbed tidak menggantikan DARPA TC. Ia menjawab pertanyaan yang tidak bisa dijawab dataset itu.',
        },
        {
          label: 'Yang sudah ada',
          title: 'Kekuatan dataset utama',
          body: [
            'DARPA TC E3 menyediakan rekaman host yang dalam dan sudah dipetakan menjadi graph aktivitas. OpTC menambah skenario operasi yang lebih dekat ke serangan nyata.',
            'Keduanya menjadi tulang punggung Bab III: model deteksi, penyelarasan lintas sumber, dan penjelasan dibangun di atas data ini.',
          ],
          bullets: [
            'Rekaman host lengkap: proses, berkas, registry, soket',
            'Graph aktivitas siap dipakai untuk eksperimen',
            'Anotasi dan skenario acuan yang sudah dikenal komunitas',
          ],
        },
        {
          label: 'Celah 1',
          title: 'Jaringan direkam di sisi host',
          body: [
            'Catatan jaringan pada DARPA TC E3 dan OpTC direkam oleh sensor yang berjalan di host, bukan oleh sensor jaringan yang berdiri sendiri.',
            'Akibatnya, korelasi lintas sumber tidak benar-benar diuji pada dua jalur pengamatan yang independen. Testbed memberi jalur kedua yang terpisah secara arsitektur.',
          ],
          key: 'Tanpa sensor terpisah, korelasi host–jaringan mudah terlihat bagus karena keduanya berasal dari titik yang sama.',
        },
        {
          label: 'Celah 2',
          title: 'Tidak ada label tingkat tahap',
          body: [
            'Dataset utama tidak membawa label taktik ATT&CK pada tingkat event. Anotasi yang ada tidak dirancang untuk menilai apakah penjelasan model menunjuk ke tahap serangan yang benar.',
            'Testbed dibangun dengan waktu serangan yang diketahui pasti dan label per event, sehingga ketepatan penjelasan bisa diukur, bukan hanya dinilai secara kualitatif.',
          ],
          key: 'Label tingkat event mengubah penjelasan dari “masuk akal” menjadi “dapat diukur”.',
        },
        {
          label: 'Tiga kegunaan',
          title: 'Peta ke pertanyaan riset',
          body: [
            'Setiap bagian testbed dirancang untuk satu pertanyaan. Tidak ada komponen yang dibangun sekadar sebagai kelengkapan.',
          ],
          bullets: [
            'RQ1 — menguji korelasi lintas sumber dengan sensor jaringan yang benar-benar terpisah dari host.',
            'RQ2 — mengukur keterdinian deteksi karena waktu serangan diketahui pasti, bukan diperkirakan.',
            'RQ3 dan RQ4 — mengevaluasi kesetiaan penjelasan terhadap label tingkat event yang presisi.',
          ],
        },
        {
          label: 'Posisi',
          title: 'Validasi tambahan, bukan pusat gravitasi',
          body: [
            'Dalam disertasi, testbed berperan sebagai validasi tambahan. Beban pembuktian utama tetap pada DARPA TC E3 dan OpTC.',
            'Karena itu testbed bersifat opsional. Jika diputuskan dibangun, jadwalnya diletakkan setelah eksperimen utama berjalan agar tidak menghambat penelitian.',
          ],
          key: 'Rencana cadangan yang baik adalah yang tidak pernah menunda jalur utama.',
          note: 'Dokumen sumber: “Skenario Pembangunan Testbed APT”, 29 Oktober 2026.',
        },
      ],
    },
    {
      id: 'ruang-lingkup',
      title: 'Batas ruang lingkup',
      subtitle: 'Sepuluh minggu, delapan VM, empat belas hari, lima skenario.',
      minutes: 7,
      level: 'Dasar',
      stats: [
        { value: '10', label: 'minggu' },
        { value: '8', label: 'VM' },
        { value: '14', label: 'hari normal' },
        { value: '5', label: 'skenario' },
      ],
      outcomes: [
        'Menyebut lima batasan ruang lingkup testbed',
        'Menjelaskan mengapa periode normal tidak bisa dipersingkat',
        'Menjelaskan fungsi variasi pengulangan skenario',
        'Memahami mengapa isolasi penuh wajib',
      ],
      visual: { kind: 'scope' },
      visualNote: 'Semua batasan saling mengunci. Mengubah satu angka menggeser yang lain.',
      steps: [
        {
          label: 'Satu peneliti',
          title: 'Sepuluh minggu, satu peneliti',
          body: [
            'Ruang lingkup testbed dibatasi agar dapat diselesaikan dalam sekitar sepuluh minggu oleh satu peneliti. Batas ini yang menentukan jumlah mesin, durasi, dan jumlah skenario.',
            'Setiap tambahan mesin atau skenario harus dibayar dengan waktu. Karena itu angka-angka di pelajaran ini bukan target ideal, melainkan hasil kompromi.',
          ],
          key: 'Waktu adalah anggaran utama. Semua keputusan teknis mengikuti anggaran itu.',
        },
        {
          label: 'Skala',
          title: 'Delapan VM di satu server fisik',
          body: [
            'Delapan mesin virtual cukup untuk memisahkan domain controller, dua workstation, server berkas, server web DMZ, penyerang, sensor jaringan, dan pengumpul log.',
            'Semuanya berjalan di satu server fisik dengan hypervisor. Tidak ada perangkat keras jaringan khusus; seluruh topologi dibuat dengan bridge virtual.',
          ],
          bullets: [
            'Internal: DC01, WS01, WS02, FS01',
            'DMZ: WEB01',
            'Penyerang: ATK01',
            'Mirror dan manajemen: SEN01, LOG01',
          ],
        },
        {
          label: 'Normal',
          title: 'Empat belas hari tidak boleh dipotong',
          body: [
            'Aktivitas normal dijalankan selama 14 hari berturut-turut sebelum serangan pertama. Ini adalah data latih bagi model deteksi.',
            'Durasi itu tidak dapat dipersingkat karena pola mingguan — kerja, malam, akhir pekan — perlu terepresentasi. Memotongnya membuat model belajar pola yang terlalu sempit.',
          ],
          key: 'Periode normal adalah bagian dari eksperimen, bukan waktu tunggu.',
        },
        {
          label: 'Serangan',
          title: 'Lima skenario, dua sampai tiga pengulangan',
          body: [
            'Setiap skenario dijalankan dua sampai tiga kali pada hari dan jam berbeda, dengan variasi jeda antarlangkah. Variasi ini mencegah model menghafal pola waktu tertentu.',
            'Pengulangan juga menyediakan beberapa skenario untuk skema evaluasi leave-one-scenario-out: satu skenario diuji, sisanya dipakai untuk belajar.',
          ],
          key: 'Pengulangan bukan duplikasi. Ia sengaja mengubah waktu agar model tidak menghafal.',
        },
        {
          label: 'Platform',
          title: 'Windows dan Linux, satu domain',
          body: [
            'Platform korban mencakup Windows dalam domain Active Directory dan Linux. Kombinasi ini penting karena sensor hostnya berbeda: Sysmon di Windows, auditd di Linux.',
            'Emulasi serangan memakai MITRE CALDERA dan Atomic Red Team. Lingkungan sepenuhnya terisolasi dari internet dan jaringan kampus.',
          ],
          bullets: [
            'Windows Server 2022, Windows 10/11, Ubuntu Server 22.04',
            'Sysmon dan auditd sebagai sensor host',
            'CALDERA dan Invoke-AtomicRedTeam sebagai emulator',
            'Tidak ada rute keluar dari testbed',
          ],
        },
      ],
    },
  ],
};
