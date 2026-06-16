import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { buildSystemPrompt, type ProductId } from '@/lib/knowledge-base'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { conversation, product } = await req.json() as {
    conversation: { speaker: 'CLOSER' | 'CLIENTE'; text: string; time: string }[]
    product: ProductId
  }

  if (!conversation || conversation.length === 0) {
    return NextResponse.json({ error: 'Conversa vazia' }, { status: 400 })
  }

  const conversationText = conversation
    .map(m => `[${m.speaker}]: ${m.text}`)
    .join('\n')

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: buildSystemPrompt(product),
      messages: [
        {
          role: 'user',
          content: `Analise esta conversa de venda e retorne o JSON de orientação:\n\n${conversationText}\n\nRetorne APENAS o JSON, sem texto adicional.`,
        },
      ],
    })

    const raw = message.content[0].type === 'text' ? message.content[0].text : ''
    const jsonMatch = raw.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('JSON não encontrado na resposta')

    const analysis = JSON.parse(jsonMatch[0])
    return NextResponse.json(analysis)
  } catch (err) {
    console.error('Erro ao analisar:', err)
    return NextResponse.json({ error: 'Erro na análise' }, { status: 500 })
  }
}
