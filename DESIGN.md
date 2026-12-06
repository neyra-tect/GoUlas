# DESIGN.md: GoUlas

Arah desain untuk media belajar GoUlas. Pengganti bagian 7 "Desain tampilan" di `Konsep Media Pembelajaran GoUlas.md` untuk urusan palet, atas keputusan pemilik pada 2026-12-03.

## Design Read

Membaca ini sebagai: media belajar sastra lokal untuk siswa kelas VIII SMP, dengan bahasa visual "Malam di Bengawan Solo" (dunia 3D yang menetap di belakang lapisan bacaan), dial **ENERGY 3 / RHYTHM 2 / MOTION 3**.

- **ENERGY 3**: hero tiap halaman adalah adegan 3D yang bisa disentuh, karena tujuan media ini membuat siswa mau membuka legenda daerahnya.
- **RHYTHM 2**: halaman materi konsisten (hero, navigasi bagian, panel isi) supaya siswa tidak tersesat; variasi muncul di hero dan komponen latihan.
- **MOTION 3**: kamera berpindah ke sudut pandang tiap halaman dan perahu berlayar saat subbab selesai. Gerak ini menceritakan kemajuan belajar. Panel bacaan sendiri diam.

## Identitas

- **Motif**: lentera di Bengawan Solo. Satu lentera untuk satu subbab, menyala setelah subbab selesai. Motif ini muncul di dunia 3D, peta Materi, tab Tujuan, dan kartu Tandai Selesai.
- **Logo**: nyala api Kayangan Api bergradasi (`LogoApi`), disetujui pemilik pada 2026-12-03.
- **Latar cerita**: malam, karena peristiwa kunci legenda (percakapan dua cicak) terjadi pada suatu malam, dan api abadi paling hidup di gelap.

## Palet

| Peran | Warna | Alasan |
|---|---|---|
| Dasar | malam `#05071a`, `#0c1130` | Langit malam Bojonegoro; latar tenang untuk bacaan panjang. |
| Teks | krem `#f2eadb`, redup `#b3b0cc` | Kontras tinggi di atas malam (redup 9,5:1). |
| Aksen | api `#ff8a3d` ke emas `#ffcf70` | Api abadi Kayangan Api; menandai aksi utama. |
| Kode subbab | sungai `#6cb8ff`, jati `#5fd39a`, api, bata `#ff7d7d` | Warna lentera tiap subbab, sama di 3D dan di halaman, supaya siswa mengenali perhentiannya. |
| Bacaan panjang | kertas `#f6eedf`, tinta `#2a1f17` | Legenda dan contoh resensi dibaca di lembar terang, lebih nyaman untuk teks panjang. |
| Selendang | ungu `#6b3fa0` ke `#c77dff` | Selendang ungu Dewi Setyowati, hanya untuk bilah kemajuan membaca legenda. |

## Tema: siang, sore, malam

Palet di atas adalah tema **malam** (bawaan). Ada dua tema lain, dipilih pemilik pada 2026-12-05.

- **Cara memilih.** Saat pertama dibuka, tema mengikuti jam perangkat: siang 06.00–14.59, sore 15.00–17.59, malam 18.00–05.59. Tombol di header (ikon matahari, senja, atau bulan) mengganti tema; pilihan disimpan di perangkat. "Ikuti jam" mengembalikan ke otomatis. Skrip kecil di `<head>` memasang tema sebelum halaman digambar, jadi warna tidak berkedip.
- **Peran warna.** Di CSS, `malam` berarti latar dasar dan `krem` berarti teks utama. Di tema siang keduanya bertukar, sehingga komponen tidak perlu tahu tema yang sedang aktif. Garis dan bayangan tipis memakai `kabut` (putih di tema gelap, cokelat tua di tema siang), bukan `white`.
- **Siang.** Langit biru, matahari tinggi, tanah dan pohon hijau. Antarmuka terang: panel krem `#fdf9f2`, teks `#2a1f17`, redup `#5c4a3c`. Aksen digelapkan supaya terbaca di latar terang: api `#b0440c`, emas `#8a5600`, sungai `#1b5ea3`, jati `#1c6e44`, bata `#b0312b`. Tidak ada kunang-kunang dan bintang. Dunia 3D tidak diberi lapisan putih; teks hero dibaca di atas papan krem kecil (`.papan-hero`) selebar teksnya.
- **Sore.** Senja ungu-jingga dengan matahari rendah di arah hulu dan sedikit bintang. Antarmuka tetap gelap, tetapi hangat (dasar `#150b17`, redup `#d2b8b2`). Kunang-kunang mulai muncul.
- **Kontras terukur.** Semua teks dan aksen di ketiga tema lolos 4,5:1 di atas panel. Angka terendah 4,71:1 (api di kotak api/10, tema siang).
- **Dunia 3D** bergeser perlahan dari suasana lama ke suasana baru (langit, matahari/bulan, cahaya, kabut, bukit, sungai). Saat animasi dijeda, pergantiannya langsung.

## Tipografi

- **Fraunces** (serif, judul dan bacaan legenda): nada bercerita, cocok untuk cerita rakyat.
- **Plus Jakarta Sans** (teks antarmuka): karya Tokotype, foundry Indonesia; jelas di layar kecil.

## Permukaan

- **Kaca (blur)** hanya pada header dan navigasi bagian, karena keduanya menempel di atas isi yang bergulir.
- **Panel isi** pekat dan rata, tanpa blur dan bayangan.
- **Bayangan** hanya sebagai penanda elevasi: header, navigasi bagian, dan lembar kertas legenda.
- **Teks di atas dunia 3D** selalu berada di atas selubung gelap; di layar lebar sisi kiri dibuat pekat.

## Halaman tanpa gulir

- **Halaman tidak digulir.** Setiap halaman pas satu layar (`h-dvh`). Isi dibagi ke beberapa layar oleh `<Panggung>` (`components/panggung.tsx`): layar pertama adalah pembuka di atas dunia 3D, lalu setiap bab tampil di panel.
- **Isi panjang dipecah otomatis.** Blok di setiap bab diukur di perangkat siswa dan disusun ke layar sebanyak yang muat. Subjudul ikut ke layar berikutnya bersama isinya, dan baris kisi tidak dipotong. Daftar dipecah per butir dan nomornya berlanjut. Subjudul dan kepala legenda tidak pernah sendirian di satu layar. Blok yang lebih tinggi dari satu layar (Google Form setinggi aslinya, latihan interaktif, tabel panjang, paragraf legenda di HP) digulir di dalam panel; kalimat pengantar pendek tetap satu layar dengannya, dengan petunjuk "Geser ke bawah" dan bayangan di tepi bawah selama masih ada isi di bawahnya.
- **Pindah layar:** tombol Sebelumnya/Berikutnya, daftar bab di bilah bawah (pilihan bab di HP), tombol panah atau Page Up/Down, roda mouse, dan usap ke kiri atau kanan. Di layar pertama dan terakhir, tombol berpindah ke halaman sebelum atau sesudahnya.
- **Kamera dunia 3D** naik ke langit saat siswa masuk ke isi, menggantikan efek gulir sebelumnya.
- **Footer dihapus dari tata letak.** Sumber legenda sudah tercantum di Profil.
- **Satu lebar untuk semua wadah: `max-w-6xl` (1152 px).** Header, pembuka, panel, dan bilah bawah segaris di setiap halaman. Paragraf, daftar, dan kotak catatan di dalam panel dibatasi 70ch.

## Hierarki kartu

- Kartu perhentian: perhentian berikutnya yang belum selesai ditonjolkan (berbingkai warna subbab dan berlabel "Perhentian berikutnya"); yang lain setara.
- Kartu langkah di Petunjuk dan kartu kolom di Ruang Menulis sengaja seragam, karena isinya berurutan dan setara (langkah 1 sampai 6, kolom 1 sampai 9).

## Aksesibilitas yang wajib dijaga

- Semua kontrol memakai kursor tangan; kontrol nonaktif memakai `not-allowed` dan tampil berbeda.
- Target sentuh minimum 44 px.
- Semua gerak berhenti dengan tombol "Jeda Animasi" atau pengaturan gerak dikurangi.
- Setiap interaksi 3D punya padanan tombol atau tautan biasa.
- Tanpa WebGL, situs tetap utuh dengan latar gradasi dan daftar perhentian.

## Keputusan pemilik

- 2026-12-03: nuansa malam dipertahankan (menggantikan palet cokelat tanah di dokumen konsep).
- 2026-12-03: logo nyala yang baru dipakai.
- 2026-12-05: panel isi dilebarkan agar segaris dengan header, hero, dan footer (audit 002, temuan 2, opsi A).
- 2026-12-05: halaman dibuat tanpa gulir; isi dipecah per layar.
- 2026-12-05: tiga tema (siang, sore, malam), awalnya mengikuti jam dan bisa diganti lewat tombol; tema siang memakai antarmuka terang.
- 2026-12-06: Profil memakai foto pengembang (dipotong setengah badan, `public/profil/pengembang.jpg`). Identitas yang ditampilkan hanya nama, NIM, prodi, fakultas, dan kampus; alamat rumah tidak dipasang karena situs ini publik.
- 2026-12-06: daftar pustaka di Profil memakai APA 7 dengan indentasi gantung, judul atau nama jurnal miring, dan tautan DOI yang bisa diklik. Isinya hanya rujukan skripsi yang mendasari materi dan legenda, bukan seluruh daftar pustaka skripsi.
- Tombol "Mulai Belajar" di Beranda berasal dari dokumen konsep dan belum diputuskan untuk diganti (temuan audit 20).
