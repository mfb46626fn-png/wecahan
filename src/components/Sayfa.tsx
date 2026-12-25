import { ISLER } from '@/data/isler'
import { HARFLER, WE } from '@/data/logo'
import { MAIL, METIN, type Dil } from '@/data/metin'
import { HarfCizimi, TekHarf } from './Harf'
import { Alt } from './Alt'

export function Sayfa({ dil }: { dil: Dil }) {
  const m = METIN[dil]
  const n = HARFLER[4]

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

          <div className="ad">
            <svg className="ad-logo" viewBox="0 0 1440 416" role="img" aria-label={m.logo}>
              <path className="we" d={WE} />
              {HARFLER.map((h, i) => {
                const cizim = <HarfCizimi harf={h} durum={ISLER[i].durum} kimlik={`ad-${i}`} sira={i} />
                const { adres } = ISLER[i]
                // Bağlantının okunur hali aşağıdaki listede; buradaki yalnızca fareyle kolaylık.
                return <g key={i} className="yer">{adres ? <a href={adres} tabIndex={-1} aria-hidden="true">{cizim}</a> : cizim}</g>
              })}
            </svg>

            <h2 className="gizli">{m.isler}</h2>
            <ul className="isler">
              {ISLER.map((is, i) => (
                <li key={is.ad.tr}>
                  <TekHarf className="is-harf" harf={HARFLER[i]} durum={is.durum} kimlik={`is-${i}`} />
                  <div>
                    <h3>{is.adres ? <a href={is.adres}>{is.ad[dil]}</a> : is.ad[dil]}</h3>
                    <p className="durum">{m.durum[is.durum]}</p>
                    <p>{is.metin[dil]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="vizyon kap">
          {m.vizyon.map((p) => <p key={p}>{p}</p>)}
        </section>

        <section className="nasil kap">
          <h2>{m.nasil}</h2>
          <ol>
            {m.adimlar.map(([b, p], i) => (
              <li key={b}>
                <TekHarf harf={n} durum={(['sirada', 'gelistiriliyor', 'yayinda'] as const)[i]} kimlik={`adim-${i}`} />
                <h3>{b}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="yazin" id="yazin">
          <div className="kap">
            <div className="yazin-metin">
              <h2>{m.nBaslik}</h2>
              <p>{m.nMetin}</p>
              <a className="posta" href={`mailto:${MAIL}`}>{MAIL}</a>
              <p className="kurucular">{m.kurucular}</p>
            </div>
            <TekHarf className="buyuk-n" harf={n} durum="sirada" kimlik="buyuk-n" />
          </div>
        </section>
      </main>
      <Alt dil={dil} />
    </>
  )
}
