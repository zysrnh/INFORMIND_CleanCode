export const ASSEMBLY_MESSAGES = {
  noSelection: 'Pilih komponen di katalog dulu.',
  noSelectionToRotate: 'Pilih komponen dulu sebelum memutar.',
  latchClosed: 'Tuas atau kait masih terkunci. Buka dulu sebelum memasang.',
  wrongOrientation:
    'Orientasi belum tepat. Putar komponen sampai penanda emasnya sejajar penanda slot.',
  aligned: 'Penanda sudah sejajar. Siap dipasang.',
  latchOpened: 'Tuas terbuka.',
  latchClosedManually: 'Tuas tertutup.',
  installedSuffix: 'terpasang.',
  latchRelockedSuffix: 'Tuas dikunci kembali.',
  cableConnectedSuffix: 'tersambung.',
} as const;

export const ACTION_LABELS = {
  openLatch: 'Buka tuas',
  closeLatch: 'Tutup tuas',
  rotate: 'Putar',
  install: 'Pasang',
  connectCable: 'Sambungkan kabel',
  startPost: 'Nyalakan PC',
  restartPost: 'Nyalakan lagi',
  postRunning: 'Menjalankan POST…',
  reset: 'Ulangi',
} as const;

export const SIMULATOR_TEXT = {
  pageTitle: 'Simulator perakitan PC',
  pageEyebrow: 'EduRig · Lab rakit PC',
  catalogTitle: 'Katalog langkah ini',
  catalogEmptyCable: 'Langkah kabel tidak memakai katalog. Ketuk konektor yang menyala.',
  catalogEmptyPost: 'Semua komponen sudah terpasang.',
  stepCounter: 'Langkah',
  stepCounterOf: 'dari',
  postTitle: 'Uji POST',
  postInstruction: 'Nyalakan PC dan baca hasil Power-On Self-Test.',
  postPassed: 'POST lulus. PC siap dipakai.',
  postFailed: 'POST gagal. Periksa langkah yang gagal, lalu ulangi perakitan.',
  powerTitle: 'Estimasi daya',
  powerRecommended: 'rekomendasi',
  powerNoPsu: 'PSU belum dipasang',
  canvasLabel: 'Kanvas perakitan PC isometrik',
  dragHint: 'Seret komponen ke bawah atau ketuk slot untuk memasang.',
  slotTargetLabel: 'Pasang ke slot',
  connectorTargetLabel: 'Sambungkan',
} as const;
