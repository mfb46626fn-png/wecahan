import { ISLER } from '@/data/isler'
import { WE } from '@/data/logo'
import { MAIL, TELEFON, TELEFON_GORUNEN, METIN, type Dil } from '@/data/metin'
import { Ad, AdKaynagi } from './Ad'
import { Alt } from './Alt'

export function Sayfa({ dil }: { dil: Dil }) {
  const m = METIN[dil]

  return (
    <>
      <a className="atla" href="#icerik">{m.atla}</a>
      <main id="icerik">
        <section className="acilis kap">
          <header>
            <div>
              <h1>{m.h1[0]} <span>{m.h1[1]}</span></h1>
              <p>{m.giris}</p>
            </div>
            <nav>
              <a href="#yazin">{m.menu.yazin}</a>
              <a href={m.menu.digerAdres} lang={dil === 'tr' ? 'en' : 'tr'} hrefLang={dil === 'tr' ? 'en' : 'tr'}>{m.menu.diger}</a>
            </nav>
          </header>
          <div>
            <Ad />
            <AdKaynagi />
          </div>
        </section>

        <section className="isler kap">
          <h2>{m.isler}</h2>
          <ul>
            {ISLER.map((is) => (
              <li key={is.ad} className={is.durum}>
                <h3><a href={is.adres}>{is.ad}</a></h3>
                <div>
                  <p className="durum">{m.durum[is.durum]}</p>
                  <p>{is.metin[dil]}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="vizyon kap">
          {m.vizyon.map(([b, p]) => (
            <div key={b}>
              <h2>{b}</h2>
              <p>{p}</p>
            </div>
          ))}
        </section>

        <section className="yazin" id="yazin">
          <div className="kap">
            <div>
              <h2>{m.yazin}</h2>
              <a className="posta" href={`mailto:${MAIL}`}>{MAIL}</a>
              <a className="telefon" href={`tel:${TELEFON}`}>{TELEFON_GORUNEN[dil]}</a>
              <p>{m.kurucular}</p>
            </div>
            <svg className="buyuk-we" viewBox="352 0 222 143" aria-hidden="true"><path d={WE} /></svg>
          </div>
        </section>
      </main>
      <Alt dil={dil} />
    </>
  )
}
