import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Relationship Analyzer',
  description: 'See how a conversation between two people goes',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
