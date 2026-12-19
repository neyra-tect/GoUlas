-- Project ini tidak memberi hak tabel otomatis ke role API. Server Next.js memakai service_role,
-- jadi hak diberikan eksplisit hanya ke role itu. anon dan authenticated sengaja tidak diberi apa pun.
grant usage on schema public to service_role;
grant select, insert, update, delete on table siswa, percobaan_kuis, tantangan, resensi to service_role;
grant usage, select on all sequences in schema public to service_role;
