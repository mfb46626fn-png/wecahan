import { METIN, type Dil } from '@/data/metin'
import { HARFLER, WE } from '@/data/logo'

export function KucukLogo() {
  return (
    <svg viewBox="0 0 1440 416" className="kucuk-logo" role="img" aria-label="We CaHan">
      <path d={WE} />
      {HARFLER.map((h, i) => <path key={i} d={h.d} />)}
    </svg>
  )
}

export function Alt({ dil }: { dil: Dil }) {
  const m = METIN[dil]
  return (
    <footer className="alt">
      <div className="kap">
        <a href={dil === 'tr' ? '/' : '/en'}><KucukLogo /></a>
        <a href={m.gizlilikAdres}>{m.gizlilik}</a>
      </div>
    </footer>
  )
}
