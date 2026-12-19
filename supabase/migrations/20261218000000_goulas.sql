-- Skema GoUlas: akun siswa (nama + sekolah), kuis, tantangan, resensi.
-- Semua akses lewat server Next.js memakai service role. RLS aktif tanpa policy,
-- sehingga kunci anon/publik tidak bisa membaca atau menulis apa pun.

create table if not exists siswa (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(nama) between 2 and 80),
  sekolah text not null check (char_length(sekolah) between 2 and 120),
  -- nama|sekolah yang sudah dinormalisasi (huruf kecil, spasi dirapikan): satu akun per pasangan.
  kunci text not null unique,
  dibuat timestamptz not null default now(),
  terakhir_masuk timestamptz not null default now()
);

create index if not exists siswa_sekolah_idx on siswa (lower(sekolah));

create table if not exists percobaan_kuis (
  id bigint generated always as identity primary key,
  siswa_id uuid not null references siswa (id) on delete cascade,
  subbab text not null check (subbab in ('a', 'b', 'c', 'd', 'e')),
  -- {"1": "B", "2": "A", ...}: nomor soal ke kode opsi.
  jawaban jsonb not null,
  benar int not null check (benar >= 0),
  total int not null check (total > 0),
  skor int not null check (skor between 0 and 100),
  dikirim_pada timestamptz not null default now()
);

create index if not exists percobaan_kuis_siswa_idx on percobaan_kuis (siswa_id, subbab, dikirim_pada);

create table if not exists tantangan (
  siswa_id uuid not null references siswa (id) on delete cascade,
  subbab text not null check (subbab in ('a', 'b', 'c', 'd', 'e')),
  teks text not null default '' check (char_length(teks) <= 6000),
  diperbarui timestamptz not null default now(),
  skor_guru int check (skor_guru between 0 and 100),
  komentar_guru text check (char_length(komentar_guru) <= 2000),
  dinilai_pada timestamptz,
  primary key (siswa_id, subbab)
);

create table if not exists resensi (
  siswa_id uuid primary key references siswa (id) on delete cascade,
  isian jsonb not null default '{}'::jsonb,
  status text not null default 'draf' check (status in ('draf', 'dikirim')),
  dikirim_pada timestamptz,
  nilai_rubrik jsonb,
  total int check (total between 0 and 100),
  komentar_guru text check (char_length(komentar_guru) <= 2000),
  dinilai_pada timestamptz,
  diperbarui timestamptz not null default now()
);

alter table siswa enable row level security;
alter table percobaan_kuis enable row level security;
alter table tantangan enable row level security;
alter table resensi enable row level security;
