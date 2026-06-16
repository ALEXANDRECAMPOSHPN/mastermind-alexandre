'use client'
import { useRouter } from 'next/navigation'
import { PRODUCTS } from '@/lib/knowledge-base'

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 gap-12">
      <div className="text-center">
        <div className="text-5xl mb-4">🎯</div>
        <h1 className="text-4xl font-bold text-white mb-2">Copiloto de Vendas</h1>
        <p className="text-gray-400 text-lg">Alexandre Campos · Aurora</p>
        <p className="text-gray-500 text-sm mt-2">Selecione o produto que você vai vender hoje</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {Object.values(PRODUCTS).map((product) => (
          <button
            key={product.id}
            onClick={() => router.push(`/copiloto?produto=${product.id}`)}
            className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 text-left cursor-pointer"
          >
            <div
              className="w-3 h-3 rounded-full mb-6 group-hover:scale-110 transition-transform"
              style={{ backgroundColor: product.cor }}
            />
            <h2 className="text-xl font-bold text-white mb-2 leading-tight">
              {product.nome}
            </h2>
            <p className="text-gray-400 text-sm mb-4 italic">"{product.slogan}"</p>
            <p className="text-gray-500 text-xs mb-1">{product.publico}</p>
            <p className="text-purple-400 text-sm font-semibold mt-4">{product.preco}</p>
            <div className="absolute bottom-4 right-4 text-gray-600 group-hover:text-purple-400 transition-colors text-lg">
              →
            </div>
          </button>
        ))}
      </div>

      <p className="text-gray-600 text-xs text-center max-w-sm">
        O copiloto vai escutar a conversa e mostrar em tempo real: passo atual, próxima ação e como responder objeções.
      </p>
    </div>
  )
}
