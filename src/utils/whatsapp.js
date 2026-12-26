import { siteConfig } from '@/config/site.config'
import { formatRupiah } from './format'

export function buildWhatsAppUrl(message, customNumber = '') {
  const phone = customNumber || siteConfig.contact.whatsappNumber
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function buildGeneralInquiryUrl(topic = '') {
  const base = `Halo ${siteConfig.shortDealerName}, saya ingin bertanya mengenai unit BYD`
  const text = topic
    ? `${base} (${topic}).`
    : `${base}, daftar harga OTR terbaru, dan promo bulan ini.`
  return buildWhatsAppUrl(text)
}

export function buildModelInquiryUrl({ modelName, variantName, colorName, locationLabel }) {
  const parts = [`Halo ${siteConfig.shortDealerName}, saya tertarik dengan *${modelName}*`]
  if (variantName && variantName !== modelName) parts.push(`tipe *${variantName}*`)
  if (colorName) parts.push(`warna *${colorName}*`)
  if (locationLabel) parts.push(`untuk area OTR *${locationLabel}*`)
  parts.push('Mohon informasi ketersediaan stok, promo, dan paket kredit resmi.')
  return buildWhatsAppUrl(parts.join('. '))
}

export function buildTestDriveMessage({ name, phone, model, dealer, date, time }) {
  const lines = [
    `Halo ${siteConfig.shortDealerName}, saya ingin mengatur jadwal *Test Drive*:`,
    '',
    `Nama: ${name}`,
    `No. WhatsApp: ${phone}`,
    `Unit BYD: ${model}`,
    `Cabang Dealer: ${dealer}`,
    `Tanggal: ${date}`,
    `Waktu: ${time} WIB`,
    '',
    'Mohon konfirmasi jadwal Test Drive saya. Terima kasih.',
  ]
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildCreditMessage({
  locationLabel,
  modelName,
  variantName,
  otrPrice,
  dpPercent,
  dpAmount,
  tenor,
  monthly,
}) {
  const lines = [
    `Halo ${siteConfig.shortDealerName}, saya ingin mengajukan *Simulasi Cicilan*:`,
    '',
    `Wilayah OTR: ${locationLabel}`,
    `Model: ${modelName}`,
  ]
  if (variantName && variantName !== modelName) {
    lines.push(`Tipe: ${variantName}`)
  }
  lines.push(
    `Harga OTR: ${formatRupiah(otrPrice)}`,
    `DP (${dpPercent}%): ${formatRupiah(dpAmount)}`,
    `Tenor: ${tenor} bulan`,
    `Estimasi Cicilan: ${formatRupiah(monthly)} / bulan`,
    '',
    'Mohon info penawaran pembiayaan resmi dari BYD Jakarta.'
  )
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildConsultationMessage({ name, phone, email, location, model, method, message }) {
  const lines = [
    `Halo ${siteConfig.shortDealerName}, saya ingin *Konsultasi Pembelian*:`,
    '',
    `Nama: ${name}`,
    `No. WhatsApp: ${phone}`,
  ]
  if (email) lines.push(`Email: ${email}`)
  lines.push(`Lokasi: ${location}`)
  if (model) lines.push(`Unit Diminati: ${model}`)
  if (method) lines.push(`Rencana Pembelian: ${method}`)
  if (message) lines.push(`Pesan: ${message}`)
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildServiceBookingMessage({ name, phone, model, plate, dealer, date, serviceType }) {
  const lines = [
    `Halo ${siteConfig.shortDealerName}, saya ingin *Booking Service*:`,
    '',
    `Nama: ${name}`,
    `No. WhatsApp: ${phone}`,
    `Unit BYD: ${model}`,
    `No. Polisi: ${plate}`,
    `Cabang Bengkel: ${dealer}`,
    `Tanggal: ${date}`,
    `Layanan: ${serviceType}`,
  ]
  return buildWhatsAppUrl(lines.join('\n'))
}

export function buildPromoClaimUrl(promoTitle) {
  return buildWhatsAppUrl(
    `Halo ${siteConfig.shortDealerName}, saya ingin menanyakan detail dan klaim promo *"${promoTitle}"*.`
  )
}
