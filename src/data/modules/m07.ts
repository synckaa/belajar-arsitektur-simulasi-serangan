import type { Module } from '../types';

export const m07: Module = {
  id: 'serangan',
  num: '07',
  title: 'Skenario Serangan',
  blurb: 'Lima skenario APT, rantai teknik ATT&CK, dan variasi waktu yang menguji korelasi.',
  tone: 'red',
  lessons: [
    {
      id: 'lima-skenario',
      title: 'Lima skenario, lima pertanyaan',
      subtitle: 'Setiap skenario menguji kemampuan model yang berbeda.',
      minutes: 9,
      level: 'Dasar',
      stats: [
        { value: '5', label: 'skenario' },
        { value: '2–3', label: 'pengulangan' },
        { value: '2', label: 'platform' },
      ],
      outcomes: [
        'Menyebut kelima skenario dan hal yang diuji',
        'Membedakan serangan nyaring dan serangan senyap',
        'Menjelaskan fungsi SA4 dan SA5',
        'Menjelaskan skema leave-one-scenario-out',
      ],
      visual: { kind: 'scenarios' },
      visualNote: 'Lima skenario, satu tujuan: menguji korelasi, keterdinian, dan ketahanan terhadap noise.',
      steps: [
        {
          label: 'Lima',
          title: 'Bukan lima variasi serangan yang sama',
          body: [
            'Lima skenario dirancang agar masing-masing menguji kemampuan tertentu. SA1 menguji rantai lengkap, SA2 lintas segmen, SA3 serangan senyap, SA4 jarak waktu panjang, dan SA5 ketahanan terhadap aktivitas sah.',
            'Setiap langkah dipetakan ke teknik MITRE ATT&CK dan dijalankan dengan CALDERA atau Atomic Red Team. Waktu, host, dan teknik setiap langkah tercatat otomatis.',
          ],
          key: 'Skenario adalah instrumen pengukuran, bukan sekadar contoh serangan.',
        },
        {
          label: 'SA1',
          title: 'Rantai lengkap di Windows',
          body: [
            'SA1 dimulai dari lampiran berbahaya di WS01, berlanjut ke PowerShell, persistensi registry, discovery, pencurian kredensial LSASS, pergerakan lateral SMB ke WS02 dan DC01, pengarsipan, lalu eksfiltrasi ke ATK01.',
            'Skenario ini menguji korelasi lintas host dan lintas sumber pada rantai lengkap. Ia adalah skenario paling kaya dan menjadi acuan bagi SA4 dan SA5.',
          ],
          bullets: [
            'Platform: Windows',
            '8 langkah, 8 taktik',
            'Target: WS01, WS02, DC01',
            'Uji: korelasi lintas host dan sumber',
          ],
        },
        {
          label: 'SA2',
          title: 'Dari DMZ ke internal',
          body: [
            'SA2 mengeksploitasi server web WEB01, memperoleh shell, mengunduh payload, menaikkan hak akses, lalu bergerak SSH ke FS01 dan menghapus jejak.',
            'Skenario ini menguji korelasi dari DMZ ke segmen internal dan mirip dengan skenario CADETS pada DARPA TC E3. Ia memaksa model menghubungkan dua sensor host yang berbeda platform.',
          ],
          bullets: [
            'Platform: Linux',
            '6 langkah',
            'Target: WEB01 lalu FS01',
            'Uji: korelasi lintas segmen',
          ],
        },
        {
          label: 'SA3',
          title: 'Serangan senyap tanpa malware jelas',
          body: [
            'SA3 memakai akun valid, scheduled task, dan komunikasi C2 berkala bervolume kecil. Tidak ada malware yang mencolok; yang ada hanyalah aktivitas yang terlihat sah.',
            'Skenario ini menguji deteksi serangan senyap. Keberhasilannya bergantung pada korelasi konteks, bukan pada signature payload.',
          ],
          bullets: [
            'Platform: Windows',
            '5 langkah',
            'Target: WS02 lalu FS01',
            'Uji: deteksi tanpa payload jelas',
          ],
        },
        {
          label: 'SA4 & SA5',
          title: 'Waktu panjang dan noise sah',
          body: [
            'SA4 menjalankan SA1 bertahap selama tiga hari dengan jeda panjang antarlangkah. Ia menguji korelasi jarak waktu panjang dan keterdinian deteksi.',
            'SA5 mencampur aktivitas administrasi sah dengan sebagian langkah SA1. Ia menguji ketahanan terhadap false positive dan ketepatan penjelasan.',
          ],
          key: 'SA4 menguji kesabaran model. SA5 menguji kejujurannya.',
        },
        {
          label: 'Pengulangan',
          title: 'Variasi waktu dan leave-one-scenario-out',
          body: [
            'Setiap skenario dijalankan dua sampai tiga kali pada hari dan jam berbeda, dengan variasi jeda antarlangkah. Variasi ini mencegah model menghafal pola waktu tertentu.',
            'Kumpulan pengulangan memungkinkan evaluasi leave-one-scenario-out: model dilatih tanpa satu skenario, lalu diuji pada skenario yang belum pernah dilihat. Seluruh payload adalah agen dan modul uji CALDERA/Atomic, bukan malware nyata.',
          ],
          bullets: [
            '2–3 pengulangan per skenario',
            'Hari dan jam berbeda',
            'Jeda antarlangkah bervariasi',
            'Leave-one-scenario-out',
            'Tanpa malware nyata',
          ],
        },
      ],
    },
    {
      id: 'sa1-rantai-windows',
      title: 'SA1 — rantai lengkap Windows',
      subtitle: 'Dari lampiran phishing sampai eksfiltrasi lewat C2, langkah demi langkah.',
      minutes: 12,
      level: 'Menengah',
      stats: [
        { value: '8', label: 'langkah' },
        { value: '8', label: 'taktik' },
        { value: '3', label: 'host' },
      ],
      outcomes: [
        'Mengurutkan delapan langkah SA1 tanpa melihat catatan',
        'Menyebut teknik ATT&CK pada setiap langkah',
        'Menjelaskan perpindahan host dari WS01 ke DC01',
        'Menjelaskan mengapa rantai ini menguji korelasi lintas host',
      ],
      legend: [
        { label: 'langkah aktif', color: 'var(--red-2)' },
        { label: 'sudah terjadi', color: 'var(--green-2)' },
      ],
      visual: { kind: 'chain', scenario: 'SA1' },
      visualNote: 'Rantai acuan inilah yang dipakai untuk mengevaluasi korelasi.',
      steps: [
        {
          label: 'Phishing',
          title: 'Langkah 1 — Lampiran berbahaya',
          body: [
            'SA1 dimulai di WS01 dengan T1566.001 Spearphishing Attachment. Pengguna membuka lampiran berbahaya, dan eksekusi pertama terjadi di workstation.',
            'Pada graph, ini adalah proses baru tanpa induk yang dikenal, lahir dari aplikasi email. Ia menjadi titik awal rantai.',
          ],
          key: 'Titik masuk tidak harus terlihat seperti serangan. Yang penting adalah asal prosesnya dapat dilacak.',
          note: 'Taktik: Initial Access · Host: WS01 · Teknik: T1566.001',
        },
        {
          label: 'PowerShell',
          title: 'Langkah 2 — Eksekusi PowerShell',
          body: [
            'Lampiran menjalankan PowerShell (T1059.001). Baris perintah dan ProcessGuid-nya menjadi bukti yang menghubungkan lampiran ke seluruh aktivitas berikutnya.',
            'Proses turunan dari PowerShell ini ikut ditelusuri. Di sinilah rantai mulai bercabang dan sensor host harus merekam parent-child dengan benar.',
          ],
          note: 'Taktik: Execution · Host: WS01 · Teknik: T1059.001',
        },
        {
          label: 'Persistensi',
          title: 'Langkah 3 — Registry Run Keys',
          body: [
            'Penyerang menambahkan Registry Run Key (T1547.001) agar eksekusi bertahan setelah reboot. Jejaknya ada pada Event ID 12–14 Sysmon.',
            'Tanpa node registry, persistensi hanya terlihat sebagai proses yang muncul lagi tanpa penjelasan. Edge proses–registry menutup celah itu.',
          ],
          note: 'Taktik: Persistence · Host: WS01 · Teknik: T1547.001',
        },
        {
          label: 'Discovery',
          title: 'Langkah 4 — Memetakan sistem dan akun',
          body: [
            'Penyerang menjalankan T1082 System Information Discovery dan T1087 Account Discovery. Perintahnya terlihat biasa, tetapi konteksnya adalah proses yang baru lahir dari lampiran.',
            'Di sini korelasi konteks lebih penting daripada signature. Perintah discovery yang sama juga dipakai administrator sah.',
          ],
          note: 'Taktik: Discovery · Host: WS01 · Teknik: T1082, T1087',
        },
        {
          label: 'Kredensial',
          title: 'Langkah 5 — Membaca memori LSASS',
          body: [
            'T1003.001 LSASS Memory dijalankan di WS01. Sysmon Event ID 10 (proses mengakses proses lain) menjadi bukti kunci.',
            'Kredensial yang diperoleh di sini membuka jalan ke WS02 dan DC01. Langkah ini adalah jembatan dari eksekusi lokal ke pergerakan lateral.',
          ],
          key: 'Satu event akses antarproses dapat menjelaskan seluruh perpindahan host berikutnya.',
          note: 'Taktik: Credential Access · Host: WS01 · Teknik: T1003.001',
        },
        {
          label: 'Lateral',
          title: 'Langkah 6 — SMB ke WS02 dan DC01',
          body: [
            'Dengan kredensial yang sah, penyerang bergerak melalui T1021.002 SMB/Windows Admin Shares ke WS02 dan DC01.',
            'Koneksi ini terjadi di segmen internal dan tetap terekam oleh port mirroring. Inilah alasan mirror internal dipasang: pergerakan lateral tidak selalu keluar segmen.',
          ],
          bullets: [
            'WS01 → WS02',
            'WS01 → DC01',
            'Terekam Sysmon dan Zeek',
            'Terlihat juga oleh Suricata bila ada alert',
          ],
          note: 'Taktik: Lateral Movement · Host: WS01 → WS02, DC01 · Teknik: T1021.002',
        },
        {
          label: 'Collection',
          title: 'Langkah 7 — Mengarsipkan data',
          body: [
            'Di DC01, data dikumpulkan dan diarsipkan dengan utilitas (T1560.001). Proses arsip, berkas hasil, dan waktu eksekusinya membentuk node dan edge baru.',
            'Langkah ini menguji apakah model dapat melompat dari workstation ke domain controller tanpa kehilangan konteks.',
          ],
          note: 'Taktik: Collection · Host: DC01 · Teknik: T1560.001',
        },
        {
          label: 'Eksfiltrasi',
          title: 'Langkah 8 — Keluar lewat C2',
          body: [
            'Arsip dikirim dari DC01 ke ATK01 melalui T1041 Exfiltration Over C2 Channel. Koneksi keluar ini menjadi ujung rantai dan titik uji keterdinian.',
            'Rantai lengkap sekarang mencakup host, jaringan, waktu, dan taktik. Inilah acuan yang dipakai untuk menilai korelasi dan cakupan bukti.',
          ],
          key: 'Rantai acuan berakhir di koneksi keluar, tetapi buktinya tersebar di tiga host dan dua jenis sensor.',
          note: 'Taktik: Exfiltration · Host: DC01 → ATK01 · Teknik: T1041',
        },
      ],
    },
    {
      id: 'sa2-dmz-internal',
      title: 'SA2 — dari DMZ ke internal',
      subtitle: 'Eksploitasi web, shell, eskalasi, lalu SSH ke server berkas.',
      minutes: 9,
      level: 'Menengah',
      stats: [
        { value: '6', label: 'langkah' },
        { value: '2', label: 'host' },
        { value: 'Linux', label: 'platform' },
      ],
      outcomes: [
        'Mengurutkan enam langkah SA2',
        'Menjelaskan perpindahan dari WEB01 ke FS01',
        'Menyebut teknik ATT&CK yang dipakai',
        'Menjelaskan mengapa skenario ini mirip CADETS',
      ],
      visual: { kind: 'chain', scenario: 'SA2' },
      visualNote: 'Dua host Linux, dua sensor auditd, satu jalur dari DMZ ke internal.',
      steps: [
        {
          label: 'Eksploit',
          title: 'Langkah 1 — Aplikasi web dieksploitasi',
          body: [
            'SA2 dimulai dengan T1190 Exploit Public-Facing Application. ATK01 menyerang aplikasi rentan di WEB01 melalui layanan web yang memang dibuka di DMZ.',
            'Ini adalah satu-satunya pintu masuk dari segmen penyerang. Seluruh rantai berikutnya bergantung pada keberhasilan langkah ini.',
          ],
          note: 'Taktik: Initial Access · Host: WEB01 · Teknik: T1190',
        },
        {
          label: 'Shell',
          title: 'Langkah 2 — Shell Unix',
          body: [
            'Melalui aplikasi yang dieksploitasi, penyerang memperoleh shell Unix (T1059.004) di WEB01. auditd merekam execve dan proses turunannya.',
            'Dari sudut graph, muncul proses dengan induk server web. Pola ini berbeda dari aktivitas normal Nginx dan menjadi bukti kunci.',
          ],
          note: 'Taktik: Execution · Host: WEB01 · Teknik: T1059.004',
        },
        {
          label: 'Payload',
          title: 'Langkah 3 — Mengunduh alat tambahan',
          body: [
            'Penyerang memindahkan alat tambahan ke WEB01 dengan T1105 Ingress Tool Transfer. Koneksi masuk ini tercatat Zeek dan Suricata.',
            'Di sini korelasi host–jaringan diuji: proses pengunduh pada auditd harus cocok dengan koneksi pada Zeek melalui lima elemen dan waktu.',
          ],
          key: 'Langkah ini adalah titik temu paling bersih antara sensor host dan sensor jaringan.',
          note: 'Taktik: Command and Control · Host: WEB01 · Teknik: T1105',
        },
        {
          label: 'Eskalasi',
          title: 'Langkah 4 — Naik hak akses',
          body: [
            'Dengan T1068 Exploitation for Privilege Escalation, penyerang menaikkan hak akses di WEB01. Proses baru berjalan dengan kredensial yang lebih tinggi.',
            'Langkah ini mengubah kemampuan penyerang, bukan tujuannya. Ia penting karena akses ke FS01 nantinya membutuhkan kredensial yang diperoleh di sini.',
          ],
          note: 'Taktik: Privilege Escalation · Host: WEB01 · Teknik: T1068',
        },
        {
          label: 'SSH',
          title: 'Langkah 5 — Menyeberang ke FS01',
          body: [
            'Penyerang memakai T1021.004 SSH untuk bergerak dari WEB01 ke FS01 di segmen internal. Ini adalah perpindahan lintas segmen yang harus dijelaskan oleh model.',
            'Koneksi ini melewati OPNsense dan terekam Zeek, sementara auditd di FS01 merekam proses yang lahir dari sesi SSH. Dua sisi bukti harus bertemu.',
          ],
          key: 'Perpindahan DMZ → internal adalah ujian korelasi lintas segmen yang paling jelas.',
          note: 'Taktik: Lateral Movement · Host: WEB01 → FS01 · Teknik: T1021.004',
        },
        {
          label: 'Hapus jejak',
          title: 'Langkah 6 — Menghapus berkas',
          body: [
            'Di FS01, penyerang menghapus jejak dengan T1070.004 File Deletion. auditd merekam unlink dan proses yang melakukannya.',
            'Penghapusan tidak menghapus edge di graph. Justru sebaliknya: event unlink menjadi bukti bahwa sesuatu pernah ada dan sengaja dihilangkan.',
          ],
          note: 'Taktik: Defense Evasion · Host: FS01 · Teknik: T1070.004',
        },
      ],
    },
    {
      id: 'sa3-senyap',
      title: 'SA3 — serangan senyap',
      subtitle: 'Akun valid, scheduled task, dan C2 kecil yang menyamar sebagai lalu lintas web.',
      minutes: 8,
      level: 'Lanjut',
      stats: [
        { value: '5', label: 'langkah' },
        { value: '0', label: 'malware jelas' },
        { value: 'kecil', label: 'volume C2' },
      ],
      outcomes: [
        'Menjelaskan mengapa SA3 sulit dideteksi',
        'Mengurutkan lima langkah SA3',
        'Menjelaskan peran akun valid dan scheduled task',
        'Menghubungkan volume C2 kecil dengan keterdinian',
      ],
      visual: { kind: 'chain', scenario: 'SA3' },
      visualNote: 'Tidak ada payload mencolok; yang mencurigakan adalah polanya, bukan namanya.',
      steps: [
        {
          label: 'Akun valid',
          title: 'Langkah 1 — Masuk tanpa eksploitasi',
          body: [
            'SA3 memakai T1078 Valid Accounts untuk masuk ke WS02. Tidak ada aplikasi yang dieksploitasi dan tidak ada malware yang dijatuhkan.',
            'Bagi sensor, ini terlihat seperti login biasa. Hanya konteks waktu, sumber, dan aktivitas sesudahnya yang membedakannya.',
          ],
          key: 'Serangan paling sulit adalah yang memakai pintu yang memang terbuka.',
          note: 'Taktik: Initial Access · Host: WS02 · Teknik: T1078',
        },
        {
          label: 'Scheduled task',
          title: 'Langkah 2 — Persistensi yang terlihat sah',
          body: [
            'T1053.005 Scheduled Task dipakai agar eksekusi tetap hidup. Sysmon mencatat pembuatan task dan proses yang dijalankannya.',
            'Scheduled task juga dipakai administrator untuk pembaruan. Model harus membedakan task baru yang lahir setelah login mencurigakan dari task rutin yang sudah lama ada.',
          ],
          note: 'Taktik: Persistence · Host: WS02 · Teknik: T1053.005',
        },
        {
          label: 'C2',
          title: 'Langkah 3 — Beacon kecil dan berkala',
          body: [
            'WS02 berkomunikasi dengan ATK01 melalui T1071.001 Web Protocols. Volume kecil dan interval berkala membuatnya mirip lalu lintas web biasa.',
            'Zeek melihat koneksi yang sah secara protokol. Yang menonjol adalah periodisitas dan durasi, bukan ukuran payload.',
          ],
          bullets: [
            'Koneksi HTTPS berkala',
            'Volume kecil',
            'Tujuan eksternal yang tidak biasa',
            'Durasi panjang',
          ],
          note: 'Taktik: Command and Control · Host: WS02 → ATK01 · Teknik: T1071.001',
        },
        {
          label: 'Discovery',
          title: 'Langkah 4 — Memindai sistem lain',
          body: [
            'T1018 Remote System Discovery dijalankan dari WS02 untuk menemukan target berikutnya. Pola pemindaian ini bisa terlihat sebagai koneksi gagal berulang.',
            'Suricata mungkin memberi alert, tetapi alert saja tidak cukup. Model harus menghubungkannya dengan beacon dan login sebelumnya.',
          ],
          note: 'Taktik: Discovery · Host: WS02 · Teknik: T1018',
        },
        {
          label: 'Lateral',
          title: 'Langkah 5 — SMB ke FS01',
          body: [
            'Penyerang bergerak ke FS01 melalui T1021.002 SMB/Windows Admin Shares. Koneksi keluar dari WS02 menuju server berkas internal.',
            'Rantai SA3 pendek, tetapi setiap langkahnya sah secara individual. Deteksi bergantung pada korelasi waktu dan konteks, bukan pada satu event mencolok.',
          ],
          key: 'SA3 menguji apakah model bisa menghubungkan titik-titik yang masing-masing terlihat wajar.',
          note: 'Taktik: Lateral Movement · Host: WS02 → FS01 · Teknik: T1021.002',
        },
      ],
    },
    {
      id: 'sa4-sa5-waktu-noise',
      title: 'SA4 & SA5 — waktu dan noise',
      subtitle: 'Dua cara menguji model: jarak waktu panjang dan aktivitas sah yang menipu.',
      minutes: 9,
      level: 'Lanjut',
      stats: [
        { value: '3', label: 'hari SA4' },
        { value: '1', label: 'skenario SA5' },
        { value: '2', label: 'jenis ujian' },
      ],
      outcomes: [
        'Menjelaskan perbedaan tujuan SA4 dan SA5',
        'Menyebut risiko model jika jeda antarlangkah panjang',
        'Menjelaskan bagaimana SA5 menguji false positive',
        'Menghubungkan keduanya dengan keterdinian dan penjelasan',
      ],
      visual: { kind: 'variants' },
      visualNote: 'SA4 meregangkan waktu; SA5 mengaburkan batas antara sah dan berbahaya.',
      steps: [
        {
          label: 'SA4',
          title: 'Rantai yang sama, waktu yang diregangkan',
          body: [
            'SA4 menjalankan SA1 bertahap selama tiga hari dengan jeda panjang antarlangkah. Tekniknya sama, tetapi jarak waktunya berubah.',
            'Tujuannya menguji korelasi jarak waktu panjang. Model yang hanya melihat jendela beberapa menit akan kehilangan rantai ini.',
          ],
          key: 'Serangan nyata tidak selalu selesai dalam satu jam.',
        },
        {
          label: 'Tiga hari',
          title: 'Menyebar langkah ke tiga hari',
          body: [
            'Langkah awal terjadi di hari pertama, pergerakan lateral di hari kedua, dan eksfiltrasi di hari ketiga. Tidak ada langkah yang berturut-turut dalam hitungan menit.',
            'Model harus menyimpan konteks cukup lama atau membangun ringkasan lintas waktu. Di sinilah keterdinian deteksi diuji: kapan rantai mulai dikenali?',
          ],
          bullets: [
            'Hari 1 — initial access sampai discovery',
            'Hari 2 — kredensial dan lateral',
            'Hari 3 — collection dan eksfiltrasi',
          ],
        },
        {
          label: 'Jeda',
          title: 'Apa yang rusak saat jeda panjang',
          body: [
            'Jendela korelasi yang terlalu pendek memutus rantai. Ambang yang terlalu longgar mencampur aktivitas normal dari hari lain.',
            'SA4 memaksa peneliti memilih jendela dan fitur yang masuk akal, bukan hanya menyesuaikan parameter sampai hasilnya bagus.',
          ],
          key: 'Jeda panjang menguji desain jendela korelasi, bukan kecepatan model.',
        },
        {
          label: 'SA5',
          title: 'Aktivitas sah yang menyerupai serangan',
          body: [
            'SA5 mencampur aktivitas administrasi sah dengan sebagian langkah SA1. Administrator menjalankan PowerShell, membuka RDP, dan menyalin berkas lewat SMB — persis seperti penyerang.',
            'Tujuannya bukan membuat model gagal, melainkan melihat apakah model bisa tetap tenang dan menunjuk bukti yang benar ketika sinyalnya bercampur.',
          ],
          key: 'Deteksi yang baik bukan yang paling banyak berbunyi, tetapi yang paling tepat alasannya.',
        },
        {
          label: 'False positive',
          title: 'Mengukur ketahanan terhadap noise',
          body: [
            'SA5 memberi ukuran false positive yang lebih realistis. Jika model menandai setiap aktivitas admin sebagai serangan, skornya akan jatuh di sini.',
            'Ini juga menguji penjelasan: apakah model menunjuk ke langkah SA1 yang benar, atau ke aktivitas sah yang kebetulan berdekatan?',
          ],
          bullets: [
            'PowerShell administratif',
            'Sesi RDP yang sah',
            'Penyalinan SMB terjadwal',
            'Penjelasan harus menunjuk bukti yang tepat',
          ],
        },
        {
          label: 'Dua ujian',
          title: 'Mengapa keduanya diperlukan',
          body: [
            'SA1 sampai SA3 menguji apakah model bisa melihat serangan. SA4 menguji apakah ia bisa melihatnya saat waktu diregangkan. SA5 menguji apakah ia bisa menahan diri saat tidak ada serangan.',
            'Ketiganya bersama-sama memberi gambaran yang lebih jujur daripada satu skenario rantai pendek yang bersih.',
          ],
          key: 'Kemampuan mendeteksi, menghubungkan, dan menahan diri adalah tiga kompetensi yang berbeda.',
        },
      ],
    },
  ],
};
