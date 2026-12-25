import type { CSSProperties } from 'react'
import { GIDENLER, HARFLER, ILK_GENISLIK, WE } from '@/data/logo'

/**
 * Logo. Sayfa açılırken bir kez "Can Hakan" yazar, n / k / a harfleri çıkar ve CaHan kalır.
 * Animasyon çalışmazsa logo doğrudan son haliyle görünür.
 */
const ORAN = 1440 / ILK_GENISLIK

export function Ad() {
  return (
    <svg className="ad-logo" viewBox="0 0 1440 416" role="img" aria-label="We CaHan" style={{ '--oran': ORAN } as CSSProperties}>
      <g className="giden">
        {GIDENLER.map((h, i) => (
          <path key={i} d={h.d} transform={`translate(0 ${408 * (1 - ORAN)}) scale(${ORAN}) translate(${h.ilk - h.x} 0)`} />
        ))}
      </g>
      <g>
        {HARFLER.map((h, i) => (
          <g key={i} className="kalan" style={{ '--kayma': `${(h.ilk - h.x) * ORAN}px` } as CSSProperties}><path d={h.d} /></g>
        ))}
      </g>
      <path className="we" d={WE} />
    </svg>
  )
}

/** Logonun altındaki açıklama: adlarda logoya giren harfler parlak, girmeyenler soluk. */
export function AdKaynagi() {
  return (
    <p className="kaynak" aria-label="Can, Hakan">
      <span aria-hidden="true">Ca<i>n</i></span>
      <span aria-hidden="true">Ha<i>ka</i>n</span>
    </p>
  )
}
