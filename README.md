# Portofolio CepatJadiWeb.id — Custom Templates

Repositori resmi koleksi template website portofolio **[CepatJadiWeb.id](https://cepatjadiweb.id)**.
Setiap folder proyek template dipisahkan ke dalam branch tersendiri dengan pola penamaan:

```text
template/{folder-name}
```

Branch `main` hanya menyimpan dokumen panduan ini (`README.md`) agar struktur repositori tetap bersih dan setiap template bisa langsung di-deploy secara terpisah.

---

## Daftar Branch Template

| Folder Lokal | Target Branch | Deskripsi |
|---|---|---|
| `main` | `main` | Panduan repositori & manajemen branch (`README.md`) |
| `dealer-jaecoo` | `template/dealer-jaecoo` | Showroom Resmi JAECOO Surabaya Jawa Timur (Vue 3 + Vite + Tailwind v4) |
| `dealer-byd` | `template/dealer-byd` | Dealer Resmi BYD Jakarta (Vue 3 + Vite + Tailwind v4) |
| `dealer-bmw` | `template/dealer-bmw` | Dealer Resmi BMW Jakarta (Vue 3 + Vite + Tailwind v4) |
| `dealer-suzuki` | `template/dealer-suzuki` | Dealer Resmi Suzuki Ketapang, Kalbar (Vue 3 + Vite + Tailwind v4) |

---

## 1. Inisialisasi Awal Branch `main` (Hanya `README.md`)

Jalankan perintah berikut dari dalam folder `main/`:

```bash
cd /Users/sultanherrysan/Documents/dev/saas/custom-templates/main
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git
git push -u origin main
```

---

## 2. Cara Push Setiap Folder ke Branch `template/{folder-name}`

Karena setiap folder template berdiri sendiri (`dealer-jaecoo`, `dealer-byd`, `dealer-bmw`, `dealer-suzuki`, atau folder template baru lainnya), jalankan langkah berikut di dalam folder template yang ingin di-push:

### A. Push Satu Folder Template (Manual)

Ganti `{folder-name}` dengan nama folder (contoh: `dealer-bmw`):

```bash
cd /Users/sultanherrysan/Documents/dev/saas/custom-templates/{folder-name}

git init
git checkout -B template/{folder-name}
git add .
git commit -m "feat: add template/{folder-name}"
git remote add origin https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git 2>/dev/null || git remote set-url origin https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git
git push -u origin template/{folder-name}
```

### B. Push Semua 4 Folder Dealer Sekaligus (Otomatis)

Jalankan sekali dari terminal untuk mengirim seluruh 4 folder dealer ke masing-masing branch `template/{folder-name}`:

```bash
BASE="/Users/sultanherrysan/Documents/dev/saas/custom-templates"
REPO="https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git"

for folder in dealer-jaecoo dealer-byd dealer-bmw dealer-suzuki; do
  echo "=== Pushing $folder -> template/$folder ==="
  (
    cd "$BASE/$folder" && \
    git init && \
    git checkout -B "template/$folder" && \
    git add . && \
    (git diff --cached --quiet || git commit -m "feat: publish template/$folder") && \
    (git remote add origin "$REPO" 2>/dev/null || git remote set-url origin "$REPO") && \
    git push -u origin "template/$folder"
  ) || break
done
```

---

## 3. Update Perubahan ke Branch Template yang Sudah Ada

Jika ada revisi di salah satu folder template di kemudian hari:

```bash
cd /Users/sultanherrysan/Documents/dev/saas/custom-templates/{folder-name}

git checkout template/{folder-name}
git add .
git commit -m "chore: update template/{folder-name}"
git push origin template/{folder-name}
```

---

## 4. Menambahkan Folder Template Baru di Masa Depan

1. Pastikan folder baru sudah memiliki `.gitignore` (minimal mengabaikan `node_modules/` dan `.DS_Store`).
2. Pastikan minimal SEO pada `index.html` dan tombol badge **CJW** (`https://cepatjadiweb.id`) sudah terpasang.
3. Jalankan perintah pada bagian **2A** dengan mengganti `{folder-name}` sesuai nama folder baru Anda.
4. Catat branch baru tersebut ke tabel **Daftar Branch Template** di branch `main`.
