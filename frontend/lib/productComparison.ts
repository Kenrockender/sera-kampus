// Product summaries from the brochures in dataset/.

export type ObjectionHandling = {
  objection: string;
  response: string;
};

export type SalesScript = {
  opening: string;
  discoveryQuestions: string[];
  pitch: string;
  competitiveAdvantages: string[];
  objectionHandling: ObjectionHandling[];
  closing: string;
};

export type Competitor = {
  provider: string;
  productName: string;
  /** One line: why this is the head-to-head match for the BCA Life product. */
  headToHead: string;
  /** Honest competitor strengths. */
  strengths: string[];
  /** Where BCA Life wins. */
  weaknessesVsBca: string[];
};

export type ProductComparison = {
  id: string;
  name: string;
  shortName: string;
  type: string;
  /** Seed/file stem of the condensed fact sheet, used by the dynamic
   * competitor comparator to resolve this product's text on the backend. */
  factsheetStem: string;
  positioning: string;
  /** Key specs / features the FA should know. */
  features: string[];
  /** Selling points to highlight. */
  strengths: string[];
  /** Honest watch-outs. */
  weaknesses: string[];
  competitors: Competitor[];
  /** Sales script — null means "in progress". */
  script: SalesScript | null;
};

// ---------------------------------------------------------------------------
// Heritage+
// ---------------------------------------------------------------------------

const HERITAGE_PLUS: ProductComparison = {
  id: "heritage-plus",
  name: "Heritage Platinum Protection (Heritage+)",
  shortName: "Heritage+",
  type: "Asuransi Jiwa Tradisional Seumur Hidup Kombinasi · IDR & USD",
  factsheetStem: "heritage-platinum-protection-heritage-1767844421",
  positioning:
    "Warisan & proteksi seumur hidup (hingga usia 99) dengan Uang Pertanggungan yang bertumbuh.",
  features: [
    "Pertanggungan hingga usia 99 tahun; UP min. Rp500 jt / US$35.000.",
    "Plan Essential (tanpa Manfaat Hidup) atau Secure (dengan Manfaat Hidup).",
    "MPP: Sekaligus / 2 / 5 / 10 / 15 tahun; premi min. Rp4,5 jt/th.",
    "UP naik tiap 5 tahun hingga maks. 200% UP.",
    "Tambahan Meninggal Kecelakaan +100% UP; Terminal Illness 20% UP.",
    "Manfaat Pemeriksaan Kesehatan 10% premi (maks. Rp2 jt).",
  ],
  strengths: [
    "Pilihan mata uang Rupiah dan USD.",
    "Usia masuk sejak 6 bulan, dengan beberapa pilihan masa pembayaran premi.",
    "Plan Secure memiliki Manfaat Hidup sebesar 50% dari total premi yang dibayar.",
  ],
  weaknesses: [
    "Manfaat Akhir Masa Pertanggungan dikurangi Manfaat Hidup dan Terminal Illness yang telah dibayarkan.",
    "Masa pembayaran premi 15 tahun tersedia untuk Plan Essential.",
  ],
  competitors: [],
  script: null,
};

// ---------------------------------------------------------------------------
// STAR
// ---------------------------------------------------------------------------

const STAR: ProductComparison = {
  id: "star",
  name: "Safety Guard Critical Cover (STAR)",
  shortName: "STAR",
  type: "Asuransi Kesehatan — Penyakit Kritis · IDR",
  factsheetStem: "safety-guard-critical-cover-star-1767703972",
  positioning:
    "Proteksi penyakit kritis (minor & major) dengan pengembalian premi via No Claim Bonus.",
  features: [
    "UP Rp500 jt – Rp2 M; premi mulai Rp475.500/bulan.",
    "Pertanggungan tahunan, perpanjang otomatis hingga usia 84.",
    "Cakupan 58 Minor CI + 77 Major CI.",
    "Minor CI 25% UP (berlaku 2x); Major CI 100% UP.",
    "Tindakan Angioplasti 25% UP & Perawatan ICU 50% UP.",
    "No Claim Bonus 100% premi per periode 10 tahunan.",
  ],
  strengths: [
    "Cakupan 58 penyakit kritis minor dan 77 penyakit kritis major.",
    "Manfaat penyakit kritis minor dapat dibayarkan dua kali untuk kondisi yang berbeda sesuai ketentuan polis.",
    "Manfaat angioplasti dan ICU tersedia dengan batas manfaat masing-masing.",
  ],
  weaknesses: [
    "Polis berakhir setelah manfaat penyakit kritis major dibayarkan.",
    "Manfaat meninggal dikurangi manfaat yang sudah dibayarkan.",
    "No Claim Bonus mengikuti ketentuan klaim dan periode polis.",
  ],
  competitors: [],
  script: null,
};

// ---------------------------------------------------------------------------
// PROSPER — comparison built; sales script in progress
// ---------------------------------------------------------------------------

const PROSPER: ProductComparison = {
  id: "prosper",
  name: "Prosper Life Guard (PROSPER)",
  shortName: "PROSPER",
  type: "Asuransi Jiwa Tradisional Dwiguna Kombinasi · Single Premium · IDR & USD",
  factsheetStem: "prosper-life-guard-prosper-1767704058",
  positioning:
    "Premi sekali bayar (single premium) dengan tingkat imbal hasil tetap & dijamin selama Periode Tingkat Imbal Hasil Tetap, plus proteksi jiwa hingga usia 85.",
  features: [
    "Premi sekali bayar (single premium) — tanpa komitmen premi berkala.",
    "Usia masuk 30 hari – 70 tahun; Masa Pertanggungan hingga usia 85 tahun.",
    "Premi Dasar min. Rp100 jt / US$10.000; Premi Tambahan (wajib) min. Rp100 jt, maks. 50x Premi Dasar.",
    "Uang Pertanggungan 150%–500% dari Premi Dasar.",
    "Tingkat imbal hasil tetap & dijamin selama Periode Tingkat Imbal Hasil Tetap.",
    "Manfaat Meninggal (sebab apapun): UP + Nilai Tunai; Tambahan Meninggal Kecelakaan (periode 10 tahun).",
    "Tersedia Rupiah & US Dollar.",
  ],
  strengths: [
    "Imbal hasil tetap & dijamin — kepastian hasil, tidak bergantung kinerja pasar.",
    "Cukup sekali bayar — tanpa beban premi berkala bertahun-tahun.",
    "Dwifungsi: penempatan dana lump-sum + proteksi jiwa hingga usia 85.",
    "Pilihan Rupiah & USD untuk lindung nilai mata uang.",
    "Nilai Tunai dapat diakses (penarikan sebagian) bila butuh likuiditas.",
  ],
  weaknesses: [
    "Entry besar (min. Rp100 jt Premi Dasar + Rp100 jt Premi Tambahan) — segmen affluent.",
    "Imbal hasil dijamin hanya selama Periode Tingkat Imbal Hasil Tetap.",
    "Ada biaya (Awal, Asuransi, Administrasi, Penarikan, Penebusan) yang menggerus Nilai Tunai awal.",
    "UP terbatas (150%–500% Premi Dasar) — bukan untuk kebutuhan proteksi murni bernilai besar.",
  ],
  competitors: [
    {
      provider: "Prudential",
      productName: "PRULife Priority Legacy",
      headToHead:
        "Sama-sama solusi penempatan dana lump-sum bernuansa wealth & legacy untuk nasabah affluent.",
      strengths: [
        "Fokus warisan/legacy dengan Uang Pertanggungan yang dapat lebih besar.",
        "Jaringan distribusi & brand awareness yang kuat.",
      ],
      weaknessesVsBca: [
        "Imbal hasil PROSPER tetap & dijamin selama Periode Tingkat Imbal Hasil Tetap — bukan bergantung kinerja.",
        "PROSPER tersedia Rupiah & USD untuk lindung nilai.",
        "PROSPER cukup sekali bayar dengan kepastian hasil di muka.",
      ],
    },
    {
      provider: "MSIG Life",
      productName: "Smart Wealth Assurance",
      headToHead:
        "Sama-sama endowment kombinasi tabungan + proteksi untuk pertumbuhan dana.",
      strengths: [
        "Entry premi lebih rendah (skema premi berkala).",
        "Manfaat Meninggal akibat Kecelakaan pada produk dasar.",
      ],
      weaknessesVsBca: [
        "PROSPER single premium — selesai sekali bayar, tanpa komitmen premi bertahun-tahun.",
        "Imbal hasil PROSPER tetap & dijamin; pilihan Rupiah & USD.",
        "Distribusi via jaringan BCA, bukan bank lain.",
      ],
    },
  ],
  script: null,
};

export const PRODUCTS: ProductComparison[] = [HERITAGE_PLUS, STAR, PROSPER];
