import { notFound } from 'next/navigation'

/** Tanınmayan bütün adresleri aşağıdaki not-found sayfasına düşürür. */
export default function Yok() {
  notFound()
}
