import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { text, history } = await req.json() as {
    text: string
    history: { speaker: 'CLOSER' | 'CLIENTE'; text: string }[]
  }

  const recentHistory = history.slice(-6).map(m => `[${m.speaker}]: ${m.text}`).join('\n')

  const prompt = `Você é um classificador de locutor em uma conversa de venda consultiva.

CONTEXTO:
- CLOSER = vendedor treinado, faz perguntas estratégicas, apresenta soluções, lida com objeções, conduz o processo
- CLIENTE = potencial comprador, fala sobre sua vida/dores/situação, levanta dúvidas, responde perguntas

HISTÓRICO RECENTE:
${recentHistory || '(início da conversa)'}

NOVA FALA: "${text}"

Analise o conteúdo, tom e contexto. Quem disse isso — CLOSER ou CLIENTE?

Responda APENAS com uma palavra: CLOSER ou CLIENTE`

  try {
    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 10,
      messages: [{ role: 'user', content: prompt }],
    })

    const result = message.content[0].type === 'text' ? message.content[0].text.trim().toUpperCase() : ''
    const speaker = result.includes('CLIENTE') ? 'CLIENTE' : 'CLOSER'

    return NextResponse.json({ speaker })
  } catch {
    // Fallback: if history is empty, first speaker is CLOSER
    const speaker = history.length === 0 ? 'CLOSER' : history[history.length - 1].speaker === 'CLOSER' ? 'CLIENTE' : 'CLOSER'
    return NextResponse.json({ speaker })
  }
}
