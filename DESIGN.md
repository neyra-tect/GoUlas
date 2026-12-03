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

## Tipografi

- **Fraunces** (serif, judul dan bacaan legenda): nada bercerita, cocok untuk cerita rakyat.
- **Plus Jakarta Sans** (teks antarmuka): karya Tokotype, foundry Indonesia; jelas di layar kecil.

## Permukaan

- **Kaca (blur)** hanya pada header dan navigasi bagian, karena keduanya menempel di atas isi yang bergulir.
- **Panel isi** pekat dan rata, tanpa blur dan bayangan.
- **Bayangan** hanya sebagai penanda elevasi: header, navigasi bagian, dan lembar kertas legenda.
- **Teks di atas dunia 3D** selalu berada di atas selubung gelap; di layar lebar sisi kiri dibuat pekat.

## Hierarki kartu

- Kartu perhentian: perhentian berikutnya yang belum selesai ditonjolkan (lebih lebar, berbingkai warna subbab); yang lain setara.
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
- Tombol "Mulai Belajar" di Beranda berasal dari dokumen konsep dan belum diputuskan untuk diganti (temuan audit 20).
