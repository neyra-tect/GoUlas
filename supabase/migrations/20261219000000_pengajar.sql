-- Akun pengajar. Siapa pun bisa mendaftar lewat /guru/daftar.
create table if not exists pengajar (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(nama) between 2 and 80),
  sekolah text not null check (char_length(sekolah) between 2 and 120),
  -- Bentuknya sama dengan siswa.kunci: nama|sekolah yang sudah dinormalisasi.
  kunci text not null unique,
  -- scrypt$garam$hash, dibuat lib/server/sandi.ts.
  sandi_hash text not null,
  dibuat timestamptz not null default now(),
  terakhir_masuk timestamptz not null default now()
);

alter table pengajar enable row level security;
grant select, insert, update, delete on table pengajar to service_role;
