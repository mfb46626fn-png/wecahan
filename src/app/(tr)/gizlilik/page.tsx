import type { Metadata } from 'next'
import { Alt } from '@/components/Alt'
import { MAIL } from '@/data/metin'

export const metadata: Metadata = {
  title: 'Gizlilik',
  description: 'We CaHan sitesinin hangi bilgileri aldığı ve nasıl sildirileceği.',
  alternates: { canonical: '/gizlilik', languages: { tr: '/gizlilik', en: '/en/privacy' } },
}

export default function Gizlilik() {
  return (
    <>
      <main className="kap duz">
        <h1>Gizlilik</h1>
        <p>Bu site çerez kullanmaz, ziyaretçiyi ölçmez ve form içermez. Siteyi barındıran hizmet sağlayıcı, güvenlik ve arıza takibi için IP adresi gibi teknik kayıtları kısa süre tutabilir.</p>
        <p>Bize e-posta yazarsanız adresinizi ve yazdıklarınızı yalnızca size cevap vermek için kullanırız. Kimseye satmayız, reklam için paylaşmayız.</p>
        <p>KVKK’nın 11. maddesine göre hakkınızda tuttuğumuz bilgiyi sorabilir, düzeltilmesini veya silinmesini isteyebilirsiniz. <a href={`mailto:${MAIL}`}>{MAIL}</a> adresine yazmanız yeterli, en geç 30 gün içinde cevaplarız.</p>
        <p>Buradan bağlantı verdiğimiz sitelerin kendi gizlilik metinleri vardır.</p>
        <p className="tarih">Son güncelleme: 25 Aralık 2026</p>
      </main>
      <Alt dil="tr" />
    </>
  )
}
