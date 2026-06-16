import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Copiloto de Vendas — Aurora',
  description: 'Assistente de vendas em tempo real para closers da equipe Alexandre Campos',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[#0a0a0f] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
