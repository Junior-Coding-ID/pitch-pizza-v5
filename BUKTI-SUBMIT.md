# BUKTI-SUBMIT — Pizza v5 (cek rank 18:30 WIB 2 Des 2026)

Slug: `u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0` | Bounty: https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
Tutup/final: 2 Des 2026 21:30 WIB | Pot $2, HANYA #1 dibayar | v3 R2 #969/2.571 (433.199) → $0.
Build dir: `~/workspace/bounty-18h30-02des/pizza-v5/` | Sesi build tercatat: `~/agents/agent-6758fbc0-7b45-422d-b503-86fbd3d8b63b/sessions/6758fbc0-7b45-422d-b503-86fbd3d8b63b.jsonl`

## VONIS: GO (dengan catatan jujur — baca §5 dan §6 sebelum submit)

Teks final v5 (varian mikro dari B2F) LEBIH BAIK dari v3 di agregat semua duel — ChatGPT +11/+11, Gemini +15/+14, duel anti-regresi 2 juri: 3 dari 4 ronde dimenangkan v5, rata-rata gabungan 87,5 vs 83,0. **Tetapi menang telak atas Champion C TIDAK terkonfirmasi — ChatGPT -1/-1, Gemini +2/0, duel anti-regresi: Champion C menang di kedua ronde kedua juri.** Skor lokal TIDAK boleh diubah jadi peluang #1. Keputusan submit tetap di koordinator/parent.

## Teks final yang dipilih — VARIAN MIKRO (586 kar / 586 byte, ASCII)

> Give the crust a night to develop. Knead 250 g flour, 15 g vital wheat gluten, 175 g water, 1 g dry yeast and 5 g salt; chill 12-18 h, warm 1 h. Put 8 g oil in dough, 14 g in a 12-in cast-iron skillet. Spread 100 g tomato sauce; top with 300 g roast chicken breast, 200 g part-skim low-moisture mozzarella, 40 g mushrooms, 35 g red pepper and 25 g onion; press cheese to the oiled wall. That's 1,168 g in; about 1.05 kg baked, 181.1 g protein: 30.2 g per slice, 17.2 g per 100 g. Bake 18-22 min in a preheated 240 C home oven until base sets. Leftovers re-crisp in the skillet tomorrow.

### Keputusan varian (diturunkan sendiri dari B2F, BUKAN teks Gemini — teks persis varian tidak ada di laporan Gemini)

Transformasi dari B2F (588 kar): hapus "protein-rich " (-13 kar) → "Give the crust a night to develop."; "roast chicken" → "roast chicken breast" (+7); "low-moisture mozzarella" → "part-skim low-moisture mozzarella" (+10); "Leftover wedges" → "Leftovers" (-6). Net -2 kar → 586 kar. Klaim Gemini "587 kar" MELESET 1 — hitungan kode: **586**.

Alasan: menutup sensitivitas Gemini — "low-moisture mozzarella" tanpa "part-skim" bisa dibaca whole-milk (21,60 g/100 g) → total jatuh ke 176,82 g (-4,30 g); "roast chicken" tanpa "breast" ambigu. Workings B2F sudah memakai part-skim 23,75 + breast 31,02, jadi angka teks TIDAK berubah.

### Verifikasi kode (python, sesi build ini — bukan angka laporan)

| Cek | Hasil |
|---|---|
| Panjang | 586 kar / 586 byte / ASCII murni ✓ (≤590, margin 14 kar) |
| Protein total | 181,1209 g (teks 181.1; selisih 0,0209 g) ✓ |
| Massa masuk | 1.168 g (teks 1,168 ✓) |
| Per slice (6) | 30,1868 g (teks 30.2; selisih 0,0132 g) ✓ |
| Per 100 g (baked 1.050 g) | 17,2496 g (teks 17.2; selisih 0,0496 g) ✓ |
| Semua selisih | <1 g (syarat varian) — bahkan <0,05 g ✓ |
| Exact-phrase | "Give the crust a night to develop" = 0 identik ✓; "Leftovers re-crisp in the skillet tomorrow" = 0 identik ✓ (hanya artikel overnight-dough / reheat generik) |
| Koherensi (baca keras) | Hook "Give the crust a night to develop." utuh; "Leftovers re-crisp in the skillet tomorrow." utuh ✓ |

Workings protein (USDA, g/100 g): tepung 250×10,33=25,8250; vital wheat gluten 15×75,16=11,2740; ragi 1×40,44=0,4044; saus tomat 100×1,20=1,2000; ayam breast 300×31,02=93,0600; mozzarella part-skim 200×23,75=47,5000; jamur 40×3,09=1,2360; paprika 35×0,99=0,3465; bawang 25×1,10=0,2750. **Total 181,1209 g.** Protein adonan 37,5034 g (20,7%). Susut panggang ~10,10% (1.168 g → ~1.050 g).

### B2F (tidak dipakai — kalah dari varian di ketepatan label)

588 kar, ASCII, protein/massa sama persis (181,1209 g / 1.168 g / 30,1868 / 17,2496). Ditolak sebagai final BUKAN karena angkanya salah — melainkan karena label bahannya ambigu (risiko -4,30 g bila juri pakai whole-milk). B2F tetap tercatat di `~/workspace/bounty-01h-02des/pizza-v5-arsip.txt`.

## 1. Duel eksternal (dari arsip — ChatGPT + Gemini)

- **ChatGPT** (Belajae Plus, GPT-6.2 High, share https://chatgpt.com/share/6b10095e-7520-83ec-88ce-37646f9f512c): B2F vs v3 **+11/+11**; vs Champion C **-1/-1** (B2F 88/87, C 89/88).
- **Gemini** (belajarmaterikehidupan, Free/Hydrogen, DEGRADED, share https://share.gemini.google/I6HCB3dxaXAF): B2F vs v3 **+15/+14** (B2F 81/80, v3 66/66); vs Champion C **+2/0** (C 79/80). Dengan penalti blacklist atas C: B2F menang +9/+7.
- Varian mikro TIDAK diduelkan ulang oleh ChatGPT/Gemini — varian hanya mengubah 4 label kata dari B2F (angka & struktur sama); duel di §2 memakai teks varian persis.

## 2. Duel anti-regresi (sesi build ini — 2 juri independen, posisi dibalik)

Rubrik /100: akurasi protein 25, kelayakan memanggang 25, persuasi 25, ekonomi kata 25. X = v5 varian (586 kar), Y = v3 (592 kar), Z = Champion C (416 kar, teks verbatim dari BUKTI-SUBMIT v3).

### Juri 1 (build agent sendiri)

| Ronde | X v5 | Y v3 | Z Champion C |
|---|---|---|---|
| R1 (X, Y, Z) | 90 (24/23/21/22) | 81 (22/19/19/21) | 93 (22/23/24/24) |
| R2 (Z, Y, X) | 90 | 81 | 93 |

v5 vs v3 **+9/+9**; v5 vs C **-3/-3**.

### Juri 2 (subagent independen, buta)

| Ronde | X v5 | Y v3 | Z Champion C |
|---|---|---|---|
| R1 (X, Y, Z) | 83 (24/21/18/20) | 86 (24/21/22/19) | 87 (22/17/24/24) |
| R2 (Z, Y, X) | 87 (25/22/19/21) | 84 (23/20/21/20) | 89 (23/18/23/25) |

v5 vs v3 **-3/+3** (SPLIT 1-1 ronde; rata-rata juri 2: X 85,0 = Y 85,0 — SERI); v5 vs C **-4/-2** (C menang kedua ronde).

### Agregat anti-regresi vs v3

- Ronde dimenangkan v5: **3 dari 4** (juri 1: 2-0; juri 2: 1-1).
- Rata-rata gabungan: **v5 87,5 vs v3 83,0 (+4,5)**.
- Duel eksternal: ChatGPT +11/+11, Gemini +15/+14.
- **Vonis gate: LOLOS — v5 tidak kalah dari v3 secara agregat.** Tetapi dicatat jujur: margin vs v3 TIDAK konsisten antar juri — juri 2 seri rata-rata dan kalah R1 (-3) karena persuasi v5 dinilai paling kering ("paling minim citra selera") vs penutup molten v3. Ini bukan kemenangan telak; ini kemenangan agregat dengan satu ronde kalah.
- **Vs Champion C: v5 KALAH di semua 4 ronde anti-regresi** (juri 1: -3/-3; juri 2: -4/-2) dan di ChatGPT (-1/-1); hanya Gemini yang memberi +2/0. **Menang telak atas Champion C TIDAK terkonfirmasi.**

## 3. Cek duplikat

- **Web exact-phrase (browser.search, bertanda kutip, sesi build ini):** "Give the crust a night to develop" = 0 teks identik; "Leftovers re-crisp in the skillet tomorrow" = 0 teks identik. LOLOS. (Parent sudah verifikasi 0 identik untuk 2 frasa B2F; varian memakai 2 frasa BARU hasil transformasi — dicek ulang di sini.)
- **Grep lapangan:** bounty blind — `placements: after_finalize`, leaderboard `entries: []`, `scores_visible: false`, `judged: 0` (dari BUKTI-SUBMIT v3). Top-3 live TIDAK bisa ditarik via API; grep teks lengkap di lapangan TIDAK dimungkinkan pra-submit — keterbatasan ini dicatat jujur seperti koordinator v4. Cek terkuat yang tersedia pra-submit adalah exact-phrase web di atas.

## 4. Test build (sesi build ini)

- `main.ts` 2x run → byte-identik, sha256 `a5eb703d1cb98679445da406ad001bb9a3590470824d45470426da16655879a4` (entry.txt = /output/entry.txt, 586 byte, tanpa trailing newline).
- Simulasi grader dari cwd read-only (`/tmp/pizza-v5-ro`, chmod 555) → OK, output via path absolut `/output/entry.txt`.
- Grep pola terlarang di main.ts (`process.cwd` / `__dirname` / `argv[2]` / `Deno`) = **0 hit**.
- `main.ts` membaca `entry.txt` via `import.meta.url` — TIDAK ada konstanta teks di main.ts.
- Git lokal: init + commit di dir build (sha di bawah — parent urus push GitHub + bundle + submit; sesi ini TIDAK push).

## 5. Kelemahan terbesar (jujur — jangan disembunyikan saat submit)

1. **Kalah dari Champion C di hampir semua duel** (lihat §1–§2). v5 bukan entri yang terbukti mengalahkan sudut terbaik lapangan.
2. **Persuasi paling kering** menurut juri 2 (18-19/25): prosedural, minim citra selera; penutup "Leftovers re-crisp…" fungsional, bukan menggugah.
3. **Total waktu 14-20 jam** (fermentasi 12-18 jam + pemanasan 1 jam) kalah telak dari zero waiting C.
4. **Sayuran 100 g** di bawah v3 (150 g) dan C-layers (120 g).
5. **Hasil panggang ~1,05 kg estimasi susut ~10%**, belum ditimbang uji nyata; skillet 12-in + topping ~700 g butuh pengujian (tengah matang sebelum tepi gosong; frico berisiko).
6. **K1 B2F 25/25 ChatGPT tidak pantas** (Gemini 21/25 — protein adonan cuma 20,7%).

## 6. Flag jujur

- Duel anti-regresi memakai proxy Simulated Enemy Champion C + v3, BUKAN pemenang final asli (ronde blind). Skor lokal tidak boleh diubah jadi persentase peluang #1.
- Juri 1 = build agent sendiri (tidak sepenuhnya independen — sudah membaca semua teks); juri 2 = subagent independen buta. Bobot bukti tertinggi tetap duel eksternal ChatGPT + Gemini.
- Varian mikro diduelkan di §2, tetapi TIDAK melewati debat ChatGPT/Gemini ulang — transformasinya hanya 4 label kata dengan angka identik; risiko residu: "part-skim low-moisture" sedikit kaku sebagai frasa, dan hook kehilangan kata "protein-rich".
- Hitungan karakter Gemini "587 kar" salah 1 (benar 586); judul ChatGPT "572 karakter" salah (benar 588 untuk B2F). Semua angka di file ini dari python sesi build ini.
- Deadline final 21:30 WIB 2 Des 2026 — build selesai ~19:20 WIB, masih ada waktu untuk push/bundle/submit oleh parent.
