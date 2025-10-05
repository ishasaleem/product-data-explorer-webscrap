import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Product Explorer',
  description: 'Explore categories, products and details — live scraping powered by backend.'
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
