import { siteConfig } from '@/config/site.config'
import { formatRupiah } from './format'

export function buildWhatsAppUrl(message) {
  const phone = siteConfig.consultant.whatsappNumber
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function buildGeneralInquiryUrl(topic = '') {
  const base = `Halo ${siteConfig.brandName}, saya ingin berkonsultasi mengenai unit mobil Suzuki`
  const text = topic
    ? `${base} (${topic}).`
    : `${base}, daftar harga OTR Ketapang, ketersediaan Ready Stock, dan promo DP ringan bulan ini.`
  return buildWhatsAppUrl(text)
}

export function buildModelInquiryUrl(modelName, colorName = '', extra = '') {
  const parts = [`Halo ${siteConfig.brandName}, saya tertarik dengan *${modelName}*`]
  if (colorName) parts.push(`warna *${colorName}*`)
  if (extra) parts.push(`(${extra})`)
  parts.push('Mohon informasi harga OTR Ketapang, promo diskon/cashback, dan ketersediaan unit.')
  return buildWhatsAppUrl(parts.join('. '))
}

export function buildTestDriveMessage({ name, phone, email, model, mode, address, date, time }) {
  const lines = [
    `Halo ${siteConfig.brandName}, saya ingin menjadwalkan *Test Drive*:`,
    '',
    `Nama: ${name}`,
    `No. WhatsApp: ${phone}`,
  ]
  if (email) lines.push(`Email: ${email}`)
  lines.push(`Model Suzuki: ${model}`)
  lines.push(`Layanan: ${mode}`)
  if (address) lines.push(`Area / Alamat: ${address}`)
  lines.push(`Tanggal: ${date}`)
  lines.push(`Waktu: ${time} WIB`)
  lines.push('', 'Mohon konfirmasi ketersediaan unit test car. Terima kasih.')
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildCreditMessage({ modelName, otrPrice, dpPercent, dpAmount, tenor, monthly }) {
  const lines = [
    `Halo ${siteConfig.brandName}, saya ingin mengajukan *Simulasi Kredit Suzuki*:`,
    '',
    `Model: ${modelName}`,
    `Estimasi OTR Ketapang: ${formatRupiah(otrPrice)}`,
    `DP (${dpPercent}%): ${formatRupiah(dpAmount)}`,
    `Tenor: ${tenor} bulan`,
    `Estimasi Cicilan: ${formatRupiah(monthly)} / bulan`,
    '',
    'Mohon info rincian paket Suzuki Finance (SUFI) & promo DP ringan bulan ini.',
  ]
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildPromoClaimUrl(promoTitle) {
  return buildWhatsAppUrl(
    `Halo ${siteConfig.brandName}, saya ingin menanyakan detail & klaim promo *"${promoTitle}"*.`
  )
}
