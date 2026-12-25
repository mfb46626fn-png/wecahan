import type { Durum } from '@/data/isler'
import type { Harf } from '@/data/logo'

/** Tek harf: dış çizgisi her zaman durur, içi işin durumu kadar dolar. */
export function HarfCizimi({ harf, durum, kimlik, sira = 0 }: { harf: Harf; durum: Durum; kimlik: string; sira?: number }) {
  const { x, y, w, h, d } = harf
  const tepe = durum === 'yayinda' ? y : y + h / 2
  return (
    <g className={`harf ${durum}`} style={{ '--sira': sira } as React.CSSProperties}>
      <clipPath id={kimlik}><path d={d} /></clipPath>
      <g clipPath={`url(#${kimlik})`}>
        {durum !== 'sirada' && <rect className="dolgu" x={x - 4} y={tepe - 2} width={w + 8} height={y + h - tepe + 6} />}
        <path className="cizgi" d={d} />
      </g>
      <rect className="alan" x={x} y={y} width={w} height={h} />
    </g>
  )
}

/** Harfi tek başına, kendi çerçevesinde gösterir. */
export function TekHarf({ harf, durum, kimlik, className }: { harf: Harf; durum: Durum; kimlik: string; className?: string }) {
  return (
    <svg className={className} viewBox={`${harf.x} ${harf.y} ${harf.w} ${harf.h}`} aria-hidden="true">
      <HarfCizimi harf={harf} durum={durum} kimlik={kimlik} />
    </svg>
  )
}
