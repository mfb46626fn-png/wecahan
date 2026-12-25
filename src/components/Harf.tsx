import type { Durum } from '@/data/isler'
import type { Harf } from '@/data/logo'

/**
 * Tek harf: içi, işin durumu kadar dolar.
 * Dolgu, kesilen bir kutu değil harfin kendi çizimidir; clipPath bazı tarayıcılarda (Zen) uygulanmıyordu.
 */
export function HarfCizimi({ harf, durum, sira = 0 }: { harf: Harf; durum: Durum; sira?: number }) {
  const { x, y, w, h, d, yari } = harf
  return (
    <g className="harf" style={{ '--sira': sira } as React.CSSProperties}>
      {durum !== 'yayinda' && <path className="cizgi" d={d} />}
      {durum !== 'sirada' && <path className="dolgu" d={durum === 'yayinda' ? d : yari} />}
      <rect className="alan" x={x} y={y} width={w} height={h} />
    </g>
  )
}

/** Harfi tek başına, kendi çerçevesinde gösterir. */
export function TekHarf({ harf, durum, className }: { harf: Harf; durum: Durum; className?: string }) {
  return (
    <svg className={className} viewBox={`${harf.x} ${harf.y} ${harf.w} ${harf.h}`} aria-hidden="true">
      <HarfCizimi harf={harf} durum={durum} />
    </svg>
  )
}
