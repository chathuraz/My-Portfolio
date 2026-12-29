import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })

const title = 'Chathura Sajeewa, Laravel developer in Colombo'
const description =
  'Associate Software Engineer at 7Needle. Laravel applications, admin panels and interactive 3D campaigns. Open to remote work.'

export const metadata: Metadata = {
  metadataBase: new URL('https://chathuraz-portfolio.vercel.app'),
  title,
  description,
  openGraph: { title, description, type: 'website', url: '/' },
}

export const viewport: Viewport = { themeColor: '#eceaf4' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  )
}
