import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="kap duz">
      <h1>Bu sayfa yok</h1>
      <p><Link href="/">Ana sayfaya dönün</Link></p>
      <p lang="en">This page does not exist. <Link href="/en">Go to the home page</Link></p>
    </main>
  )
}
