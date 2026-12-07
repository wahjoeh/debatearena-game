# Debate Arena · Analytical Exposition (SMA English Edition)

Game turnamen debat untuk materi **Analytical Exposition Text** (Bahasa Inggris SMA):
**Thesis, Arguments, Reiteration, dan Persuasive Language**. Siswa memilih posisi **PRO** atau **CONTRA**
(atau mengundi dengan koin seperti turnamen sungguhan), mengumpulkan bukti dari sumber bacaan,
menyusun thesis–argumen–reiteration, lalu berhadapan langsung dengan lawan di arena di depan tiga juri.
Di akhir, siswa mendapat **teks analytical exposition utuh** yang mereka susun sendiri.

HTML, CSS, dan JavaScript murni. Tidak perlu build atau library.

## Menjalankan

Klik dua kali **`Mainkan.bat`**. Server menyala dan browser terbuka di **http://localhost:8785**.

Atau lewat terminal, dari folder ini:

```powershell
python -m http.server 8785 --bind 127.0.0.1
```

Untuk deploy, unggah seluruh folder ke Vercel / Netlify / GitHub Pages.

## Alur satu pertandingan (6 ronde)

| Ronde | Materi | Skill | Di dalam game |
|---|---|---|---|
| 🗂️ **Research** | Evidence, fakta vs opini | Reading, Critical thinking | Membaca 3 sumber (surat kabar, laporan riset, forum online). Siswa punya **5 klip** untuk mengambil kalimat yang menjadi bukti **kuat** bagi pihaknya. Tiap klip langsung dinilai: *Strong / Weak / Wrong side / Irrelevant*. Lalu soal "sumber mana yang paling tidak dapat dipercaya" dan "mana yang fakta". |
| 💡 **Thesis** | Thesis (hook + position statement) | Writing, Persuasive language | Memilih *hook* terbaik (pertanyaan retoris / fakta mengejutkan vs kalimat datar / slang), memilih thesis yang tepat (bukan fakta, bukan kalimat samar, bukan pihak lawan), lalu **menulis thesis sendiri** yang diperiksa otomatis. |
| 🧱 **Arguments** | Paragraf argumen P-E-E | Writing, Critical thinking | Menyusun 3 paragraf: **Point → Evidence → Explanation** + kata penghubung urutan (*Firstly, Moreover, Finally*). Pilihan pengecoh: point pihak lawan, bukti lemah, penjelasan melingkar (*circular reasoning*), konektor yang salah. |
| 🔁 **Reiteration** | Reiteration | Writing | Memilih reiteration terbaik (bukan salinan thesis, tidak menambah argumen baru, tidak berpindah pihak), lalu **menulis reiteration sendiri** — dicek agar tidak menyalin thesis. |
| 🎤 **Arena** | Rebuttal, persuasive language, fallacies | Critical thinking, Persuasive language | Debat langsung 8 giliran berwaktu: 🛡️ **Rebuttal** (pilih sanggahan terkuat), ⚔️ **Argumen** (pilih kalimat paling persuasif: tegas + bukti, bukan ragu-ragu atau kasar), 🚩 **Point of Information** (tebak *fallacy* lawan: hasty generalisation, ad hominem, bandwagon, slippery slope, false dilemma, appeal to emotion, straw man). Ada meter dukungan penonton, combo, reaksi juri, dan suara (TTS). |
| ⚖️ **Verdict** | Teks analytical exposition utuh | — | Tiga juri memberi suara (bisa *unanimous* 3–0 atau *split decision* 2–1). Laporan nilai per skill, tips, **teks lengkap** dengan label struktur & sorotan bahasa persuasif (bisa disalin/dicetak), dan daftar kesalahan beserta penjelasan. |

### Pemeriksa tulisan (thesis & reiteration buatan siswa)

Panjang kalimat · huruf kapital & titik · menyatakan posisi (*should, must, I believe…*) · sesuai topik ·
bahasa formal (tanpa *gonna, kinda, lol, ok*) · memakai ≥ 2 jenis bahasa persuasif (modal, mental verb,
evaluative word, intensifier) · thesis memberi alasan (*because…*) · reiteration diawali *In conclusion / To sum up*
dan **tidak menyalin** thesis. Sorotan warna menunjukkan fitur bahasa yang ditemukan.

## Mosi

| Babak | Mosi |
|---|---|
| Rookie Cup | 📚 *Homework should be abolished for high-school students.* · 📱 *Students should be allowed to use smartphones at school.* |
| Regional Championship | 📲 *Social media does more harm than good to teenagers.* · 🛍️ *Single-use plastic bags should be banned in Indonesia.* |
| National Final | 🤖 *Students should be allowed to use AI tools for their schoolwork.* · 🏝️ *Tourism brings more benefits than harm to local communities.* |

Setiap mosi bisa dimainkan dari **dua sisi** (PRO dan CONTRA) dengan argumen, bukti, dan lawan yang berbeda.
Babak berikutnya terbuka setelah menang di salah satu mosi babak sebelumnya. Guru bisa mencentang
**Teacher mode: unlock all motions** di halaman bracket.

> Semua sekolah, tokoh, lembaga, dan data statistik di dalam game ini **fiktif**, dibuat untuk latihan.

## Fitur lain

Profil debater dengan avatar · undian koin (+20 XP) · **Relaxed mode** (tanpa timer) di Settings ·
kata bergaris yang bisa diketuk (definisi + arti Indonesia + contoh + audio) dan **Word Bank** ·
**Debate Handbook** berbahasa Indonesia (pengertian, generic structure, language features, evidence,
rebuttal & fallacies, istilah debat, contoh teks berlabel) · terjemahan Indonesia (tombol **ID**) ·
mini-game **Lightning Round** (Thesis / Argument / Reiteration? 60 detik) · 9 peringkat debater ·
13 lencana · musik & efek suara prosedural · progres tersimpan di `localStorage`.

## Menambah mosi

Salin `js/motions/homework.js`, ubah isinya, tambahkan `<script>` di `index.html`, lalu jalankan validator
(skema lengkap ada di bagian atas file validator):

```powershell
node tools/check-motions.js
```

Setelah mengubah file JS/CSS, naikkan angka `?v=` di `index.html`.
