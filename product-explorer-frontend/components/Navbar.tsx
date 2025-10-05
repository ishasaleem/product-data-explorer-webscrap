import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white/60 backdrop-blur-md">
      <div className="flex items-center justify-between max-w-6xl px-4 py-3 mx-auto">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 font-bold text-white rounded-md bg-gradient-to-r from-instagramStart via-instagramMid to-instagramEnd">P</div>
          <span className="font-semibold">Product Explorer</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/about" className="text-sm">About</Link>
          <a href="/contact" className="text-sm">Contact</a>
        </div>
      </div>
    </nav>
  )
}
