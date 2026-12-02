import { Question } from '../types';
import imgBerjalanLurus from '../assets/images/gerak_berjalan_lurus_1796193530544.jpg';
import imgBerlariRintangan from '../assets/images/gerak_berlari_rintangan_1796193530530.jpg';
import imgMelompatDuaKaki from '../assets/images/gerak_melompat_dua_kaki_1796193531089.jpg';
import imgMemutarLengan from '../assets/images/gerak_memutar_lengan_1796193532398.jpg';
import imgMembungkukLentur from '../assets/images/gerak_membungkuk_lentur_1796193532757.jpg';
import imgKeseimbanganPesawat from '../assets/images/gerak_keseimbangan_pesawat_1796193532799.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. PILIHAN GANDA (18 SOAL: No. 1 - 18)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Pengertian Gerak Lokomotor',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Gerakan tubuh yang ditandai dengan berpindahnya posisi tubuh dari satu tempat ke tempat lain disebut gerak...',
    options: [
      { id: 'A', text: 'Non-lokomotor' },
      { id: 'B', text: 'Lokomotor' },
      { id: 'C', text: 'Diam di tempat' },
      { id: 'D', text: 'Tidur telentang' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gerak lokomotor adalah gerak dasar yang membuat tubuh berpindah tempat, seperti berjalan, berlari, dan melompat.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Gerak Berjalan Lurus',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgBerjalanLurus,
    imageAlt: 'Ilustrasi siswa kelas 1 SD berjalan lurus ke depan di lintasan sekolah',
    text: 'Perhatikan gambar di atas! Siswa pada gambar sedang melakukan gerak dasar lokomotor berupa...',
    options: [
      { id: 'A', text: 'Duduk bersila di matras' },
      { id: 'B', text: 'Berjalan lurus ke depan' },
      { id: 'C', text: 'Memutar pinggang di tempat' },
      { id: 'D', text: 'Membungkuk menyentuh lantai' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar menunjukkan siswa berjalan lurus ke depan di lintasan dengan posisi badan tegak, pandangan ke depan, dan ayunan tangan bergantian.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Sikap Tubuh Saat Berjalan',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Saat melakukan gerak berjalan ke depan yang baik dan benar, arah pandangan mata kita sebaiknya tertuju ke...',
    options: [
      { id: 'A', text: 'Bawah melihat ujung sepatu terus-menerus' },
      { id: 'B', text: 'Depan agar aman dan langkah tetap lurus' },
      { id: 'C', text: 'Samping kiri sepanjang jalan' },
      { id: 'D', text: 'Belakang sambil menoleh terus' },
    ],
    correctAnswer: 'B',
    explanation:
      'Saat berjalan, badan tegak dan pandangan mata lurus ke depan agar dapat melihat arah lintasan dan menghindari rintangan.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Ayunan Lengan Saat Berjalan',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    text: 'Ketika kaki kanan melangkah ke depan saat berjalan, lengan yang diayunkan ke depan adalah...',
    options: [
      { id: 'A', text: 'Lengan kanan bersamaan dengan kaki kanan' },
      { id: 'B', text: 'Lengan kiri secara berlawanan agar seimbang' },
      { id: 'C', text: 'Kedua lengan diangkat tinggi di atas kepala' },
      { id: 'D', text: 'Kedua lengan menempel kaku di samping badan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Saat berjalan normal, gerakan kaki dan lengan berlawanan: kaki kanan melangkah ke depan diiringi ayunan lengan kiri ke depan agar tubuh seimbang.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Gerak Berlari Melewati Rintangan',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    imageUrl: imgBerlariRintangan,
    imageAlt: 'Ilustrasi siswi kelas 1 SD berlari zig-zag melewati kerucut rintangan',
    text: 'Perhatikan gambar di atas! Siswi tersebut berpindah tempat dengan cepat melewati kerucut berwarna oranye. Gerakan yang dilakukan adalah...',
    options: [
      { id: 'A', text: 'Berlari berkelok-kelok (zig-zag)' },
      { id: 'B', text: 'Berdiri tegak tanpa bergerak' },
      { id: 'C', text: 'Duduk meluruskan kedua kaki' },
      { id: 'D', text: 'Menggelengkan kepala di tempat' },
    ],
    correctAnswer: 'A',
    explanation:
      'Berlari zig-zag melewati kerucut termasuk gerak lokomotor karena tubuh berpindah tempat dengan cepat mengikuti jalur berkelok.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Perbedaan Berjalan dan Berlari',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Perbedaan yang paling tampak antara gerak berjalan dan gerak berlari adalah...',
    options: [
      { id: 'A', text: 'Saat berjalan badan selalu berbaring di tanah' },
      { id: 'B', text: 'Saat berlari langkah lebih cepat dan ada saat kedua kaki melayang di udara' },
      { id: 'C', text: 'Saat berlari kita tidak pernah berpindah tempat' },
      { id: 'D', text: 'Saat berjalan kita harus melompat setinggi mungkin' },
    ],
    correctAnswer: 'B',
    explanation:
      'Saat berjalan selalu ada satu kaki yang menempel di tanah, sedangkan saat berlari langkahnya lebih cepat dan terdapat fase kedua kaki melayang sejenak di udara.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Gerak Melompat ke Depan',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgMelompatDuaKaki,
    imageAlt: 'Ilustrasi siswa kelas 1 SD melompat ke depan melewati garis di lapangan',
    text: 'Perhatikan gambar di atas! Gerak dasar lokomotor yang dilakukan siswa untuk melewati garis putih pada gambar adalah...',
    options: [
      { id: 'A', text: 'Membungkuk' },
      { id: 'B', text: 'Melompat ke depan' },
      { id: 'C', text: 'Memutar lengan' },
      { id: 'D', text: 'Duduk bersimpuh' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar menunjukkan gerakan melompat melewati garis putih dengan tolakan kaki ke depan. Melompat termasuk gerak lokomotor karena berpindah tempat.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Cara Mendarat Saat Melompat',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Agar lutut tidak sakit dan tubuh tetap seimbang saat mendarat setelah melompat, posisi kedua lutut sebaiknya...',
    options: [
      { id: 'A', text: 'Dikunci lurus dan kaku sekali' },
      { id: 'B', text: 'Sedikit ditekuk (mengeper) saat kaki menyentuh tanah' },
      { id: 'C', text: 'Dijauhkan ke belakang hingga jatuh duduk' },
      { id: 'D', text: 'Hanya menggunakan ujung satu tumit saja' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menekuk kedua lutut sedikit (mengeper) saat mendarat berfungsi meredam benturan sehingga kaki dan lutut tetap aman serta tidak cedera.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Contoh Gerak Lokomotor Lainnya',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Saat bermain tapak gunung (engklek) di halaman sekolah, Edo berpindah kotak menggunakan tolakan satu kaki. Gerakan tersebut disebut...',
    options: [
      { id: 'A', text: 'Berjingkat / melompat dengan satu kaki' },
      { id: 'B', text: 'Menggelengkan kepala ke kanan' },
      { id: 'C', text: 'Memutar pergelangan tangan di tempat' },
      { id: 'D', text: 'Membungkuk di atas matras' },
    ],
    correctAnswer: 'A',
    explanation:
      'Berjingkat atau melompat satu kaki berpindah dari satu petak ke petak lainnya merupakan contoh gerak dasar lokomotor.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Pengertian Gerak Non-Lokomotor',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Gerakan tubuh yang dilakukan secara aktif di tempat tanpa berpindah posisi ke tempat lain disebut gerak...',
    options: [
      { id: 'A', text: 'Lokomotor' },
      { id: 'B', text: 'Non-lokomotor' },
      { id: 'C', text: 'Berlari cepat' },
      { id: 'D', text: 'Melompat jauh' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gerak non-lokomotor adalah gerakan mengolah tubuh di tempat tanpa berpindah tempat, misalnya memutar lengan, menekuk lutut, membungkuk, dan meliukkan badan.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Gerak Memutar Lengan di Tempat',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    imageUrl: imgMemutarLengan,
    imageAlt: 'Ilustrasi siswi kelas 1 SD berdiri di tempat memutar kedua lengan melingkar',
    text: 'Perhatikan gambar di atas! Siswi tersebut berdiri di tempat sambil menggerakkan kedua lengannya melingkar. Gerakan yang dilakukan termasuk gerak non-lokomotor berupa...',
    options: [
      { id: 'A', text: 'Memutar kedua lengan' },
      { id: 'B', text: 'Berlari cepat ke depan' },
      { id: 'C', text: 'Melompat melewati tali' },
      { id: 'D', text: 'Berjalan mundur' },
    ],
    correctAnswer: 'A',
    explanation:
      'Memutar kedua lengan dilakukan dengan kaki tetap diam di tempat. Gerakan ini berguna untuk melenturkan persendian bahu dan lengan sebelum berolahraga.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Gerak Menekuk Kepala dan Leher',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Saat pemanasan sebelum olahraga, guru PJOK meminta siswa menolehkan kepala ke kiri dan ke kanan secara perlahan di tempat. Gerakan tersebut bertujuan melatih kelenturan...',
    options: [
      { id: 'A', text: 'Pergelangan kaki' },
      { id: 'B', text: 'Otot dan sendi leher' },
      { id: 'C', text: 'Jari-jari kaki' },
      { id: 'D', text: 'Lutut bagian bawah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menolehkan dan menundukkan kepala secara perlahan adalah gerak non-lokomotor untuk melemaskan otot dan persendian leher.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Gerak Meliukkan Badan',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Berdiri tegak dengan kedua tangan di pinggang, lalu memiringkan badan ke kanan dan ke kiri seperti pohon tertiup angin disebut gerak...',
    options: [
      { id: 'A', text: 'Meliukkan badan' },
      { id: 'B', text: 'Berlari zig-zag' },
      { id: 'C', text: 'Melompat ke samping' },
      { id: 'D', text: 'Berjalan jinjit ke depan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Meliukkan badan ke kanan dan ke kiri di tempat merupakan gerak non-lokomotor untuk melatih kelenturan otot pinggang dan punggung.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Gerak Menekuk Lutut di Tempat',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Dayu berdiri di tempat, kemudian menarik dan menekuk satu lutut ke depan dada sambil dipegang kedua tangan. Gerakan Dayu tersebut termasuk gerak...',
    options: [
      { id: 'A', text: 'Lokomotor karena kaki diangkat' },
      { id: 'B', text: 'Non-lokomotor karena tidak berpindah tempat' },
      { id: 'C', text: 'Berlari di lapangan' },
      { id: 'D', text: 'Meloncat ke depan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Meskipun satu kaki diangkat dan lutut ditekuk, Dayu tetap berada pada posisi yang sama (tidak berpindah tempat), sehingga termasuk gerak non-lokomotor.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Memilih Gerak Berdasarkan Konteks',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Lani dan teman-teman bermain permainan "Meniru Katak Berpindah Kolam". Mereka melompat dari satu lingkaran ke lingkaran lain di halaman sekolah. Gerakan utama dalam permainan tersebut termasuk...',
    options: [
      { id: 'A', text: 'Gerak non-lokomotor karena kaki ditekuk' },
      { id: 'B', text: 'Gerak lokomotor karena tubuh berpindah dari satu lingkaran ke lingkaran lain' },
      { id: 'C', text: 'Gerak berdiam diri tanpa bergerak' },
      { id: 'D', text: 'Gerak memutar pinggang di tempat' },
    ],
    correctAnswer: 'B',
    explanation:
      'Walaupun katak menekuk lutut sebelum melompat, tujuan dan hasil gerakannya adalah berpindah dari satu lingkaran ke lingkaran lain, sehingga termasuk gerak lokomotor.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Mengelompokkan Gerak Non-Lokomotor',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Di antara kelompok kegiatan berikut, manakah yang seluruhnya merupakan contoh gerak dasar non-lokomotor?',
    options: [
      { id: 'A', text: 'Berjalan lurus, berlari cepat, dan melompat jauh' },
      { id: 'B', text: 'Membungkuk, memutar pinggang, dan mengayun lengan di tempat' },
      { id: 'C', text: 'Berlari estafet, berjingkat ke depan, dan membungkuk' },
      { id: 'D', text: 'Melompati rintangan, berjalan mundur, dan memutar bahu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Membungkuk, memutar pinggang, dan mengayun lengan di tempat semuanya dilakukan tanpa berpindah posisi tubuh, sehingga ketiganya adalah gerak non-lokomotor.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Manfaat Pemanasan Non-Lokomotor',
    elemen: 'Bergaya Hidup Aktif',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Sebelum berlari atau bermain di lapangan, kita melakukan gerakan memutar lengan dan menekuk kaki di tempat sebagai pemanasan agar...',
    options: [
      { id: 'A', text: 'Tubuh cepat lelah sebelum bermain' },
      { id: 'B', text: 'Otot menjadi lentur dan terhindar dari cedera' },
      { id: 'C', text: 'Sepatu olahraga menjadi kotor' },
      { id: 'D', text: 'Kita boleh tidak mendengarkan guru' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gerakan pemanasan non-lokomotor membantu menyiapkan otot dan persendian tubuh agar lebih siap, lentur, serta mencegah cedera saat berlari atau melompat.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Keselamatan Saat Gerak Lokomotor',
    elemen: 'Bergaya Hidup Aktif',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Saat melakukan gerak berlari bersama teman-teman di lapangan sekolah, sikap yang paling tepat untuk menjaga keselamatan adalah...',
    options: [
      { id: 'A', text: 'Mendorong bahu teman agar kita sampai paling depan' },
      { id: 'B', text: 'Berlari di jalur masing-masing dan menjaga jarak aman dengan teman' },
      { id: 'C', text: 'Berlari sambil menutup kedua mata dengan tangan' },
      { id: 'D', text: 'Melepas tali sepatu dan membiarkannya terjuntai panjang' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berlari di jalur masing-masing serta menjaga jarak aman mencegah tabrakan dan membuat kegiatan olahraga berlangsung aman serta menyenangkan.',
  },

  // =========================================================================
  // 2. PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: No. 19 - 21)
  //    Setiap soal memiliki tepat 3 pilihan jawaban (A, B, C)
  // =========================================================================
  {
    id: 19,
    type: 'pgk',
    topic: 'Gerak Membungkuk & Ciri Non-Lokomotor',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgMembungkukLentur,
    imageAlt: 'Ilustrasi siswa kelas 1 SD membungkuk menyentuh ujung jari kaki di atas matras',
    text: 'Perhatikan gambar siswa di atas yang sedang membungkuk di atas matras! Pilihlah semua pernyataan yang BENAR sesuai gambar tersebut! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Gerakan pada gambar merupakan contoh gerak dasar non-lokomotor' },
      { id: 'B', text: 'Posisi kedua kaki tetap berada di tempat dan tidak berpindah' },
      { id: 'C', text: 'Siswa tersebut sedang berlari cepat mengelilingi lapangan' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Siswa pada gambar melakukan gerak membungkuk di atas matras:\n- Membungkuk termasuk gerak non-lokomotor (A Benar).\n- Posisi kaki tetap diam di tempat (B Benar).\n- Siswa tidak sedang berlari mengelilingi lapangan (C Salah).',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Identifikasi Contoh Gerak Lokomotor',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L2',
    difficulty: 'Mudah',
    text: 'Manakah di antara kegiatan berikut yang termasuk contoh gerak dasar lokomotor? (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Berjalan maju mengikuti garis lurus di halaman sekolah' },
      { id: 'B', text: 'Melompat ke depan melewati rintangan kardus rendah' },
      { id: 'C', text: 'Memutar kepala ke kiri dan kanan sambil duduk diam' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Berjalan maju (A) dan melompat ke depan (B) membuat tubuh berpindah tempat sehingga termasuk gerak lokomotor. Memutar kepala sambil duduk diam (C) adalah gerak non-lokomotor.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Sikap Sportif & Aman Saat Olahraga',
    elemen: 'Bergaya Hidup Aktif',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Saat praktik gerak berjalan, berlari, dan senam peregangan bersama teman di kelas I, sikap baik yang harus kita lakukan adalah... (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Memakai pakaian olahraga dan sepatu yang terikat rapi' },
      { id: 'B', text: 'Mengikuti aba-aba peluit guru dan mengantre dengan tertib' },
      { id: 'C', text: 'Menarik baju teman yang sedang berlari agar terjatuh' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Memakai pakaian dan sepatu olahraga rapi (A) serta mengikuti aba-aba guru dengan tertib (B) menjaga keamanan dan sportivitas. Menarik baju teman sangat berbahaya dan tidak sportif (C Salah).',
  },

  // =========================================================================
  // 3. PILIHAN GANDA KATEGORI BENAR/SALAH (9 SOAL: No. 22 - 30)
  //    Setiap soal memiliki tepat 3 pernyataan yang direspons Benar / Salah
  // =========================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Ciri Gerak Dasar Berjalan',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Perhatikan aturan gerak dasar berjalan berikut ini. Tentukan kebenaran setiap pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Berjalan termasuk gerak lokomotor karena tubuh berpindah dari satu tempat ke tempat lain.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Saat berjalan ke depan, posisi badan harus tegak dan pandangan mata melihat ke depan.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Berjalan dilakukan dengan cara memutar pinggang di tempat tanpa melangkahkan kaki.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Berjalan membuat tubuh berpindah tempat (BENAR).\n2. Sikap berjalan yang baik adalah badan tegak dan pandangan ke depan (BENAR).\n3. Memutar pinggang di tempat tanpa melangkah bukan berjalan, melainkan gerak non-lokomotor (SALAH).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Ciri Gerak Dasar Berlari',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Cermati pernyataan tentang gerak dasar berlari berikut. Tentukan kebenaran masing-masing pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Berlari dilakukan dengan langkah kaki yang lebih cepat dibandingkan berjalan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Saat berlari, kedua siku tangan ditekuk ringan dan diayunkan seirama dengan langkah kaki.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Berlari termasuk gerak non-lokomotor karena tidak membuat kita berpindah tempat.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Kecepatan langkah berlari lebih cepat daripada berjalan (BENAR).\n2. Menekuk siku dan mengayunkan tangan membantu keseimbangan dan kecepatan lari (BENAR).\n3. Berlari memindahkan tubuh ke tempat lain sehingga merupakan gerak lokomotor (SALAH).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Gerak Melompat dan Meloncat',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Perhatikan pernyataan mengenai gerak melompat dan meloncat berikut ini. Tentukan kebenaran setiap pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Saat mendarat setelah melompat, kedua lutut ditekuk sedikit agar pendaratan terasa empuk dan aman.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menirukan gerakan katak melompat dari satu lingkaran ke lingkaran lain adalah gerak lokomotor.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Ketika melompat ke depan, kedua kaki harus diluruskan kaku saat menyentuh tanah.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Lutut ditekuk sedikit (mengeper) saat mendarat mencegah cedera (BENAR).\n2. Katak melompat berpindah tempat dari lingkaran ke lingkaran (BENAR).\n3. Mendarat dengan kaki kaku dapat menyakiti lutut dan pergelangan kaki (SALAH).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Gerak Keseimbangan Sikap Kapal Terbang',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgKeseimbanganPesawat,
    imageAlt: 'Ilustrasi siswi kelas 1 SD melakukan sikap kapal terbang berdiri dengan satu kaki di atas matras',
    text: 'Perhatikan gambar gerakan menirukan kapal terbang di atas! Tentukan kebenaran setiap pernyataan sesuai gambar tersebut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Gerakan pada gambar dilakukan dengan berdiri bertumpu pada satu kaki di tempat.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Merentangkan kedua lengan ke samping membantu menjaga keseimbangan tubuh agar tidak jatuh.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Sikap kapal terbang di tempat seperti gambar tersebut termasuk gerak lokomotor.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Siswi berdiri seimbang di atas satu kaki sambil mengangkat satu kaki ke belakang (BENAR).\n2. Rentangan kedua tangan ke samping menjaga keseimbangan tubuh (BENAR).\n3. Sikap kapal terbang dilakukan diam di tempat tanpa berpindah posisi, sehingga termasuk gerak non-lokomotor (SALAH).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Gerak Mengayun dan Memutar',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Cermati pernyataan tentang gerak mengayun dan memutar di tempat berikut. Tentukan kebenaran setiap pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Mengayun kedua lengan ke depan dan ke belakang di tempat termasuk gerak non-lokomotor.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Memutar pergelangan tangan dan pergelangan kaki sebelum olahraga membantu melemaskan sendi.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Gerak memutar pinggang mengharuskan kita berlari mengelilingi lapangan sekolah.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Mengayun lengan tanpa berpindah kaki adalah gerak non-lokomotor (BENAR).\n2. Memutar sendi tangan dan kaki melemaskan otot sebelum beraktivitas (BENAR).\n3. Memutar pinggang dilakukan dengan kaki tetap berdiri di tempat (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Gerak Menekuk dan Membungkuk',
    elemen: 'Terampil Bergerak',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Perhatikan pernyataan mengenai gerak menekuk dan membungkuk berikut. Tentukan kebenaran setiap pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Gerakan membungkuk untuk menyentuh ujung jari kaki melatih kelenturan otot punggung dan kaki.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Menekuk kedua lutut setengah jongkok di tempat dapat melatih kekuatan otot kaki.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Saat membungkuk di tempat, kaki kita harus terus berjalan maju ke depan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Membungkuk meregangkan otot punggung dan paha belakang (BENAR).\n2. Menekuk lutut di tempat menguatkan otot paha dan lutut (BENAR).\n3. Membungkuk di tempat dilakukan dengan kedua kaki berdiri diam (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Perbandingan Gerak Lokomotor & Non-Lokomotor',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Bandingkan antara gerak dasar lokomotor dan gerak dasar non-lokomotor berikut ini. Tentukan kebenaran setiap pernyataan (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Gerak lokomotor membuat posisi tubuh berpindah tempat, sedangkan gerak non-lokomotor dilakukan di tempat.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Berjalan, berlari, dan melompat adalah kelompok gerak dasar lokomotor.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Meliukkan badan dan mengayun lengan di tempat memiliki arti yang sama dengan berlari cepat.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Ciri pembeda utama: lokomotor berpindah tempat, non-lokomotor diam di tempat (BENAR).\n2. Berjalan, berlari, dan melompat termasuk gerak lokomotor (BENAR).\n3. Meliukkan badan dan mengayun lengan di tempat adalah non-lokomotor, berbeda dengan berlari cepat (SALAH).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Kombinasi Gerak Dalam Permainan Sederhana',
    elemen: 'Belajar Melalui Gerak',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Dalam permainan "Lampu Merah, Lampu Hijau" di pelajaran PJOK, siswa berjalan/berlari saat lampu hijau dan berhenti mematung dengan satu kaki atau membungkuk saat lampu merah. Tentukan kebenaran pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Saat bergerak maju menuju garis akhir ketika "Lampu Hijau", siswa melakukan gerak lokomotor.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Saat berhenti di tempat sambil mempertahankan posisi seimbang ketika "Lampu Merah", siswa melakukan gerak non-lokomotor.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Permainan tersebut sama sekali tidak melatih keseimbangan dan kelincahan tubuh siswa.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Bergerak maju menuju garis akhir adalah gerak lokomotor (BENAR).\n2. Menahan pose di tempat saat berhenti melatih gerak non-lokomotor (BENAR).\n3. Permainan tersebut justru melatih kelincahan, konsentrasi, dan keseimbangan siswa (SALAH).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Kebiasaan Sehat & Etika Berolahraga',
    elemen: 'Bergaya Hidup Aktif',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Siswa kelas I SD Negeri 1 Airkuning sedang mengikuti pelajaran PJOK di halaman sekolah. Tentukan kebenaran setiap pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Minum air putih secukupnya setelah berolahraga membantu mengganti cairan tubuh yang hilang.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Melakukan pendinginan dengan menarik napas perlahan dan melemaskan lengan setelah berlari baik untuk tubuh.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Kita boleh saling mendorong teman ketika antre melakukan gerakan melompat.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Minum air putih setelah olahraga menjaga tubuh tetap segar dan tidak kekurangan cairan (BENAR).\n2. Pendinginan menenangkan napas dan melemaskan otot setelah bergerak aktif (BENAR).\n3. Saling mendorong saat mengantre berbahaya dan bisa membuat teman terjatuh (SALAH).',
  },
];
