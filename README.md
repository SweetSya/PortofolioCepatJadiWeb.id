# Portofolio CepatJadiWeb.id — Custom Templates & Auto-Deploy Hostinger

Repositori resmi koleksi portofolio website **[CepatJadiWeb.id](https://cepatjadiweb.id)**.
Setiap folder proyek portofolio dipisahkan ke dalam branch tersendiri dengan pola penamaan:

```text
portofolio/{nama-folder}
```

### Konsep Alur Kerja (Source di GitHub → Hasil Build di Hostinger)
1. **GitHub (`portofolio/{nama-folder}`):** Hanya menyimpan **source code** (`src/`, `public/`, `index.html`, `package.json`, `.github/workflows/deploy.yml`). Folder `node_modules/` dan `dist/` diabaikan melalui `.gitignore`.
2. **GitHub Actions:** Setiap kali ada `git push` ke branch `portofolio/{nama-folder}`, workflow otomatis menjalankan `npm ci && npm run build`.
3. **Hostinger (`cjw.web.id`):** Hanya **isi folder hasil build (`dist/`)** yang dikirim via SSH (`rsync`) ke direktori publik:
   ```text
   domains/cjw.web.id/public_html/{nama-folder}/
   ```
   *(Di Hostinger SSH, path relatif dari home user `~` setara dengan `/home/<SSH_USERNAME>/domains/cjw.web.id/public_html/{nama-folder}/`, atau dapat disesuaikan jika struktur server memakai path absolut lain.)*

Branch `main` hanya menyimpan dokumen panduan ini (`README.md`).

---

## Daftar Branch Portofolio & Target URL

| Folder Lokal | Branch GitHub | Target Folder Hostinger | URL Live |
|---|---|---|---|
| `main` | `main` | *(Dokumentasi saja)* | — |
| `dealer-jaecoo` | `portofolio/dealer-jaecoo` | `domains/cjw.web.id/public_html/dealer-jaecoo/` | `https://cjw.web.id/dealer-jaecoo/` |
| `dealer-byd` | `portofolio/dealer-byd` | `domains/cjw.web.id/public_html/dealer-byd/` | `https://cjw.web.id/dealer-byd/` |
| `dealer-bmw` | `portofolio/dealer-bmw` | `domains/cjw.web.id/public_html/dealer-bmw/` | `https://cjw.web.id/dealer-bmw/` |
| `dealer-suzuki` | `portofolio/dealer-suzuki` | `domains/cjw.web.id/public_html/dealer-suzuki/` | `https://cjw.web.id/dealer-suzuki/` |

---

## 1. Repository Secrets yang Dibutuhkan di GitHub

Pastikan 4 **Repository Secrets** berikut sudah terpasang di *Settings → Secrets and variables → Actions*:

| Secret Name | Fungsi |
|---|---|
| `SSH_HOST` | Hostname / IP SSH Hostinger |
| `SSH_PORT` | Port SSH Hostinger (umumnya `65002`) |
| `SSH_USERNAME` | Username SSH Hostinger (contoh: `u123456789`) |
| `SSH_PRIVATE_KEY` | Private key SSH yang pasangan public key-nya sudah ditambahkan di Hostinger |

---

## 2. Template Workflow GitHub Actions (`.github/workflows/deploy.yml`)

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
          cache: npm

      - name: Install dependencies
        run: npm ci || npm install

      - name: Build production bundle
        env:
          VITE_BASE_PATH: /${{ env.FOLDER_NAME }}/
        run: npm run build

      - name: Setup SSH key
        run: |
          mkdir -p ~/.ssh
          echo "${{ secrets.SSH_PRIVATE_KEY }}" > ~/.ssh/id_rsa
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

> **Catatan:**
> - Flag `--delete` pada `rsync` memastikan file lama yang sudah tidak terpakai ikut dibersihkan, dan **hanya** menarget subfolder `~/${REMOTE_BASE_DIR}/{nama-folder}/` sehingga tidak mengganggu folder portofolio lain di `public_html`.
> - Jika struktur direktori SSH Anda berada di path absolut khusus (bukan relatif terhadap `~`), cukup ubah nilai `REMOTE_BASE_DIR` pada bagian `env:`.

---

## 3. Penyesuaian Wajib Subpath (`cjw.web.id/{nama-folder}/`)

Karena setiap aplikasi Vue 3 + Vue Router diakses lewat subpath `/dealer-.../` (bukan root domain `/`), setiap folder portofolio perlu 3 penyesuaian kecil berikut sebelum di-push:

### A. `vite.config.js` (Base Path Subfolder)
```js
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/{nama-folder}/',
  // ...plugins & alias
})
```

### B. `src/router/index.js` (Vue Router History Base)
```js
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // ...
})
```

### C. `public/.htaccess` (SPA Routing Fallback di Hostinger / LiteSpeed)
Agar halaman seperti `https://cjw.web.id/{nama-folder}/models` tidak error `404` saat di-refresh, tambahkan file `public/.htaccess` (otomatis ikut tersalin ke `dist/` saat `npm run build`):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /{nama-folder}/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /{nama-folder}/index.html [L]
</IfModule>
```

### D. Path Aset di `public/images/...`
Gunakan path relatif terhadap `BASE_URL` (atau helper `assetUrl('/images/...')`) agar gambar dan logo tetap termuat sempurna di subpath `https://cjw.web.id/{nama-folder}/images/...`.

---

## 4. Perintah Push Git

### A. Push Update `main/README.md`
```bash
cd /Users/sultanherrysan/Documents/dev/saas/custom-templates/main
git add README.md
git commit -m "docs: update portofolio branch & Hostinger SSH deploy guide"
git push origin main
```

### B. Push Satu Folder Portofolio ke Branch `portofolio/{nama-folder}`
```bash
cd /Users/sultanherrysan/Documents/dev/saas/custom-templates/{nama-folder}

git init
git checkout -B portofolio/{nama-folder}
git add .
git commit -m "feat: add portofolio/{nama-folder} with Hostinger deploy workflow"
git remote add origin https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git 2>/dev/null || git remote set-url origin https://github.com/SweetSya/PortofolioCepatJadiWeb.id.git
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
