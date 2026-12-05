-- seed.sql — initial editorial content for Bilqis Keysa Abiyana
-- Safe to run once on a fresh project.

insert into public.site_content (
  id, display_name, tagline, hero_kicker, hero_quote,
  manifesto_lead, manifesto_body, pull_quote,
  about_lead, about_body, principles, availability,
  location, school, period, skills
) values (
  1,
  'Bilqis Keysa Abiyana',
  'Pelajar. Pemimpin. Pencerita.',
  'Portofolio — Edisi 01 / 2026',
  'Dari panggung seminar hingga barisan Pramuka — belajar berdiri di depan, dan bertanggung jawab di belakang.',
  'Ada dua hal yang saya percaya: suara yang baik lahir dari keberanian, dan pemimpin yang baik lahir dari tanggung jawab.',
  'Bilqis Keysa Abiyana adalah pelajar SMAN 1 Gunungsindur yang menekuni public speaking, seni pertunjukan, dan kepemimpinan. Dari menjadi Master of Ceremony di seminar sekolah, membawakan monolog dan puisi, hingga memimpin ekstrakurikuler Pramuka, ia belajar bahwa percaya diri bukan tentang tidak pernah gugup — melainkan tentang datang dengan persiapan, berbicara dengan empati, dan menyelesaikan apa yang sudah dimulai.',
  'Percaya diri bukan berarti paling keras. Ia berarti paling siap.',
  'Saya belajar paling baik ketika diberi kepercayaan.',
  'Di sekolah, saya dikenal sebagai pelajar yang senang mencoba. Mulai dari memandu seminar, membawakan monolog dan puisi, menjadi panitia LDKS, hingga memimpin ekstrakurikuler Pramuka — setiap peran mengajarkan sisi berbeda dari tanggung jawab.

Sebagai Ketua Ekstrakurikuler Pramuka periode 2025/2026, saya belajar bahwa memimpin bukan hanya soal memberi arahan. Ia soal menyiapkan orang lain untuk berani, mendengarkan, dan memastikan setiap kegiatan punya pertanggungjawaban yang jelas. Saya juga terbiasa menyusun laporan pertanggungjawaban, merapikan administrasi, dan menutup program dengan evaluasi yang jujur.

Saya fasih berbahasa Inggris dan senang mempelajari hal baru dengan cepat. Bagi saya, rasa ingin tahu adalah bentuk keberanian: mau bertanya, mencoba, salah, lalu memperbaiki diri.',
  '[
    {"title": "Tanggung jawab", "body": "Menyelesaikan apa yang diambil, termasuk bagian yang tidak terlihat."},
    {"title": "Keberanian", "body": "Berdiri di depan, memulai percakapan, dan mengangkat gagasan."},
    {"title": "Rasa ingin tahu", "body": "Mempelajari hal baru dengan cepat, tekun, dan rendah hati."}
  ]'::jsonb,
  'Terbuka untuk kolaborasi, undangan MC, dan proyek belajar baru · 2026',
  'Gunungsindur, Bogor',
  'SMAN 1 Gunungsindur',
  '2024—2027',
  '[
    {"label": "Public Speaking & MC", "note": "Membawakan acara sekolah, seminar, dan forum kecil dengan alur yang jelas."},
    {"label": "Monolog & Puisi", "note": "Menghidupkan teks di atas panggung — suara, jeda, dan kehadiran."},
    {"label": "Kepemimpinan & Organisasi", "note": "Memimpin Pramuka 2025/2026, ketua kelas, dan terlibat di kepanitiaan LDKS."},
    {"label": "Laporan Pertanggungjawaban", "note": "Menyusun laporan kegiatan yang rapi, jujur, dan bisa dipertanggungjawabkan."},
    {"label": "Bahasa Inggris Fasih", "note": "Nyaman presentasi, menulis, dan belajar dalam bahasa Inggris."},
    {"label": "Pembelajar Cepat", "note": "Menjelajah hal baru dengan rasa ingin tahu dan disiplin."}
  ]'::jsonb
)
on conflict (id) do update set
  display_name = excluded.display_name,
  tagline = excluded.tagline,
  hero_kicker = excluded.hero_kicker,
  hero_quote = excluded.hero_quote,
  manifesto_lead = excluded.manifesto_lead,
  manifesto_body = excluded.manifesto_body,
  pull_quote = excluded.pull_quote,
  about_lead = excluded.about_lead,
  about_body = excluded.about_body,
  principles = excluded.principles,
  availability = excluded.availability,
  location = excluded.location,
  school = excluded.school,
  period = excluded.period,
  skills = excluded.skills;

insert into public.works (
  title, slug, category, year, excerpt, description,
  featured, published, sort_order
) values
(
  'Master of Ceremony — Seminar Sekolah',
  'master-of-ceremony-seminar-sekolah',
  'MC',
  '2025',
  'Memandu seminar sekolah dari pembukaan hingga penutup — menjaga alur, waktu, dan suasana tetap hidup.',
  'Sebagai Master of Ceremony pada seminar sekolah, saya bertanggung jawab membuka acara, memperkenalkan narasumber, menjaga alur perpindahan antar sesi, dan menutup kegiatan dengan ringkasan yang jelas.

Persiapan dilakukan jauh sebelum hari acara: menyusun rundown, menyesuaikan nama dan jabatan narasumber, menyiapkan transisi, serta mengantisipasi perubahan waktu. Di depan peserta, saya belajar membaca ruangan — kapan harus menahan tempo, kapan memberi ruang untuk pertanyaan, dan kapan cukup menjadi jembatan.

Pengalaman ini menguatkan cara saya berbicara di depan publik: bukan tentang menjadi pusat perhatian, tetapi tentang membuat acara terasa utuh dan peserta merasa dilibatkan.',
  true, true, 1
),
(
  'Monolog di Panggung Sekolah',
  'monolog-di-panggung-sekolah',
  'Pertunjukan',
  '2025',
  'Membawakan monolog di panggung sekolah — latihan menghidupkan teks, mengatur napas, dan menjaga kehadiran.',
  'Monolog memberi ruang untuk bekerja dengan teks secara intim. Saya melatih pemahaman naskah, penekanan, jeda, dan gerak tubuh agar cerita tersampaikan tanpa kehilangan kejujurannya.

Prosesnya dimulai dari membaca berulang, menandai bagian penting, lalu menguji tempo di depan cermin dan teman. Di panggung, saya belajar bahwa keberanian bukan berarti tidak gugup; ia berarti tetap hadir meski gugup.

Penampilan ini mengajarkan saya disiplin latihan dan cara mengelola energi di depan penonton.',
  true, true, 2
),
(
  'Pembacaan Puisi di Panggung Sekolah',
  'pembacaan-puisi-di-panggung-sekolah',
  'Sastra',
  '2025',
  'Membacakan puisi di panggung sekolah — menemukan ritme, jeda, dan rasa di antara baris.',
  'Pembacaan puisi menuntut kepekaan terhadap bunyi dan jeda. Saya memilih untuk tidak terburu-buru: memberi ruang pada setiap baris, menjaga artikulasi, dan membiarkan makna bekerja pelan-pelan.

Sebelum tampil, saya melatih pernapasan dan menandai bagian yang perlu ditekankan. Di panggung, saya belajar menyesuaikan diri dengan suasana ruangan — kapan suara perlu turun, kapan harus memberi kejutan.

Pengalaman ini melengkapi kemampuan public speaking saya: tidak semua pesan harus disampaikan dengan volume; sebagian justru sampai lewat ketenangan.',
  false, true, 3
),
(
  'Laporan Pertanggungjawaban Pramuka 2025/2026',
  'laporan-pertanggungjawaban-pramuka-2025-2026',
  'Organisasi',
  '2026',
  'Menyusun laporan pertanggungjawaban kepengurusan Pramuka 2025/2026 — dari data kegiatan hingga evaluasi.',
  'Sebagai Ketua Ekstrakurikuler Pramuka periode 2025/2026, saya bertanggung jawab memastikan setiap program memiliki catatan yang jelas. Laporan pertanggungjawaban disusun dari data kehadiran, rangkaian kegiatan, penggunaan anggaran, capaian, dan evaluasi.

Prosesnya mengajarkan ketelitian: merapikan data, memeriksa konsistensi angka, menulis dengan bahasa yang lugas, dan menyampaikan hal yang belum berjalan baik tanpa menghindar.

Bagi saya, laporan bukan formalitas akhir kepengurusan. Ia adalah bentuk tanggung jawab — bukti bahwa kepercayaan yang diberikan dikelola dengan serius.',
  true, true, 4
),
(
  'LDKS 2025 — Divisi Acara',
  'ldks-2025-divisi-acara',
  'Kepanitiaan',
  '2025',
  'Terlibat sebagai panitia LDKS — menyiapkan acara, menjaga alur, dan memastikan peserta mendapatkan pengalaman belajar.',
  'LDKS menjadi ruang belajar organisasi yang nyata: bekerja dalam tim, membagi peran, dan memastikan acara berjalan sesuai rencana. Saya terlibat dalam persiapan dan pelaksanaan, mulai dari kebutuhan acara hingga menjaga peserta tetap mengikuti alur.

Yang paling berkesan bukan saat semuanya rapi, tetapi saat ada hal tak terduga dan tim harus bergerak cepat. Di situ saya belajar komunikasi singkat, prioritas, dan kesediaan mengambil bagian yang kurang terlihat.

Pengalaman ini memperkuat cara saya bekerja dalam kepanitiaan: jelas soal peran, cepat soal koordinasi, dan tuntas soal tanggung jawab.',
  false, true, 5
)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  year = excluded.year,
  excerpt = excluded.excerpt,
  description = excluded.description,
  featured = excluded.featured,
  published = excluded.published,
  sort_order = excluded.sort_order;

insert into public.experiences (year, title, role, description, sort_order)
select * from (values
  ('2024', 'Awal di Gunungsindur', 'Pelajar', 'Mulai menempuh pendidikan di SMAN 1 Gunungsindur dan membuka babak baru sebagai pelajar.', 1),
  ('2025', 'Ketua Kelas', 'Kepemimpinan', 'Dipercaya memimpin kelas, menjaga komunikasi, dan mewakili teman-teman dalam urusan sekolah.', 2),
  ('2025', 'Panitia LDKS', 'Kepanitiaan', 'Terlibat dalam perencanaan dan pelaksanaan Latihan Dasar Kepemimpinan Siswa.', 3),
  ('2025', 'Panggung Sekolah', 'Seni & Public Speaking', 'Tampil sebagai MC seminar sekolah, membawakan monolog, dan membacakan puisi.', 4),
  ('2025/2026', 'Ketua Ekstrakurikuler Pramuka', 'Organisasi', 'Memimpin anggota, menyusun program kerja, dan bertanggung jawab atas laporan pertanggungjawaban kepengurusan.', 5),
  ('2026', 'Latihan Kepemimpinan', 'Pengembangan Diri', 'Mengikuti berbagai latihan kepemimpinan untuk memperkuat kapasitas organisasi dan kepercayaan diri.', 6)
) as v(year, title, role, description, sort_order)
where not exists (select 1 from public.experiences);

insert into public.gallery (title, caption, image_url, year, sort_order)
select * from (values
  ('Panggung & Suara', 'Catatan dari balik microphone: keberanian yang dilatih, bukan bawaan.', '/images/plates/plate-01.webp', '2025', 1),
  ('Alam & Kepemimpinan', 'Di Pramuka, memimpin dimulai dari kesiapan menolong.', '/images/plates/plate-02.webp', '2025', 2),
  ('Komando & Tanggung Jawab', 'Baris rapi bukan tujuan akhir — ia latihan untuk disiplin yang dibawa pulang.', '/images/plates/plate-03.webp', '2026', 3),
  ('Teks & Jeda', 'Monolog dan puisi mengajarkan bahwa jeda juga berbicara.', '/images/plates/plate-04.webp', '2025', 4),
  ('Laporan & Ketelitian', 'Kerja yang baik berakhir dengan catatan yang bisa dipertanggungjawabkan.', '/images/plates/plate-05.webp', '2026', 5),
  ('Ruang Belajar', 'Bahasa Inggris membuka pintu untuk belajar dari lebih banyak suara.', '/images/plates/plate-06.webp', '2025', 6)
) as g(title, caption, image_url, year, sort_order)
where not exists (select 1 from public.gallery);
