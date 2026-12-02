import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase A (Kelas I) Mata Pelajaran PJOK
 * Lingkup Materi: Gerak Dasar Lokomotor dan Non-Lokomotor
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal PJOK Kelas I Kurikulum Merdeka (Fase A)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal pengertian gerak dasar lokomotor.',
    indikatorSoal:
      'Disajikan deskripsi gerakan tubuh yang berpindah dari satu tempat ke tempat lain, peserta didik dapat menentukan nama jenis gerak dasar tersebut dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi contoh gerak dasar lokomotor berjalan lurus.',
    indikatorSoal:
      'Disajikan gambar siswa berjalan lurus di lintasan sekolah, peserta didik dapat mengidentifikasi gerakan yang diperagakan dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami sikap tubuh dan arah pandangan saat berjalan.',
    indikatorSoal:
      'Disajikan pertanyaan tentang sikap berjalan ke depan, peserta didik dapat menentukan arah pandangan mata yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan koordinasi langkah kaki dan ayunan lengan saat berjalan.',
    indikatorSoal:
      'Disajikan deskripsi langkah kaki kanan ke depan, peserta didik dapat menentukan ayunan lengan yang seimbang saat berjalan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi variasi gerak dasar berlari melewati rintangan.',
    indikatorSoal:
      'Disajikan gambar siswi berlari berkelok-kelok melewati kerucut rintangan, peserta didik dapat menentukan jenis gerakan yang dilakukan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan karakteristik gerak dasar berjalan dan berlari.',
    indikatorSoal:
      'Disajikan perbandingan gerak lokomotor, peserta didik dapat menentukan perbedaan utama antara berjalan dan berlari.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi gerak dasar melompat ke depan.',
    indikatorSoal:
      'Disajikan gambar siswa melompat melewati garis putih di lapangan, peserta didik dapat menentukan nama gerak dasar yang diperagakan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan teknik pendaratan yang aman saat melompat.',
    indikatorSoal:
      'Disajikan konteks mendarat setelah melompat, peserta didik dapat menentukan posisi lutut yang tepat untuk menjaga keseimbangan dan keamanan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal variasi gerak berpindah tempat dengan tolakan satu kaki dalam permainan tradisional.',
    indikatorSoal:
      'Disajikan cerita bermain tapak gunung (engklek), peserta didik dapat menentukan jenis gerak berpindah dengan satu kaki.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengenal pengertian gerak dasar non-lokomotor.',
    indikatorSoal:
      'Disajikan deskripsi gerakan tubuh di tempat tanpa berpindah posisi, peserta didik dapat menentukan istilah gerak dasar tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi contoh gerak non-lokomotor memutar lengan di tempat.',
    indikatorSoal:
      'Disajikan gambar siswi berdiri di tempat sambil memutar kedua lengan melingkar, peserta didik dapat menentukan nama gerakan tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami manfaat gerakan menekuk dan memutar kepala secara perlahan.',
    indikatorSoal:
      'Disajikan kegiatan pemanasan menolehkan kepala ke kiri dan kanan, peserta didik dapat menentukan bagian tubuh yang dilatih kelenturannya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan gerak non-lokomotor meliukkan badan di tempat.',
    indikatorSoal:
      'Disajikan deskripsi memiringkan badan ke kanan dan ke kiri sambil tangan di pinggang, peserta didik dapat menentukan nama gerakannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengelompokkan gerak menekuk lutut di tempat ke dalam gerak non-lokomotor.',
    indikatorSoal:
      'Disajikan kasus anak menekuk satu lutut ke depan dada tanpa berpindah posisi, peserta didik dapat menentukan jenis gerak dasarnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis gerak lokomotor dalam permainan sederhana meniru katak.',
    indikatorSoal:
      'Disajikan konteks permainan meniru katak melompat berpindah lingkaran, peserta didik dapat menyimpulkan jenis gerak utamanya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengelompokkan berbagai contoh gerak dasar non-lokomotor secara tepat.',
    indikatorSoal:
      'Disajikan beberapa kelompok aktivitas gerak, peserta didik dapat memilih kelompok yang seluruhnya merupakan gerak non-lokomotor.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bergaya Hidup Aktif',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pentingnya pemanasan dengan gerak non-lokomotor sebelum berolahraga.',
    indikatorSoal:
      'Disajikan konteks melakukan pemanasan sebelum berlari dan bermain, peserta didik dapat menentukan tujuan utamanya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bergaya Hidup Aktif',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan sikap menjaga keselamatan diri dan teman saat berlari.',
    indikatorSoal:
      'Disajikan situasi berlari bersama di lapangan, peserta didik dapat memilih sikap yang tepat untuk menjaga keselamatan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi gerak membungkuk serta ciri-ciri gerak non-lokomotor.',
    indikatorSoal:
      'Disajikan gambar siswa membungkuk di atas matras dan tiga pilihan pernyataan, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat memilih contoh-contoh gerak dasar lokomotor dalam aktivitas sehari-hari.',
    indikatorSoal:
      'Disajikan tiga pilihan kegiatan fisik, peserta didik dapat memilih seluruh kegiatan yang termasuk gerak lokomotor.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Bergaya Hidup Aktif',
    tujuanPembelajaran:
      'Peserta didik dapat menunjukkan sikap tertib, rapi, dan sportif saat pembelajaran PJOK.',
    indikatorSoal:
      'Disajikan tiga contoh perilaku saat praktik olahraga, peserta didik dapat memilih seluruh sikap yang baik dan aman.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi konsep dan sikap tubuh yang benar saat berjalan.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang gerak dasar berjalan, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi ciri-ciri gerak dasar berlari.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai kecepatan, ayunan lengan, dan jenis gerak berlari, peserta didik dapat menentukan kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami cara melompat dan mendarat yang aman.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang gerak melompat dan cara mendarat, peserta didik dapat menilai kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi sikap keseimbangan statis kapal terbang sebagai gerak non-lokomotor.',
    indikatorSoal:
      'Disajikan gambar sikap kapal terbang berdiri satu kaki dan tiga pernyataan, peserta didik dapat menentukan kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi contoh gerak mengayun dan memutar sebagai gerak non-lokomotor.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang gerak mengayun lengan dan memutar sendi, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Terampil Bergerak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami manfaat gerak menekuk lutut dan membungkuk di tempat.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai gerak membungkuk dan menekuk lutut, peserta didik dapat menilai kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan konsep gerak lokomotor dan non-lokomotor.',
    indikatorSoal:
      'Disajikan tiga pernyataan perbandingan antara gerak lokomotor dan non-lokomotor, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Belajar Melalui Gerak',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kombinasi gerak lokomotor dan non-lokomotor dalam permainan sederhana.',
    indikatorSoal:
      'Disajikan konteks permainan "Lampu Merah, Lampu Hijau" dan tiga pernyataan, peserta didik dapat menganalisis kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bergaya Hidup Aktif',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan kebiasaan sehat, pendinginan, dan etika antre saat berolahraga.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang minum air putih, pendinginan, dan etika mengantre, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu mempraktikkan dan memahami konsep ${q.topic} pada gerak dasar lokomotor dan non-lokomotor.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('pemanasan') || t.includes('sportif') || t.includes('etika') || t.includes('keselamatan') || t.includes('sehat')) {
    return 'Bergaya Hidup Aktif';
  }
  if (t.includes('perbedaan') || t.includes('mengelompokkan') || t.includes('perbandingan') || t.includes('kombinasi') || t.includes('konteks') || t.includes('contoh')) {
    return 'Belajar Melalui Gerak';
  }
  return 'Terampil Bergerak';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
