import type { Module } from '../types';

export const m03: Module = {
  id: 'perangkat',
  num: '03',
  title: 'Perangkat',
  blurb: 'Satu server fisik dan tumpukan perangkat lunak yang menjalankan seluruh testbed.',
  tone: 'slate',
  lessons: [
    {
      id: 'satu-server',
      title: 'Satu server untuk semuanya',
      subtitle: 'Menghitung CPU, RAM, penyimpanan, dan cadangan dari 28 vCPU serta 88 GB alokasi.',
      minutes: 8,
      level: 'Dasar',
      stats: [
        { value: '32c', label: 'CPU (64 thread)' },
        { value: '128 GB', label: 'RAM' },
        { value: '2 TB', label: 'SSD' },
        { value: '4 TB', label: 'cadangan' },
      ],
      outcomes: [
        'Menghitung kebutuhan minimum dari total alokasi VM',
        'Menjelaskan fungsi cadangan sekitar 30%',
        'Membedakan SSD kerja dan HDD cadangan',
        'Memahami mengapa hanya satu port jaringan yang dibutuhkan',
      ],
      visual: { kind: 'hardware' },
      visualNote: 'Alokasi 28 vCPU dan 88 GB RAM; sisanya untuk hypervisor dan cadangan.',
      steps: [
        {
          label: 'Satu kotak',
          title: 'Seluruh testbed di satu server',
          body: [
            'Testbed dijalankan pada satu server fisik dengan hypervisor. Tidak ada cluster dan tidak ada perangkat jaringan fisik khusus; semuanya virtual.',
            'Kebutuhan minimum dihitung dari total alokasi delapan VM, ditambah cadangan sekitar 30% untuk hypervisor dan snapshot. Angka cadangan ini yang membuat spesifikasi terlihat lebih besar dari jumlah VM.',
          ],
          key: 'Spesifikasi bukan tebakan: 28 vCPU dan 88 GB adalah jumlah yang harus ditampung.',
        },
        {
          label: 'CPU',
          title: '32 inti, 64 thread',
          body: [
            'Total alokasi vCPU adalah 28. Dengan 32 inti fisik, sebagian vCPU boleh di-overcommit karena tidak semua mesin sibuk pada saat yang sama.',
            'Yang mahal bukan jumlah inti, melainkan konsistensi waktu. Emulasi serangan dan sensor jaringan bekerja paralel, sehingga CPU yang jenuh bisa menggeser stempel waktu.',
          ],
          bullets: [
            'DC01 4 vCPU · WS01 2 · WS02 2 · FS01 2',
            'WEB01 2 · ATK01 4 · SEN01 4 · LOG01 8',
            'Total 28 vCPU dari 32 inti fisik',
          ],
        },
        {
          label: 'RAM',
          title: '128 GB, 88 GB dialokasikan',
          body: [
            'Delapan VM memakai total 88 GB RAM. Sisanya sekitar 40 GB disediakan untuk hypervisor, cache, dan cadangan operasional.',
            'LOG01 adalah konsumen terbesar dengan 32 GB karena menjalankan pengumpul log dan server NTP. SEN01 memakai 16 GB untuk Zeek dan Suricata.',
          ],
          key: 'RAM cadangan menjaga pengumpulan log tidak gagal justru saat serangan berjalan.',
        },
        {
          label: 'SSD',
          title: 'SSD 2 TB untuk data aktif',
          body: [
            'SSD 2 TB menyimpan log 14 hari, pcap terpilih, dan snapshot mesin virtual. Pcap mentah hanya disimpan selama periode serangan karena ukurannya besar.',
            'Snapshot diambil sebelum periode normal dan sebelum setiap skenario. Tanpa ruang snapshot yang cukup, pemulihan lingkungan bersih akan memakan waktu.',
          ],
          bullets: [
            'Log terpusat 14 hari',
            'Pcap hanya pada periode serangan',
            'Snapshot sebelum normal dan sebelum tiap skenario',
          ],
        },
        {
          label: 'Backup',
          title: 'HDD eksternal 4 TB',
          body: [
            'HDD eksternal 4 TB menyimpan salinan dataset mentah dan hasil ekspor. Ia bukan bagian dari jalur pengumpulan, sehingga kegagalan disk utama tidak menghapus bukti.',
            'Setelah setiap skenario, laporan operasi CALDERA dan log eksekusi Atomic Red Team diekspor. Salinan ini yang nantinya menjadi bahan pelabelan.',
          ],
          key: 'Data mentah dan hasil ekspor disimpan di perangkat yang berbeda dari sistem yang diamati.',
        },
        {
          label: 'Jaringan',
          title: 'Satu port manajemen sudah cukup',
          body: [
            'Server hanya membutuhkan satu port untuk manajemen. Seluruh jaringan testbed dibuat sebagai bridge virtual di dalam hypervisor.',
            'Konsekuensinya, port mirroring juga virtual. Konfigurasi bridge harus benar sejak awal karena tidak ada switch fisik untuk diperiksa dengan mudah.',
          ],
          note: 'Spesifikasi ini adalah minimum, bukan target. Menambah RAM lebih aman daripada menambah inti.',
        },
      ],
    },
    {
      id: 'tumpukan-perangkat-lunak',
      title: 'Tumpukan perangkat lunak',
      subtitle: 'Dari Proxmox sampai NTP: delapan lapis yang harus saling cocok.',
      minutes: 10,
      level: 'Menengah',
      stats: [
        { value: '8', label: 'lapis' },
        { value: '2', label: 'pilihan collector' },
        { value: '1', label: 'sumber waktu' },
      ],
      outcomes: [
        'Menyusun urutan perangkat lunak dari hypervisor sampai sinkronisasi waktu',
        'Menjelaskan fungsi setiap lapis dalam pembentukan graph',
        'Memilih kombinasi Wazuh atau Elastic Stack',
        'Menjelaskan mengapa NTP internal menjadi bagian arsitektur',
      ],
      visual: { kind: 'stack' },
      visualNote: 'Setiap lapis memberi data atau menjaga data lain tetap dapat dipercaya.',
      steps: [
        {
          label: 'Peta',
          title: 'Delapan lapis, satu tujuan',
          body: [
            'Perangkat lunak testbed bukan daftar alat yang berdiri sendiri. Ia tumpukan: hypervisor menjalankan VM, router memisahkan segmen, sensor merekam, pengumpul menyimpan, dan NTP menjaga semuanya bisa diselaraskan.',
            'Pelajari tumpukan ini dari bawah ke atas. Kesalahan di lapis bawah tidak bisa diperbaiki oleh alat di lapis atas.',
          ],
          key: 'Urutan lapis menentukan urutan pemasangan dan urutan pemeriksaan.',
        },
        {
          label: 'Hypervisor',
          title: 'Proxmox VE',
          body: [
            'Proxmox VE menjalankan mesin virtual dan bridge virtual. Ia mendukung port mirroring, yang menjadi dasar pemisahan sensor dari jalur lalu lintas.',
            'Karena seluruh topologi berada di dalamnya, konfigurasi bridge adalah fondasi keamanan dan validitas data. Perubahan bridge harus dicatat.',
          ],
          bullets: [
            'Bridge untuk internal, DMZ, penyerang, dan manajemen',
            'Port mirroring dari bridge internal dan DMZ ke SEN01',
            'Snapshot per mesin virtual',
          ],
        },
        {
          label: 'Router',
          title: 'OPNsense',
          body: [
            'OPNsense memisahkan segmen dan mengatur lalu lintas antarsegmen. Aturan firewall-nya membentuk jalur serangan yang masuk akal, bukan sekadar menutup semua akses.',
            'Router ini juga menjadi titik pemeriksaan isolasi: tidak boleh ada rute dari testbed ke internet atau jaringan kampus.',
          ],
          key: 'Firewall yang terlalu ketat membuat serangan tidak bisa berjalan; yang terlalu longgar membuat isolasi gagal.',
        },
        {
          label: 'OS korban',
          title: 'Windows dan Linux',
          body: [
            'Sistem operasi korban mencakup Windows Server 2022 untuk domain controller, Windows 10/11 untuk workstation, dan Ubuntu Server 22.04 untuk server serta sensor.',
            'Kombinasi ini memaksa data testbed memiliki dua keluarga sensor host yang berbeda: Sysmon di Windows dan auditd di Linux.',
          ],
          bullets: [
            'Windows Server 2022 — DC01',
            'Windows 11 / 10 — WS01, WS02',
            'Ubuntu Server 22.04 — FS01, WEB01, SEN01, LOG01',
            'Kali Linux — ATK01',
          ],
        },
        {
          label: 'Sensor host',
          title: 'Sysmon dan auditd',
          body: [
            'Sysmon merekam proses, berkas, registry, dan koneksi jaringan di Windows. Konfigurasinya memakai sysmon-modular atau konfigurasi SwiftOnSecurity agar event yang relevan tidak tenggelam.',
            'auditd merekam system call di Linux dengan aturan yang terdokumentasi: eksekusi proses, akses berkas, dan soket. Aturan disimpan bersama dataset agar eksperimen dapat diulang.',
          ],
          key: 'Konfigurasi sensor adalah bagian dari kondisi eksperimen, bukan detail pemasangan.',
        },
        {
          label: 'Sensor jaringan',
          title: 'Zeek dan Suricata',
          body: [
            'Zeek merekam aliran koneksi, DNS, HTTP, SSL, serta berkas. Suricata menambahkan alert IDS dan flow dari eve.json.',
            'Keduanya berjalan di SEN01 dan menerima salinan trafik. Log mereka menjadi sisi jaringan dari korelasi, sedangkan Sysmon dan auditd menjadi sisi host.',
          ],
          bullets: [
            'Zeek: conn, dns, http, ssl, files',
            'Suricata: alert dan flow dalam eve.json',
            'Keduanya memakai lima elemen koneksi dan waktu',
          ],
        },
        {
          label: 'Collector',
          title: 'Wazuh atau Elastic Stack',
          body: [
            'LOG01 menjalankan Wazuh atau Elastic Stack untuk mengumpulkan dan menyimpan seluruh log. Agen Winlogbeat atau agen Wazuh mengirim dari Windows; Filebeat atau agen Wazuh mengirim dari Linux.',
            'Pilihan di antara keduanya tidak mengubah arsitektur. Yang penting adalah semua sumber tiba di satu tempat dengan stempel waktu dan identitas host yang konsisten.',
          ],
          key: 'Satu collector, banyak sumber, satu skema waktu.',
        },
        {
          label: 'Emulasi & NTP',
          title: 'CALDERA, Atomic, dan waktu',
          body: [
            'MITRE CALDERA dan Invoke-AtomicRedTeam menjalankan teknik ATT&CK secara terjadwal dan tercatat. Aktivitas normal disimulasikan dengan skrip Python/PowerShell atau kerangka GHOSTS.',
            'Layanan NTP internal di LOG01 menyamakan jam seluruh mesin. Tanpa itu, label serangan dan event sensor tidak bisa diselaraskan, sekuat apa pun algoritma korelasinya.',
          ],
          bullets: [
            'CALDERA — operasi dan laporan ability',
            'Atomic Red Team — eksekusi teknik dengan pencatatan',
            'GHOSTS / skrip — aktivitas pengguna normal',
            'NTP LOG01 — satu sumber waktu untuk semua host',
          ],
          note: 'Selisih jam diperiksa harian dan harus di bawah 1 detik, lebih ketat dari toleransi δ = 2 detik di Bab III.',
        },
      ],
    },
  ],
};
