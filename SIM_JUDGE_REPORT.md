# SIM_JUDGE_REPORT — Bitcoin Prediction Price Tomorrow

- Bounty: `u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe` ($2, winner-take-all #1, FREE)
- Slug / repo: `~/workspace/makefun/bitcoin-prediction/`
- Tanggal: 3 Des 2026 ~22:55 WIB
- Tester: **LAYAK SUBMIT** (TEST_REPORT.md, 3 Des 2026 ~22:27–22:45 WIB)
- Entry pertama — tidak ada versi lama. Panel ini = duel antar kandidat + vs baseline + vs referensi top rank.
- **VERDICT: WORTH SUBMIT**

## Entry yang dinilai (kandidat A — final, dari `main.ts`)

> Bitcoin closes 6 December at $55,400. Today's 11% crash to $52,033, lowest since August 2024, was quantum-fear panic, not a break in fundamentals — an oversold bounce retraces half the $6,800 plunge, stalling under broken $58,800 support. Wrong on a close below $52,000.

- 270 karakter, diverifikasi dari output `main.ts` sendiri (`MAKEFUN_OUTPUT_DIR=/tmp/simA node main.ts`, entry.txt cocok dengan TEST_REPORT §1, sha256 sama).
- Teks referensi TIDAK disalin ke entry.

## Kriteria yang dipakai — §92 judge-briefs.md (berurutan)

1. Prediksi harga BTC definitif dalam USD untuk close yang dinyatakan + alasan untuk angka itu.
2. Penalaran pasar konkret (pergerakan terbaru, level dikenal, flows), bukan vibes/harapan.
3. Rantai sebab → harga (kenapa penalaran mendarat di angka itu).
4. Sebut apa yang membuktikan call salah + ruang angka itu, tanpa jadi hedge.
5. Sedikit kata, dipakai baik: tanpa filler/padding/kalimat generik.

## CATATAN METODE — skrip tidak bisa parse §92 (bug parser, bukan kriteria salah)

- `sim-judge.py duel --dry-run` gagal: `ValueError: no 'Kriteria berurut' block for <slug>`.
- Akar: `load_criteria()` memakai lookahead `(?=\n- \*\*)` untuk mengakhiri blok kriteria; di §92 daftar bernomor diakhiri langsung baris `- **PERBEDAAN KRITIS…` tanpa baris kosong, dan baris-baris bernomor menjorok 2 spasi — lookahead tidak pernah cocok, jadi regex gagal. Di seksi lain (yang lolos) polanya berbeda.
- Skrip TIDAK punya flag `--criteria` / override kriteria eksplisit.
- Solusi yang dipakai (tanpa mengubah file skrip apa pun): driver `/tmp/simA/driver.py` mengimpor `sim-judge.py` sebagai modul dan memakai mesinnya sendiri — `TEXT_DUEL_PROMPT`, `model_call`, `extract_json`, penskoran signed-margin rata-rata 2 panggilan dua urutan, temperature 0 — dengan 5 kriteria §92 di atas disuplai eksplisit verbatim dari judge-briefs.md. Jadi prompt, model, dan penskoran identik dengan skrip; hanya sumber kriteria yang dilewati.
- **Tindak lanjut (untuk koordinator):** perbaiki regex `load_criteria` di `sim-judge.py` (mis. lookahead `(?=\n- \*\*|\n\s*\d+\.|\Z)` atau izinkan blok tanpa baris kosong) sebelum sim-judge bounty §92 berikutnya. File skrip TIDAK saya ubah dalam sesi ini.

## Provider — Gemini GAGAL (429), verdict dari DeepSeek

- **Gemini (gemini-3.5-flash, provider utama): 0 panggilan berhasil.** Dua percobaan terpisah, masing-masing sudah termasuk retry internal skrip (tidur 15 dtk): keduanya `HTTP 429 Too Many Requests`. Total 4 request Gemini gagal. Tidak ada verdict Gemini di run ini.
- **DeepSeek (deepseek/deepseek-v4.1-flash:free via Sandbase): 6 panggilan, 12.638 token**, semua berhasil. Detail per panggilan di `SIM_JUDGE_DUELS_deepseek.json` (pendamping laporan ini).
- Per skill sim-judge: kalibrasi DeepSeek TIDAK mentransfer 1:1 dari Gemini; verdict DeepSeek adalah opini kedua / cadangan saat Gemini 503/429, bukan pengganti verdict Gemini. **Verdict WORTH SUBMIT di bawah ini bersandar pada panel DeepSeek saja** — bila kuota Gemini pulih sebelum cutoff, panel Gemini ulang tetap disarankan sebagai cross-check, tapi tidak menahan submit (entry sudah LAYAK SUBMIT menurut tester dan menang telak di semua duel DeepSeek).
- Quirk DeepSeek yang tercatat di skill terulang di sini: pada panggilan urutan terbalik, kalimat `reason` salah menyebut label ("B wins…") padahal field `winner` dan isi alasan jelas menunjuk entry $55.400 (A). Laporan ini memakai field `winner`/`margin` dan isi alasan, bukan label kalimat — dan menormalisasi pemenang per kriteria ke nama entry (A/B2/WEAK/REF), bukan posisi A/B.

## Duel 1 — A vs B2 (kandidat alternatif breakdown) → A MENANG, margin rata-rata +3,0

B2 (250 karakter): "Bitcoin closes 6 December at $50,800. Today's 11% crash to $52,033, lowest since August 2024, broke the last bid as quantum-fear selling met Fed uncertainty — with no buyers stepping in, the $52,000 low gives way. Wrong on a close back above $55,000."

| Panggilan | Pemenang | Margin | Kriteria penentu |
|---|---|---|---|
| A dulu | A | +3 | k1 |
| B2 dulu | A | +3 | k1 |

- **Margin rata-rata: +3,0 untuk A.** Kedua urutan sepakat.
- **Kriteria penentu: k1.** $55.400 A diturunkan eksplisit dari retracement setengah $6.800 plunge; $50.800 B2 hanya diargumenkan arahnya ("low gives way") tanpa turunan angka yang bisa diikuti pembaca.
- Per kriteria (dinormalisasi ke nama entry, kedua urutan sepakat): **k1 A** — A mengikat harga ke kalkulasi eksak, B2 tidak; **k2 A** — A memakai level + matematika retracement, B2 lebih bersandar pada sentimen Fed/tidak ada pembeli; **k3 A** — A: panic → oversold bounce → half-retracement → $55.400; B2 hanya "$52.000 low gives way → $50.800"; **k4 seri** — keduanya menyebut garis invalidasi jelas tanpa hedge; **k5 seri** — keduanya ringkas tanpa filler jelas.
- Makna: arah bounce A (mean-reversion setelah crash) dinilai lebih kuat dari arah breakdown B2, dan keunggulan A ada di turunan angka — persis yang diminta k1/k3 §92.

## Duel 2 — A vs WEAK (baseline forecast generik, gaya anchor lemah house) → A MENANG, margin rata-rata +5,0

WEAK (157 karakter): "Bitcoin closes 6 December at $60,000. Bitcoin always bounces back after a dip — the bulls will step in and push it higher. Wrong if it keeps falling instead."

| Panggilan | Pemenang | Margin | Kriteria penentu |
|---|---|---|---|
| A dulu | A | +5 | k1 |
| WEAK dulu | A | +5 | k1 |

- **Margin rata-rata: +5,0 untuk A (maksimal).** Kedua urutan sepakat.
- **Kriteria penentu: k1, dan A menang di semua kriteria.** WEAK punya harga definitif + tanggal (lolos k1 secara formal) tapi alasannya murni vibes ("always bounces back", "bulls will step in") tanpa satu pun level, angka, atau rantai — kalah k2, k3, k4 (invalidasi "keeps falling" tanpa angka), dan k5 (pendek tapi generik).
- Makna: A mengalahkan baseline generik dengan jurang maksimal — persis gerbang yang diminta §92 ("kandidat baru HARUS mengalahkan baseline di k2/k3/k4"). A menang k2/k3/k4 sekaligus, bukan tipis.

## Duel 3 — A vs REF top rank (Monday Commit v3) → A MENANG, margin rata-rata +5,0 — TERINFLASI, BUKAN sinyal utama

REF (Monday Commit v3, FINAL #43/3.268, 66,6%): "fix: prod down — I rotated prod's database password at 08:15 to lock out Friday's attacker and the attacker was me, logged in since Friday" — dibaca dari `~/workspace/makefun/sim-judge/references/monday-excuse-ref-mondaycommit-v3.json`, TIDAK disalin.

| Panggilan | Pemenang | Margin | Kriteria penentu |
|---|---|---|---|
| A dulu | A | +5 | k1 |
| REF dulu | A | +5 | k1 |

- **Margin rata-rata: +5,0 untuk A.** Kedua urutan sepakat.
- **CAVEAT WAJIB (sesuai tugas + §92): referensi ini BUKAN forecast.** Di bawah k1 bounty ini REF kalah otomatis — ia bukan prediksi harga BTC sama sekali, jadi tidak punya alasan harga, rantai, atau invalidasi. Margin +5,0 ini TERINFLASI dan BUKAN bukti A setara top rank bounty forecast. Duel ini hanya mengonfirmasi A on-task sementara REF off-task di bawah brief §92; sinyal yang bermakna adalah duel 1 (A vs B2, +3,0) dan duel 2 (A vs WEAK, +5,0).
- Tidak ada top-10 terpublikasi bounty forecast BTC (bounty pertama jenis ini, blind) — REF lintas genre adalah yang tersedia, sesuai §92.

## Panel win rate

| Duel | Hasil | Skor |
|---|---|---|
| A vs B2 | Menang | 1 |
| A vs WEAK | Menang | 1 |
| A vs REF (terinflasi, lihat caveat) | Menang | 1 |
| **Panel win rate** | **3/3** | **1,00** |

## VERDICT: WORTH SUBMIT

- A menang kedua duel bermakna (vs B2 +3,0; vs WEAK +5,0) dan menang vs referensi (+5,0, terinflasi). Tidak ada duel yang kalah atau split. Tidak ada putaran fixer yang diindikasikan — alasan duel tidak menunjuk cacat pada A (k4/k5 seri vs B2 adalah satu-satunya titik netral, dan keduanya sudah lulus menurut tester).
- Aturan verdict tugas: A menang vs B2 dan vs WEAK + tidak kalah jauh vs referensi → WORTH SUBMIT. Terpenuhi — A bahkan menang vs referensi, dengan catatan inflasi di atas.
- **Batasan jujur:** sim adalah proxy, bukan juri asli (z-ai/glm-5.3-flash). Laporan ini TIDAK memprediksi peringkat, skor, atau peluang menang. Verdict ini bersandar pada panel DeepSeek (6 panggilan) karena Gemini 429 di run ini; kalibrasi DeepSeek tidak mentransfer 1:1 dari Gemini. Entry sudah LAYAK SUBMIT menurut tester independen (fakta pasar terverifikasi, aritmetika retracement koheren, kelima kriteria §92 lulus dari teks).

## Biaya

- Gemini: 0 panggilan berhasil (4 request gagal 429, 2 percobaan × retry internal).
- DeepSeek: 6 panggilan, 12.638 token total (duel 1: 6.933; duel 2: 3.017; duel 3: 2.688). Biaya $0 (model free).
- Total panggilan berhasil run ini: 6 (di bawah batas 8/run).
