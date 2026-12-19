-- Salinan hasil per soal (kunci dan pembahasan) saat kuis dikirim,
-- supaya riwayat siswa tidak berubah bila bank soal direvisi.
alter table percobaan_kuis add column if not exists hasil_per_soal jsonb not null default '[]'::jsonb;
