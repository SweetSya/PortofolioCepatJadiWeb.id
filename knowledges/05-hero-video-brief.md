# 05. Hero Video Brief & Prompt (10 Detik — BYD Jakarta)

Dokumen ini disiapkan sebagai brief & prompt siap-pakai (Opsi A) untuk menghasilkan video latar belakang **Hero Section `100vh`** pada situs **BYD Jakarta**.

---

## 1. Spesifikasi Teknis Output

- **Target Path di Proyek**: `public/videos/hero-byd.mp4`
- **Poster Fallback (Sudah Ada)**: `public/images/hero-byd.jpg`
- **Durasi**: `10 detik` (ideal `8–10 detik` untuk loop mulus)
- **Rasio Aspek**: `16:9` Widescreen (`1920×1080` Full HD)
- **Frame Rate**: `24 fps` atau `30 fps`
- **Audio**: Tanpa audio / muted (diputar `autoplay muted loop playsinline`)
- **Target Ukuran File**: `< 8 MB` (H.264 / MP4 dengan `faststart` agar langsung memutar tanpa buffering lama)
- **Safe Zone Komposisi**:
  - **Kiri-Bawah**: Area lebih gelap / bersih untuk menempatkan headline putih (*"Drive Electric. Build Your Dreams."*) dan 2 tombol CTA.
  - **Kanan-Bawah**: Terdapat 2 kartu preview model kecil; pusatkan subjek mobil di area tengah hingga tengah-atas bingkai agar tidak tertutup kartu.

> **Catatan Integrasi**: Komponen `<video>` di `src/views/HomeView.vue` sudah dikonfigurasi membaca `/videos/hero-byd.mp4`. Begitu file disimpan ke `public/videos/hero-byd.mp4`, video otomatis aktif di hero `100vh` lengkap dengan tombol Play/Pause.

---

## 2. Prompt Siap-Pakai (Pilih Salah Satu Skenario)

### Skenario A1 — BYD Melaju Naik ke Jalan Pegunungan (Scenic Mountain Pass)
Cocok untuk menonjolkan ketenangan, tenaga instan menanjak, dan kemewahan SUV listrik BYD.

```text
Cinematic luxury automotive commercial footage, 16:9 widescreen, 24fps, 10 seconds, ultra-realistic.
A sleek dark metallic grey BYD electric performance SUV coupe (inspired by BYD Sealion 7) gliding effortlessly uphill along a winding alpine mountain road at crisp blue-hour twilight.
Camera opens with a smooth low aerial drone tracking shot from the front-right 3/4 angle following the car around a sweeping misty pine-lined mountain curve, then arcs smoothly parallel to the sculpted side profile showing crisp LED headlights, glowing continuous crimson rear light bar, and subtle motion blur on the spinning alloy wheels.
Clean dark wet asphalt reflecting soft sky light, misty mountain peaks in the distant background, dark shadowed lower-left foreground for clean visual balance.
Shot on ARRI Alexa, anamorphic lens flare minimal and natural, ultra-smooth gimbal motion, seamless calm pacing.
No text, no subtitles, no watermarks, no readable license plates, no logos overlaid on screen.
```

### Skenario A2 — BYD Melaju di Sirkuit Modern (Modern Performance Track)
Cocok untuk menonjolkan aerodinamika, presisi handling, dan akselerasi instan EV BYD (Sealion 7 / Seal).

```text
Cinematic luxury EV brand film footage, 16:9 widescreen, 24fps, 10 seconds, photorealistic.
A sleek metallic atlantis-grey BYD electric performance SUV coupe accelerating silently and smoothly along a clean modern minimalist asphalt race track at golden-blue twilight.
Low rolling tracking camera moving parallel to the vehicle from front-3/4 to side profile as it sweeps gracefully through a wide apex curve. Sharp LED daytime running lights, subtle glowing crimson tail light bar, crisp reflections across the sculpted aerodynamic bodywork, smooth motion blur on the spinning turbine alloy wheels and dark track surface.
Clean open architectural circuit skyline in the background with soft misty twilight tones and darker lower-left tarmac for visual balance.
Shot on cinema camera, ultra-smooth Russian Arm tracking shot, refined commercial color grading with deep neutral blacks and subtle crimson tail-light accents.
No text, no HUD graphics, no watermarks, no readable license plates.
```

---

## 3. Negative Prompt / Larangan (Jika Didukung Generator)

```text
text, watermark, subtitle, logo overlay, distorted wheels, warped car body, flickering headlights, cartoonish, CGI look, shaky handheld camera, people blocking the car, crowded traffic, bright neon glow, oversaturated colors
```

---

## 4. Perintah Kompresi Web Optimal (Opsional via FFmpeg)

Setelah video mentah selesai di-generate, jalankan perintah berikut agar ringan & cepat diputar di web:

```bash
ffmpeg -i input_raw.mp4 \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -an -movflags +faststart \
  public/videos/hero-byd.mp4
```
