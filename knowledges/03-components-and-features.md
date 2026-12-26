# 03. Komponen Reusable, Fitur Interaktif & Standar UX — BMW Jakarta

Dokumen ini mendefinisikan komponen modular Vue 3 dan standar pengalaman pengguna yang akan diterapkan (selaras dengan `DESIGN.md` yang akan dikirimkan menyusul).

---

## 1. Layout & Komponen Global

| Komponen | Lokasi | Fungsi & Perilaku |
| :--- | :--- | :--- |
| `DefaultLayout.vue` | `src/layouts/` | Wrapper utama: `AppNavbar` + `<router-view />` + `AppFooter` + `FloatingWhatsApp` + `CreditSimulationModal`. |
| `AppNavbar.vue` | `src/components/layout/` | TopBar saat `scrollY === 0` (`justify-between`: info BMW Jakarta kiri, WhatsApp Business Consultant & tautan Pricelist kanan). Di desktop, menu `Models` membuka **full-width mega-menu (`w-full`)** dengan tab keluarga BMW (`Semua`, `BMW i`, `BMW X`, `Sedan & Coupé`, `BMW M`) dan daftar model bergaya **non-card (`border-b`)** dengan gambar + harga OTR; di mobile, `Models` di drawer langsung berpindah ke halaman `/models`. Tombol menu memakai ikon 3 garis staggered asimetris. |
| `AppFooter.vue` | `src/components/layout/` | Informasi dealer BMW Jakarta, tautan navigasi terkelompok (`Models`, `Services`, `Information`), kontak WhatsApp & email, serta wordmark footer bersih 1 baris (`whitespace-nowrap`). |
| `FloatingWhatsApp.vue` | `src/components/layout/` | Satu tombol melayang bersih di kanan bawah khusus **WhatsApp Business Consultant** (tanpa menumpuk tombol lain). |
| `PageHero.vue` | `src/components/common/` | Header standar halaman dalam lengkap dengan breadcrumb, judul, dan deskripsi singkat. |

---

## 2. Komponen Domain Otomotif BMW

### A. Katalog, Pricelist & Detail
- `VehicleCard.vue`: Kartu model untuk Home & `/models` (foto unit, badge keluarga/powertrain, nama model, harga OTR Jakarta `tabular-nums`, status `Ready Stock`, highlight performa singkat, CTA Detail & Test Drive).
- `CategoryTabs.vue`: Tab filter keluarga BMW horizontal dengan `overflow-y-hidden` & `.no-scrollbar` agar bersih di semua ukuran layar.
- `PricelistTable.vue`: Daftar/tabel harga OTR Jakarta dikelompokkan per seri, dengan tombol instan *Detail*, *Simulasi*, dan *Tanya Stok WA* di setiap baris model.
- `ColorPicker.vue`: Pemilih warna eksterior interaktif di `/models/:slug` dengan indikator warna terpilih dan disclaimer warna.
- `SpecAccordion.vue`: Accordion spesifikasi teknis terstruktur (*Mesin / Motor Listrik*, *Performa*, *Dimensi*, *Fitur Keselamatan*).

### B. Konversi & Layanan
- `TestDriveForm.vue`: Form booking test drive dengan toggle pilihan **Showroom Test Drive** vs **Home / Office Test Drive**, pre-fill `?model=slug`, validasi client-side, dan format pesan WhatsApp otomatis.
- `CreditSimulator.vue` + `CreditSimulationModal.vue`: Kalkulator simulasi kredit dengan 1 dropdown **Model BMW** (menampilkan nama & harga OTR Jakarta — tanpa field varian redundan), pilihan DP %, Tenor 12–60 bulan, hasil estimasi real-time, dan tombol `Ajukan via WhatsApp`.
- `ConsultantCard.vue`: Kartu profil singkat **BMW Business Consultant** (nama, jabatan, nomor WA/telepon, layanan siap antar *test car* & bantu proses kredit) untuk membangun trust personal ala `bmwjakarta.co.id`.
- `ContactForm.vue`: Form konsultasi pembelian, trade-in, dan permintaan brosur.

---

## 3. Standar UX Wajib (Belajar dari Iterasi Sebelumnya)

1. **Body Scroll Lock (`useModal.js`)**:
   - Mengunci `overflow-y: hidden` pada `html` dan `body` setiap kali Navigation Drawer atau Modal Simulasi Kredit terbuka agar tidak ada double scrollbar.
2. **Global Custom `<select>` (`select.field-input`)**:
   - Seluruh `<select>` menggunakan `appearance: none`, `padding-right: 42px`, `text-overflow: ellipsis`, dan ikon chevron SVG kustom di `right 14px center`.
3. **Clean Horizontal Tabs (`.no-scrollbar`)**:
   - Semua bar tab memakai `overflow-x-auto overflow-y-hidden no-scrollbar` dan underline `bottom-0` agar tidak pernah memunculkan scrollbar vertikal/horizontal yang mengganggu.
4. **WhatsApp Deep-Link Generator (`src/utils/whatsapp.js`)**:
   - Template pesan otomatis terstruktur untuk 6 skenario: Konsultasi Umum, Tanya Unit & Stok (membawa nama model, warna, dan status Ready Stock), Booking Test Drive (termasuk mode Showroom vs Home/Office), Ajukan Simulasi Kredit, Klaim Promo, dan Permintaan Trade-In / E-Brosur.
5. **Tipografi & Angka**:
   - Gunakan font yang bersih & nyaman dibaca (tidak kaku/all-caps berlebihan di navbar), serta terapkan `tabular-nums` pada seluruh harga OTR, simulasi angsuran, dan angka spesifikasi.
