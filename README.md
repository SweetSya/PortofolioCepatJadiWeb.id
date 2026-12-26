# Portofolio CepatJadiWeb.id — Custom Templates & Auto-Deploy Hostinger

Repositori resmi koleksi portofolio website **[CepatJadiWeb.id](https://cepatjadiweb.id)**.
Setiap folder proyek portofolio dipisahkan ke dalam branch tersendiri dengan pola penamaan:

```text
portofolio/{nama-folder}
```

### Konsep Alur Kerja (Source di GitHub → Hasil Build di Hostinger)
1. **GitHub (`portofolio/{nama-folder}`):** Hanya menyimpan **source code** (`src/`, `public/`, `index.html`, `package.json`, `.github/workflows/deploy.yml`). Folder `node_modules/` dan `dist/` diabaikan melalui `.gitignore`.
2. **GitHub Actions:** Setiap kali ada `git push` ke branch `portofolio/{nama-folder}`, workflow otomatis menjalankan `npm ci || npm install` lalu `npm run build`.
3. **Hostinger (Subdomain `https://{nama-folder}.cjw.web.id/`):** Hanya **isi folder hasil build (`dist/`)** yang dikirim via SSH (`rsync`) ke document root subdomain:
   ```text
   ~/domains/cjw.web.id/public_html/{nama-folder}/
   ```

Branch `main` hanya menyimpan dokumen panduan ini (`README.md`).

---

## Daftar Branch Portofolio & Subdomain Live

| Folder Lokal | Branch GitHub | Target Folder Hostinger | URL Subdomain Live |
|---|---|---|---|
| `main` | `main` | *(Dokumentasi saja)* | — |
| `dealer-jaecoo` | `portofolio/dealer-jaecoo` | `domains/cjw.web.id/public_html/dealer-jaecoo/` | `https://dealer-jaecoo.cjw.web.id/` |
| `dealer-byd` | `portofolio/dealer-byd` | `domains/cjw.web.id/public_html/dealer-byd/` | `https://dealer-byd.cjw.web.id/` |
| `dealer-bmw` | `portofolio/dealer-bmw` | `domains/cjw.web.id/public_html/dealer-bmw/` | `https://dealer-bmw.cjw.web.id/` |
| `dealer-suzuki` | `portofolio/dealer-suzuki` | `domains/cjw.web.id/public_html/dealer-suzuki/` | `https://dealer-suzuki.cjw.web.id/` |

---

## 1. Standar Wajib Setiap Portofolio CepatJadiWeb.id

Setiap folder portofolio yang di-publish **wajib** memenuhi 3 standar berikut:

### A. Minimal SEO di `index.html`
- `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<meta name="robots" content="index, follow" />`, `<meta name="author" content="CepatJadiWeb.id" />`, `<meta name="theme-color">`, `<link rel="icon">`, serta Open Graph (`og:type`, `og:locale`, `og:title`, `og:description`, `og:image`) dan `twitter:card`.

### B. Dummy Kontak & Logo Bulat **CJW** + Disclaimer Kiri Bawah (`FloatingCjwBadge.vue`)
- Gunakan nomor telepon/WhatsApp dummy resmi portofolio: **`0800-0000-0000`** (`628000000000`) pada semua halaman & konfigurasi.
- Simpan aset logo di `public/images/logo-cjw.svg`.
- Pasang `<FloatingCjwBadge />` **di luar wrapper utama** pada `src/layouts/DefaultLayout.vue`.
- Di kiri bawah (`fixed left-4 bottom-4 sm:left-5 sm:bottom-5 z-40`), logo bulat **CJW** tersusun vertikal di atas kartu disclaimer (*shift ke atas* saat disclaimer terbuka) agar rapi di mobile maupun desktop. Ketika tombol **`X`** pada disclaimer ditekan, kartu disclaimer tertutup dan logo bulat **CJW** otomatis turun kembali ke sudut kiri bawah.

```vue
<script setup>
import { ref } from 'vue'
import { X } from 'lucide-vue-next'

const showDisclaimer = ref(true)
</script>

<template>
  <div class="fixed left-4 bottom-4 z-40 flex flex-col items-start gap-2.5 sm:left-5 sm:bottom-5">
    <a
      href="https://cepatjadiweb.id"
      target="_blank"
      rel="noopener noreferrer"
      title="CepatJadiWeb.id"
      aria-label="Kunjungi CepatJadiWeb.id"
      class="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white p-1.5 shadow-[0_10px_28px_rgba(17,19,23,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 sm:h-[52px] sm:w-[52px]"
    >
      <img src="/images/logo-cjw.svg" alt="CJW — CepatJadiWeb" class="h-full w-full object-contain" />
    </a>

    <Transition name="fade">
      <div
        v-if="showDisclaimer"
        class="relative w-[min(280px,calc(100vw-112px))] rounded-[14px] border border-black/10 bg-white/95 p-3 pr-8 text-left shadow-[0_10px_28px_rgba(13,14,16,0.16)] sm:w-[320px]"
      >
        <button
          type="button"
          aria-label="Tutup disclaimer"
          class="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-[#6B7280] hover:bg-black/5 hover:text-[#111317] cursor-pointer"
          @click="showDisclaimer = false"
        >
          <X :size="14" :stroke-width="2" />
        </button>

        <a
          href="https://cepatjadiweb.id"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4A4F57] hover:text-[#111317]"
        >
          <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B47843]" aria-hidden="true" />
          <span>Portofolio of <strong class="font-semibold text-[#111317]">CepatJadiWeb.id</strong></span>
        </a>
        <p class="mt-1 text-[10px] leading-snug text-[#6B7280]">
          Disclaimer: Situs ini merupakan demo portofolio. Seluruh konten, data, dan harga bersifat
          simulasi serta tidak terafiliasi dengan pihak resmi mana pun.
        </p>
      </div>
    </Transition>
  </div>
</template>
```

---

## 2. Repository Secrets yang Dibutuhkan di GitHub

Pastikan 4 **Repository Secrets** berikut sudah terpasang di *Settings → Secrets and variables → Actions*:

| Secret Name | Fungsi |
|---|---|
| `SSH_HOST` | Hostname / IP SSH Hostinger |
| `SSH_PORT` | Port SSH Hostinger (umumnya `65002`) |
| `SSH_USERNAME` | Username SSH Hostinger (contoh: `u123456789`) |
| `SSH_PRIVATE_KEY` | Private key SSH yang pasangan public key-nya sudah ditambahkan di Hostinger |

---

## 3. Template Workflow GitHub Actions (`.github/workflows/deploy.yml`)

Buat file `.github/workflows/deploy.yml` di **masing-masing folder portofolio**, lalu ganti `{nama-folder}` sesuai nama foldernya (misal `dealer-bmw`):

```yaml
name: Build & Deploy {nama-folder} to Hostinger

on:
  push:
    branches:
      - portofolio/{nama-folder}
  workflow_dispatch:

env:
  FOLDER_NAME: {nama-folder}
  REMOTE_BASE_DIR: domains/cjw.web.id/public_html

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout source code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install dependencies
        run: npm ci || npm install

      - name: Build production bundle
        run: npm run build

      - name: Setup SSH key
        run: |
          mkdir -p ~/.ssh
          printf '%s\n' "${{ secrets.SSH_PRIVATE_KEY }}" > ~/.ssh/id_rsa
          chmod 600 ~/.ssh/id_rsa
          ssh-keyscan -p "${{ secrets.SSH_PORT }}" -H "${{ secrets.SSH_HOST }}" >> ~/.ssh/known_hosts

      - name: Prepare target directory on Hostinger
        run: |
          ssh -p "${{ secrets.SSH_PORT }}" \
            "${{ secrets.SSH_USERNAME }}@${{ secrets.SSH_HOST }}" \
            "mkdir -p ~/${{ env.REMOTE_BASE_DIR }}/${{ env.FOLDER_NAME }}"

      - name: Sync dist/ (public build only) to Hostinger
        run: |
          rsync -avz --delete \
            -e "ssh -p ${{ secrets.SSH_PORT }}" \
            dist/ \
            "${{ secrets.SSH_USERNAME }}@${{ secrets.SSH_HOST }}:~/${{ env.REMOTE_BASE_DIR }}/${{ env.FOLDER_NAME }}/"
```

---

## 4. Konfigurasi Wajib Subdomain Root di Hostinger

Karena setiap folder di-pointing ke **subdomain root** (`https://{nama-folder}.cjw.web.id/`):

1. **`vite.config.js`**: Gunakan `base: '/'` (jangan pakai `/nama-folder/` agar `/assets/...` dan `/images/...` tidak 404 di subdomain).
2. **`public/.htaccess`**: Tambahkan file berikut di setiap folder agar refresh pada halaman Vue Router (seperti `/models`, `/pricelist`, `/promo`) tidak error `404`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## 5. Perintah Push Git

### A. Push Update `main/README.md`
```bash
cd /Users/sultanherrysan/Documents/dev/saas/custom-templates/main && \
git add README.md && \
git commit -m "docs: add CJW badge standards & subdomain deploy guide" && \
git push origin main
```

### B. Push Satu Folder Portofolio ke Branch `portofolio/{nama-folder}`
```bash
cd /Users/sultanherrysan/Documents/dev/saas/custom-templates/{nama-folder} && \
git init && \
git checkout -B portofolio/{nama-folder} && \
git add . && \
git commit -m "feat: publish portofolio/{nama-folder}" && \
(git remote add origin https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git 2>/dev/null || git remote set-url origin https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git) && \
git push -u origin portofolio/{nama-folder}
```

### C. Push Semua 4 Folder Dealer Sekaligus (Otomatis)
```bash
BASE="/Users/sultanherrysan/Documents/dev/saas/custom-templates"
REPO="https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git"

for folder in dealer-jaecoo dealer-byd dealer-bmw dealer-suzuki; do
  echo "=== Pushing $folder -> portofolio/$folder ==="
  (
    cd "$BASE/$folder" && \
    git init && \
    git checkout -B "portofolio/$folder" && \
    git add . && \
    (git diff --cached --quiet || git commit -m "feat: publish portofolio/$folder") && \
    (git remote add origin "$REPO" 2>/dev/null || git remote set-url origin "$REPO") && \
    git push -u origin "portofolio/$folder"
  ) || break
done
```
