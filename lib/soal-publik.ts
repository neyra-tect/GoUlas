import type { SoalPublik } from "./kontrak";
import type { SubbabId } from "./subbab";

/*
 * Teks soal dan opsi Ayo Berlatih (disalin dari Google Form Subbab A–E, 18-12-2026).
 * Aman dikirim ke peramban: kunci dan pembahasan ada di lib/server/soal.ts.
 */
export const soalPublik: Record<SubbabId, SoalPublik[]> = {
  a: [
    {
      id: "a-1",
      subbab: "a",
      nomor: 1,
      teks: "Karya fiksi adalah cerita yang dihasilkan dari ….",
      pilihan: [
        { kode: "A", teks: "Fakta dan data yang dikumpulkan peneliti" },
        { kode: "B", teks: "Imajinasi pengarang" },
        { kode: "C", teks: "Berita yang terjadi hari ini" },
        { kode: "D", teks: "Catatan perjalanan seseorang" },
      ],
    },
    {
      id: "a-2",
      subbab: "a",
      nomor: 2,
      teks: "Bagian cerita yang menunjukkan bahwa Legenda Asal Usul Bojonegoro termasuk legenda adalah ….",
      pilihan: [
        { kode: "A", teks: "Menceritakan asal-usul nama Bojonegoro" },
        { kode: "B", teks: "Tokohnya adalah binatang yang dapat berbicara" },
        { kode: "C", teks: "Ceritanya hanya terdiri atas satu adegan" },
        { kode: "D", teks: "Ditulis berdasarkan data penelitian" },
      ],
    },
    {
      id: "a-3",
      subbab: "a",
      nomor: 3,
      teks: "Legenda Asal Usul Bojonegoro tetap tergolong karya fiksi karena ….",
      pilihan: [
        { kode: "A", teks: "Ceritanya berasal dari daerah tertentu" },
        { kode: "B", teks: "Tokoh-tokohnya memiliki nama" },
        { kode: "C", teks: "Isinya hasil imajinasi dan tidak dapat dibuktikan sebagai fakta sejarah" },
        { kode: "D", teks: "Ceritanya dibaca oleh banyak orang" },
      ],
    },
  ],
  b: [
    {
      id: "b-1",
      subbab: "b",
      nomor: 1,
      teks: "Batikmadrim mengakui kekalahannya dengan jujur dan berjanji mengabdi kepada Anglingdarma. Watak Batikmadrim yang tampak dari perbuatan tersebut adalah ….",
      pilihan: [
        { kode: "A", teks: "Sombong dan keras kepala" },
        { kode: "B", teks: "Jujur dan setia" },
        { kode: "C", teks: "Pendendam" },
        { kode: "D", teks: "Pemalu" },
      ],
    },
    {
      id: "b-2",
      subbab: "b",
      nomor: 2,
      teks: "“Pada zaman dahulu, di sebelah utara Pegunungan Kendeng, berdiri sebuah kerajaan bernama Malowopati.” Latar yang terdapat dalam kalimat tersebut adalah ….",
      pilihan: [
        { kode: "A", teks: "Latar waktu dan tempat" },
        { kode: "B", teks: "Latar suasana dan waktu" },
        { kode: "C", teks: "Latar tempat dan tokoh" },
        { kode: "D", teks: "Latar suasana dan alur" },
      ],
    },
    {
      id: "b-3",
      subbab: "b",
      nomor: 3,
      teks: "Tema yang paling tepat untuk Legenda Asal Usul Bojonegoro adalah ….",
      pilihan: [
        { kode: "A", teks: "Persahabatan dua pemuda" },
        { kode: "B", teks: "Persaingan dua kerajaan" },
        { kode: "C", teks: "Kesetiaan dan pengorbanan" },
        { kode: "D", teks: "Keberhasilan berburu" },
      ],
    },
    {
      id: "b-4",
      subbab: "b",
      nomor: 4,
      teks: "Tahap alur yang paling menegangkan, yaitu saat Dewi Setyowati bersikeras pada keputusannya walau telah dinasihati, disebut ….",
      pilihan: [
        { kode: "A", teks: "Perkenalan" },
        { kode: "B", teks: "Klimaks" },
        { kode: "C", teks: "Penyelesaian" },
        { kode: "D", teks: "Awal cerita" },
      ],
    },
    {
      id: "b-5",
      subbab: "b",
      nomor: 5,
      teks: "Peristiwa dalam legenda disusun dari awal cerita secara berurutan hingga akhir. Jenis alur tersebut adalah ….",
      pilihan: [
        { kode: "A", teks: "Alur mundur" },
        { kode: "B", teks: "Alur campuran" },
        { kode: "C", teks: "Alur maju" },
        { kode: "D", teks: "Alur bolak-balik" },
      ],
    },
  ],
  c: [
    {
      id: "c-1",
      subbab: "c",
      nomor: 1,
      teks: "Kalimat berikut yang memuat pendapat, alasan, dan bukti dengan tepat adalah ….",
      pilihan: [
        { kode: "A", teks: "Ceritanya bagus sekali." },
        { kode: "B", teks: "Menurutku alurnya runtut karena percakapan dua cicak menjadi awal terjadinya peristiwa berikutnya." },
        { kode: "C", teks: "Aku suka Anglingdarma." },
        { kode: "D", teks: "Legenda ini panjang." },
      ],
    },
    {
      id: "c-2",
      subbab: "c",
      nomor: 2,
      teks: "Informasi tentang Dewi Setyowati yang masih kurang dalam legenda tersebut adalah ….",
      pilihan: [
        { kode: "A", teks: "Namanya" },
        { kode: "B", teks: "Hubungannya dengan Batikmadrim" },
        { kode: "C", teks: "Latar belakang dan sifatnya sejak awal" },
        { kode: "D", teks: "Pernikahannya dengan Anglingdarma" },
      ],
    },
    {
      id: "c-3",
      subbab: "c",
      nomor: 3,
      teks: "Penilaian yang tepat tentang latar legenda tersebut adalah ….",
      pilihan: [
        { kode: "A", teks: "Latar tidak jelas karena tidak ada nama tempat" },
        { kode: "B", teks: "Latar tempat dan waktu sudah jelas, tetapi belum digambarkan lewat pancaindra" },
        { kode: "C", teks: "Latar digambarkan sangat rinci dengan suara dan aroma" },
        { kode: "D", teks: "Latar hanya berupa suasana tanpa tempat" },
      ],
    },
    {
      id: "c-4",
      subbab: "c",
      nomor: 4,
      teks: "Dalam menilai sebuah cerita, sikap yang tepat adalah ….",
      pilihan: [
        { kode: "A", teks: "Menilai berdasarkan siapa yang menulis" },
        { kode: "B", teks: "Menilai dengan alasan dan bukti dari teks" },
        { kode: "C", teks: "Menilai hanya berdasarkan kesukaan pribadi" },
        { kode: "D", teks: "Menilai berdasarkan banyaknya halaman" },
      ],
    },
  ],
  d: [
    {
      id: "d-1",
      subbab: "d",
      nomor: 1,
      teks: "Makna denotatif adalah ….",
      pilihan: [
        { kode: "A", teks: "Makna kiasan yang bergantung perasaan" },
        { kode: "B", teks: "Makna sebenarnya yang lugas" },
        { kode: "C", teks: "Makna yang hanya dipakai dalam puisi" },
        { kode: "D", teks: "Makna yang berubah-ubah setiap orang" },
      ],
    },
    {
      id: "d-2",
      subbab: "d",
      nomor: 2,
      teks: "Kalimat yang mengandung makna konotatif adalah ….",
      pilihan: [
        { kode: "A", teks: "Adik membeli sepatu baru." },
        { kode: "B", teks: "Ayah membanting tulang demi keluarga." },
        { kode: "C", teks: "Ibu memasak di dapur." },
        { kode: "D", teks: "Kakak membaca buku di perpustakaan." },
      ],
    },
    {
      id: "d-3",
      subbab: "d",
      nomor: 3,
      teks: "“Dengan berat hati, Anglingdarma mengizinkan keinginan istrinya.” Makna ungkapan berat hati dalam kalimat itu adalah ….",
      pilihan: [
        { kode: "A", teks: "Hatinya memiliki bobot yang besar" },
        { kode: "B", teks: "Hatinya sedang sakit" },
        { kode: "C", teks: "Enggan atau terpaksa" },
        { kode: "D", teks: "Sangat bahagia" },
      ],
    },
    {
      id: "d-4",
      subbab: "d",
      nomor: 4,
      teks: "Dalam legenda, sebutan Ibu Negara bermakna konotatif, yaitu ….",
      pilihan: [
        { kode: "A", teks: "Istri presiden saat ini" },
        { kode: "B", teks: "Ibu kandung seluruh warga negara" },
        { kode: "C", teks: "Perempuan setia yang dihormati rakyat" },
        { kode: "D", teks: "Perempuan yang memimpin negara" },
      ],
    },
  ],
  e: [
    {
      id: "e-1",
      subbab: "e",
      nomor: 1,
      teks: "Tujuan utama menulis resensi adalah ….",
      pilihan: [
        { kode: "A", teks: "Menceritakan seluruh isi cerita secara rinci" },
        { kode: "B", teks: "Memberi penilaian dan membantu pembaca mengenal karya" },
        { kode: "C", teks: "Menyalin isi cerita" },
        { kode: "D", teks: "Menghafalkan nama tokoh" },
      ],
    },
    {
      id: "e-2",
      subbab: "e",
      nomor: 2,
      teks: "Urutan langkah menulis resensi yang tepat adalah ….",
      pilihan: [
        { kode: "A", teks: "Menulis paragraf, mengisi lembar penilaian, merevisi" },
        { kode: "B", teks: "Merevisi, menulis paragraf, mengisi lembar penilaian" },
        { kode: "C", teks: "Mengisi lembar penilaian, menulis paragraf, merevisi" },
        { kode: "D", teks: "Mengisi lembar penilaian, merevisi, menulis paragraf" },
      ],
    },
    {
      id: "e-3",
      subbab: "e",
      nomor: 3,
      teks: "Kalimat “Cerita ini mudah diikuti karena peristiwa-peristiwanya saling berkaitan” termasuk bagian resensi ….",
      pilihan: [
        { kode: "A", teks: "Identitas karya" },
        { kode: "B", teks: "Penilaian" },
        { kode: "C", teks: "Ringkasan" },
        { kode: "D", teks: "Judul" },
      ],
    },
    {
      id: "e-4",
      subbab: "e",
      nomor: 4,
      teks: "Setelah menulis draf resensi, tindakan yang paling tepat adalah ….",
      pilihan: [
        { kode: "A", teks: "Langsung mengirimkannya tanpa dibaca ulang" },
        { kode: "B", teks: "Membaca ulang dan memeriksa dengan checklist revisi" },
        { kode: "C", teks: "Menghapus seluruh tulisan" },
        { kode: "D", teks: "Menambah cerita sebanyak mungkin" },
      ],
    },
  ],
};

export function ambilSoalPublik(subbab: SubbabId): SoalPublik[] {
  return soalPublik[subbab];
}
