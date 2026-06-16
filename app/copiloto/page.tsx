'use client'
import { useState, useEffect, useRef, useCallback, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { PRODUCTS, SETE_PASSOS, PERFIS_COMPORTAMENTAIS, type ProductId, type PerfilComportamental } from '@/lib/knowledge-base'

interface Message {
  id: string
  speaker: 'CLOSER' | 'CLIENTE' | 'IDENTIFICANDO'
  text: string
  time: string
}

interface Analysis {
  passo_atual: number
  nome_passo: string
  objetivo_passo: string
  progresso: string
  proxima_pergunta: string
  proxima_acao: string
  script_sugerido: string
  perfil_comportamental: PerfilComportamental
  perfil_confianca: number
  linguagem_recomendada: string
  objecao_detectada: string | null
  nome_objecao: string | null
  script_objecao: string | null
  alerta: string | null
  sinal_de_compra: boolean
  momentum: 'ALTO' | 'MÉDIO' | 'BAIXO'
}

declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition
    webkitSpeechRecognition: typeof SpeechRecognition
  }
}

const PERFIL_COLORS: Record<string, string> = {
  DOMINANTE: '#ef4444',
  INFLUENTE: '#f59e0b',
  ESTAVEL: '#22c55e',
  ANALITICO: '#3b82f6',
}

const PERFIL_ICONS: Record<string, string> = {
  DOMINANTE: '⚡',
  INFLUENTE: '🔥',
  ESTAVEL: '🛡️',
  ANALITICO: '🔬',
}

function CopilotoContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const productId = (searchParams.get('produto') || 'posicionamento') as ProductId
  const product = PRODUCTS[productId]

  const [messages, setMessages] = useState<Message[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [interim, setInterim] = useState('')
  const [error, setError] = useState('')

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const analyzeTimerRef = useRef<NodeJS.Timeout | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesRef = useRef<Message[]>([])

  useEffect(() => { messagesRef.current = messages }, [messages])
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  const currentTime = () => {
    const d = new Date()
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`
  }

  const identifySpeaker = useCallback(async (text: string, id: string) => {
    const history = messagesRef.current
      .filter(m => m.speaker !== 'IDENTIFICANDO')
      .map(m => ({ speaker: m.speaker as 'CLOSER' | 'CLIENTE', text: m.text }))
    try {
      const res = await fetch('/api/identify-speaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, history }),
      })
      if (res.ok) {
        const { speaker } = await res.json()
        setMessages(prev => prev.map(m => m.id === id ? { ...m, speaker } : m))
      }
    } catch {
      const last = messagesRef.current.filter(m => m.speaker !== 'IDENTIFICANDO').at(-1)
      const fallback = !last ? 'CLOSER' : last.speaker === 'CLOSER' ? 'CLIENTE' : 'CLOSER'
      setMessages(prev => prev.map(m => m.id === id ? { ...m, speaker: fallback } : m))
    }
  }, [])

  const analyze = useCallback(async () => {
    const msgs = messagesRef.current.filter(m => m.speaker !== 'IDENTIFICANDO')
    if (msgs.length === 0) return
    setIsAnalyzing(true)
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversation: msgs, product: productId }),
      })
      if (res.ok) setAnalysis(await res.json())
    } catch { console.error('Erro análise') }
    finally { setIsAnalyzing(false) }
  }, [productId])

  const startRecording = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { setError('Use o Chrome para reconhecimento de voz.'); return }

    const rec = new SR()
    rec.lang = 'pt-BR'
    rec.continuous = true
    rec.interimResults = true

    rec.onresult = (e: SpeechRecognitionEvent) => {
      let finalText = ''
      let interimText = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript
        if (e.results[i].isFinal) finalText += t
        else interimText += t
      }
      setInterim(interimText)
      if (finalText.trim()) {
        const id = Date.now().toString()
        setMessages(prev => [...prev, { id, speaker: 'IDENTIFICANDO', text: finalText.trim(), time: currentTime() }])
        setInterim('')
        identifySpeaker(finalText.trim(), id)
      }
    }

    rec.onerror = (e: SpeechRecognitionErrorEvent) => { if (e.error !== 'no-speech') console.error(e.error) }
    rec.onend = () => { if (recognitionRef.current) rec.start() }
    rec.start()
    recognitionRef.current = rec
    setIsRecording(true)
    setError('')
    timerRef.current = setInterval(() => setElapsed(p => p + 1), 1000)
    analyzeTimerRef.current = setInterval(analyze, 8000)
  }, [analyze, identifySpeaker])

  const stopRecording = useCallback(() => {
    const rec = recognitionRef.current
    recognitionRef.current = null
    rec?.stop()
    setIsRecording(false)
    setInterim('')
    if (timerRef.current) clearInterval(timerRef.current)
    if (analyzeTimerRef.current) clearInterval(analyzeTimerRef.current)
  }, [])

  useEffect(() => () => stopRecording(), [stopRecording])

  const momentumColor = { ALTO: 'text-green-400', MÉDIO: 'text-yellow-400', BAIXO: 'text-red-400' }
  const stepPercent = analysis ? ((analysis.passo_atual - 1) / 6) * 100 + 14 : 0
  const perfilInfo = analysis?.perfil_comportamental ? PERFIS_COMPORTAMENTAIS[analysis.perfil_comportamental] : null
  const perfilCor = analysis?.perfil_comportamental ? PERFIL_COLORS[analysis.perfil_comportamental] : null

  const speakerStyle = (speaker: Message['speaker']) => {
    if (speaker === 'IDENTIFICANDO') return { bubble: 'bg-white/5 border-white/10', label: 'text-gray-500', side: 'justify-center' }
    if (speaker === 'CLOSER') return { bubble: 'bg-purple-600/20 border-purple-500/30 rounded-tr-sm', label: 'text-purple-400', side: 'justify-end' }
    return { bubble: 'bg-blue-600/20 border-blue-500/30 rounded-tl-sm', label: 'text-blue-400', side: 'justify-start' }
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#0a0a0f]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-black/40 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/')} className="text-gray-500 hover:text-white transition-colors text-sm">← Voltar</button>
          <div className="w-px h-4 bg-white/20" />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: product.cor }} />
          <span className="font-semibold text-sm">{product.nome}</span>
        </div>
        <div className="flex items-center gap-4">
          {isRecording && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 pulse-recording" />
              <span className="text-red-400 text-sm font-mono">{formatTime(elapsed)}</span>
            </div>
          )}
          {isAnalyzing && <span className="text-purple-400 text-xs animate-pulse">● Analisando...</span>}
          <button onClick={() => { setMessages([]); setAnalysis(null); setElapsed(0) }} className="text-gray-600 hover:text-white text-xs transition-colors">
            Limpar
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ─── LEFT: Transcript ─── */}
        <div className="w-[42%] flex flex-col border-r border-white/10">
          <div className="flex items-center gap-4 px-4 py-2 border-b border-white/5 shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-[10px] text-gray-500">CLOSER</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-[10px] text-gray-500">CLIENTE</span>
            </div>
            <span className="text-[10px] text-gray-700 ml-auto">IA identifica automaticamente</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && !isRecording && (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-600">
                <div className="text-4xl mb-3">🎙️</div>
                <p className="text-sm">Pressione INICIAR para começar</p>
                <p className="text-xs mt-2 max-w-xs text-gray-700">A IA identifica os locutores e orienta cada passo da venda</p>
              </div>
            )}
            {messages.map(msg => {
              const style = speakerStyle(msg.speaker)
              return (
                <div key={msg.id} className={`flex ${style.side}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 border ${style.bubble}`}>
                    <div className={`text-[10px] font-bold mb-1 flex items-center gap-1.5 ${style.label}`}>
                      {msg.speaker === 'IDENTIFICANDO' ? (
                        <><span className="inline-block w-3 h-3 border border-gray-500 border-t-transparent rounded-full animate-spin" /><span>identificando...</span></>
                      ) : (
                        <>{msg.speaker} · {msg.time}</>
                      )}
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              )
            })}
            {interim && (
              <div className="flex justify-center">
                <div className="max-w-[85%] rounded-2xl px-4 py-2 opacity-40 bg-white/5 border border-white/10">
                  <p className="text-sm text-white/60 italic">{interim}...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-white/10 shrink-0">
            {error && <p className="text-red-400 text-xs mb-3 text-center">{error}</p>}
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-purple-600 hover:bg-purple-700 glow'} text-white`}
            >
              {isRecording ? '⏹ PARAR' : '🎙️ INICIAR COPILOTO'}
            </button>
            {messages.length > 0 && (
              <button onClick={analyze} disabled={isAnalyzing} className="w-full mt-2 py-2 rounded-xl text-xs text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-all">
                {isAnalyzing ? 'Analisando...' : '↻ Analisar agora'}
              </button>
            )}
          </div>
        </div>

        {/* ─── RIGHT: Copilot Panel ─── */}
        <div className="w-[58%] flex flex-col overflow-y-auto">
          {!analysis ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-600 p-8">
              <div className="text-5xl mb-4">🤖</div>
              <p className="text-sm">O copiloto aparece aqui durante a conversa</p>
              <p className="text-xs mt-2 text-gray-700">Análise a cada 8 segundos · Identificação de perfil · Próxima pergunta · Quebra de objeções</p>
            </div>
          ) : (
            <div className="p-5 space-y-4">

              {/* ── Alerta urgente (topo) ── */}
              {analysis.alerta && (
                <div className="rounded-xl p-4 bg-red-500/20 border border-red-500/50 animate-pulse">
                  <div className="text-xs font-bold text-red-400 mb-1">⚠️ ALERTA DO COPILOTO</div>
                  <p className="text-sm text-red-200 font-medium">{analysis.alerta}</p>
                </div>
              )}

              {/* ── Sinal de compra ── */}
              {analysis.sinal_de_compra && (
                <div className="rounded-xl p-4 bg-green-500/15 border border-green-500/40">
                  <div className="text-xs font-bold text-green-400 mb-1">💰 SINAL DE COMPRA DETECTADO</div>
                  <p className="text-xs text-green-300">Cliente demonstrando interesse. Avance para ancoragem de valor e fechamento.</p>
                </div>
              )}

              {/* ── Objeção ── */}
              {analysis.objecao_detectada && (
                <div className="rounded-xl p-4 bg-yellow-500/10 border border-yellow-500/40">
                  <div className="text-xs font-bold text-yellow-400 mb-2">🚧 OBJEÇÃO DETECTADA: {(analysis.nome_objecao || analysis.objecao_detectada).toUpperCase()}</div>
                  {analysis.script_objecao && (
                    <div className="bg-black/40 rounded-lg p-3">
                      <div className="text-[10px] text-gray-500 mb-1.5 font-semibold">RESPONDA ASSIM:</div>
                      <p className="text-sm text-yellow-100 leading-relaxed">"{analysis.script_objecao}"</p>
                    </div>
                  )}
                </div>
              )}

              {/* ── Progresso dos Passos ── */}
              <div className="rounded-xl p-4 bg-white/5 border border-white/10">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span className="font-semibold text-white">Passo {analysis.passo_atual} de 7</span>
                  <span className={`font-bold ${momentumColor[analysis.momentum]}`}>
                    {analysis.momentum === 'ALTO' ? '🔥' : analysis.momentum === 'MÉDIO' ? '⚡' : '🧊'} {analysis.momentum}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full transition-all duration-700" style={{ width: `${stepPercent}%` }} />
                </div>
                <div className="flex justify-between mb-3">
                  {SETE_PASSOS.map(p => (
                    <div key={p.numero} title={p.nome} className={`text-[9px] font-bold ${p.numero === analysis.passo_atual ? 'text-purple-400' : p.numero < analysis.passo_atual ? 'text-green-500' : 'text-gray-700'}`}>
                      {p.numero < analysis.passo_atual ? '✓' : p.numero}
                    </div>
                  ))}
                </div>
                <div className="text-xs font-bold text-purple-300">{analysis.nome_passo}</div>
                <div className="text-xs text-gray-500 mt-0.5">{analysis.objetivo_passo}</div>
                {analysis.progresso && (
                  <div className="text-[10px] text-gray-600 mt-1">✓ {analysis.progresso}</div>
                )}
              </div>

              {/* ── PRÓXIMA PERGUNTA (destaque máximo) ── */}
              <div className="rounded-xl border-2 border-purple-500/60 bg-purple-600/10 p-4">
                <div className="text-[10px] font-bold text-purple-400 mb-2 tracking-wider">❓ PRÓXIMA PERGUNTA A FAZER</div>
                <p className="text-base text-white font-semibold leading-snug">"{analysis.proxima_pergunta}"</p>
              </div>

              {/* ── Próxima ação + Script ── */}
              <div className="rounded-xl p-4 step-active border space-y-3">
                <div>
                  <div className="text-[10px] font-bold text-purple-400 mb-1">➡️ AÇÃO</div>
                  <p className="text-sm text-white">{analysis.proxima_acao}</p>
                </div>
                {analysis.script_sugerido && (
                  <div className="border-t border-white/10 pt-3">
                    <div className="text-[10px] text-gray-500 mb-1.5">💬 VOCÊ PODE DIZER:</div>
                    <p className="text-sm text-white/80 italic leading-relaxed">"{analysis.script_sugerido}"</p>
                  </div>
                )}
              </div>

              {/* ── Perfil Comportamental ── */}
              {perfilInfo && perfilCor && (
                <div className="rounded-xl p-4 bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{PERFIL_ICONS[analysis.perfil_comportamental!]}</span>
                      <div>
                        <div className="text-xs font-bold" style={{ color: perfilCor }}>
                          PERFIL: {perfilInfo.nome}
                        </div>
                        <div className="text-[10px] text-gray-500">{perfilInfo.descricao}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-gray-600">confiança</div>
                      <div className="text-sm font-bold" style={{ color: perfilCor }}>{analysis.perfil_confianca}%</div>
                    </div>
                  </div>

                  {/* Barra de confiança */}
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-3">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${analysis.perfil_confianca}%`, backgroundColor: perfilCor }} />
                  </div>

                  {analysis.linguagem_recomendada && (
                    <div className="bg-black/30 rounded-lg p-3">
                      <div className="text-[10px] text-gray-500 mb-1 font-semibold">🗣️ LINGUAGEM PARA ESTE PERFIL:</div>
                      <p className="text-xs text-white/80 leading-relaxed">{analysis.linguagem_recomendada}</p>
                    </div>
                  )}

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {perfilInfo.linguagem.slice(0, 4).map((l, i) => (
                      <div key={i} className="text-[10px] text-gray-500 flex items-start gap-1">
                        <span style={{ color: perfilCor }}>•</span> {l}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CopilotoPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen text-gray-400">Carregando...</div>}>
      <CopilotoContent />
    </Suspense>
  )
}
