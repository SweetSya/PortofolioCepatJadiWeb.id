import { siteConfig } from '@/config/site.config'
import { formatRupiah } from './format'

export function buildWhatsAppUrl(message) {
  const phone = siteConfig.contact.whatsappNumber
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function buildGeneralInquiryUrl(topic = '') {
  const base = `Halo ${siteConfig.shortDealerName}, saya ingin berkonsultasi mengenai unit ${siteConfig.brandName}`
  const text = topic ? `${base} (${topic}).` : `${base}, promo terbaru, dan harga OTR Jawa Timur.`
  return buildWhatsAppUrl(text)
}

export function buildModelInquiryUrl(modelName, colorName = '', variantName = '') {
  const parts = [`Halo ${siteConfig.shortDealerName}, saya tertarik dengan unit *${modelName}*`]
  if (variantName && variantName !== modelName) parts.push(`varian *${variantName}*`)
  if (colorName) parts.push(`warna *${colorName}*`)
  parts.push('Mohon informasi harga OTR terbaru, ketersediaan stok, dan promo bulan ini.')
  return buildWhatsAppUrl(parts.join('. '))
}

export function buildTestDriveMessage({ name, phone, email, model, location, date, time, notes }) {
  const lines = [
    `Halo ${siteConfig.shortDealerName}, saya ingin mendaftar *Test Drive*:`,
    '',
    `Nama: ${name}`,
    `No. WhatsApp: ${phone}`,
  ]
  if (email) lines.push(`Email: ${email}`)
  lines.push(`Unit Pilihan: ${model}`)
  lines.push(`Lokasi: ${location}`)
  lines.push(`Tanggal: ${date}`)
  lines.push(`Jam: ${time} WIB`)
  if (notes) lines.push(`Catatan: ${notes}`)
  lines.push('', 'Mohon konfirmasi ketersediaan jadwalnya. Terima kasih.')
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildCreditMessage({ modelName, variantName, otrPrice, dpPercent, dpAmount, tenor, monthly }) {
  const lines = [
    `Halo ${siteConfig.shortDealerName}, saya ingin mengajukan *Simulasi Kredit*:`,
    '',
    `Model: ${modelName}`,
  ]
  if (variantName && variantName !== modelName) {
    lines.push(`Varian: ${variantName}`)
  }
  lines.push(
    `Harga OTR: ${formatRupiah(otrPrice)}`,
    `DP (${dpPercent}%): ${formatRupiah(dpAmount)}`,
    `Tenor: ${tenor} bulan`,
    `Estimasi Cicilan: ${formatRupiah(monthly)} / bulan`,
    '',
    'Mohon info rincian paket kredit resmi & promo DP ringan yang tersedia.'
  )
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildPromoClaimUrl(promoTitle) {
  return buildWhatsAppUrl(
    `Halo ${siteConfig.shortDealerName}, saya ingin menanyakan detail & klaim promo *"${promoTitle}"*. Mohon dibantu informasinya.`
  )
}
