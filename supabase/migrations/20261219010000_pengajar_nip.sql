-- Sudah dijalankan, tetapi NIP batal dipakai: aplikasi tidak membaca atau mengisi kolom nip.
alter table pengajar add column if not exists nip text unique check (nip ~ '^([0-9]{16}|[0-9]{18})$');
alter table pengajar alter column kunci drop not null;
