// Web Speech API: đọc văn bản (TTS) và nhận diện giọng nói (STT)
import { setBusy } from './activity'
import { useCallback, useEffect, useRef, useState } from 'react'
import { plainLine } from './text'

export const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window
const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null
export const sttSupported = !!SR

let cachedVoices = []
export function getVoices() {
  if (!ttsSupported) return []
  const v = window.speechSynthesis.getVoices().filter((x) => x.lang?.toLowerCase().startsWith('en'))
  if (v.length) cachedVoices = v
  return cachedVoices
}

export function useVoices() {
  const [voices, setVoices] = useState(getVoices())
  useEffect(() => {
    if (!ttsSupported) return
    const h = () => setVoices(getVoices())
    window.speechSynthesis.addEventListener('voiceschanged', h)
    h()
    return () => window.speechSynthesis.removeEventListener('voiceschanged', h)
  }, [])
  return voices
}

// Ưu tiên giọng tự nhiên (Google / Microsoft Online Natural)
function pickVoice(name, fallbackIndex = 0) {
  const voices = getVoices()
  if (name) {
    const v = voices.find((x) => x.name === name)
    if (v) return v
  }
  const natural = voices.filter((v) => /natural|google|online/i.test(v.name) && v.lang.startsWith('en-US'))
  const pool = natural.length ? natural : voices.filter((v) => v.lang.startsWith('en-US')).length ? voices.filter((v) => v.lang.startsWith('en-US')) : voices
  return pool[fallbackIndex % Math.max(1, pool.length)] || null
}

// ───────── Quản lý phát âm: chỉ 1 tiếng tại một thời điểm, tắt ngay khi chuyển câu/thẻ/bài ─────────
// gen tăng mỗi lần dừng/phát mới → mọi chuỗi đọc cũ (đọc từ rồi đọc câu, đọc cả hội thoại) tự dừng
let gen = 0
let currentAudio = null
let current = null // { text, gen, tracked } – câu đang đọc, để tự tắt khi câu đó không còn trên màn hình

export function stopSpeaking() {
  gen++
  current = null
  if (ttsSupported) window.speechSynthesis.cancel()
  if (currentAudio) { try { currentAudio.pause() } catch {} currentAudio = null; setBusy('audio', false) }
}

const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)
// Câu đang đọc còn hiện trên trang không? (so theo cụm 3 từ, chịu được việc 1 từ bị che)
function onScreen(text) {
  if (typeof document === 'undefined') return true
  const words = norm(text)
  if (!words.length) return true
  const page = ' ' + norm(document.body.innerText).join(' ') + ' '
  if (words.length < 4) return page.includes(' ' + words.join(' ') + ' ')
  let hit = 0, n = 0
  for (let i = 0; i + 2 < words.length; i++, n++) if (page.includes(' ' + words.slice(i, i + 3).join(' ') + ' ')) hit++
  return hit / n >= 0.5
}

// Khi nội dung trang đổi (sang câu/thẻ khác) mà câu đang đọc không còn trên màn hình → tắt tiếng
if (typeof window !== 'undefined' && typeof MutationObserver !== 'undefined') {
  let t = null
  const check = () => { t = null; if (current?.tracked && current.gen === gen && !onScreen(current.text)) stopSpeaking() }
  const start = () => new MutationObserver(() => { if (current?.tracked && !t) t = setTimeout(check, 200) }).observe(document.body, { childList: true, subtree: true, characterData: true })
  if (document.body) start()
  else window.addEventListener('DOMContentLoaded', start)
}

function track(text, managed) {
  text = plainLine(text)
  const me = { text, gen, tracked: false }
  current = me
  // chỉ theo dõi khi câu đang hiện trên màn hình lúc bắt đầu đọc (câu ẩn như bài nghe "bịt mắt" do module tự quản)
  if (!managed) setTimeout(() => { if (current === me && me.gen === gen) me.tracked = onScreen(text) }, 350)
}

function utter(text, { voiceName, rate = 1, voiceIndex = 0 } = {}) {
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(plainLine(text))
    const v = pickVoice(voiceName, voiceIndex)
    if (v) { u.voice = v; u.lang = v.lang } else u.lang = 'en-US'
    u.rate = rate
    u.onend = () => resolve()
    u.onerror = () => resolve()
    window.speechSynthesis.speak(u)
  })
}

// Dừng mọi tiếng đang phát rồi trả về "phiên" mới; đợi chút để Chrome kịp huỷ câu cũ
async function fresh() {
  const busy = ttsSupported && (window.speechSynthesis.speaking || window.speechSynthesis.pending)
  stopSpeaking()
  const my = gen
  if (busy) await new Promise((r) => setTimeout(r, 60))
  return my
}

// Đọc 1 câu (tự tắt tiếng cũ). managed = module tự lo việc dừng (không tự tắt theo màn hình)
export async function speak(text, opts = {}) {
  if (!ttsSupported) return
  const my = await fresh()
  if (my !== gen) return
  track(text, opts.managed)
  await utter(text, opts)
  if (current?.gen === my) current = null
}

// Đọc nhiều đoạn nối tiếp (vd: từ → câu ví dụ); dừng hẳn nếu có lệnh dừng/phát khác chen vào
export async function speakSeq(items, { pause = 400, managed } = {}) {
  if (!ttsSupported) return
  const my = await fresh()
  for (let i = 0; i < items.length; i++) {
    if (my !== gen) return
    const [text, opts] = items[i]
    track(text, managed)
    current.gen = my
    await utter(text, opts)
    if (my !== gen) return
    if (i < items.length - 1) await new Promise((r) => setTimeout(r, pause))
  }
  if (current?.gen === my) current = null
}

// Đọc nhiều dòng hội thoại liên tiếp với 2 giọng A/B
export async function speakLines(lines, settings, { onLine, shouldStop } = {}) {
  const my = ttsSupported ? await fresh() : gen
  for (let i = 0; i < lines.length; i++) {
    if (shouldStop?.() || my !== gen || !ttsSupported) break
    onLine?.(i)
    const isA = lines[i].s === 'A'
    current = { text: lines[i].t, gen: my, tracked: false }
    await utter(lines[i].t, {
      voiceName: isA ? settings.voiceA : settings.voiceB,
      voiceIndex: isA ? 0 : 1,
      rate: settings.speechRate,
    })
    await new Promise((r) => setTimeout(r, 180))
  }
  onLine?.(-1)
}

// Hook nhận diện giọng nói. stop() trả về Promise với câu cuối cùng.
export function useSpeechRecognition({ lang = 'en-US' } = {}) {
  const recRef = useRef(null)
  const finalRef = useRef('')
  const resolveRef = useRef(null)
  const interimRef = useRef('')
  const consumedRef = useRef(true)
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interim, setInterim] = useState('')
  const [error, setError] = useState('')

  const start = useCallback(() => {
    if (!SR || recRef.current) return
    const rec = new SR()
    rec.lang = lang
    rec.continuous = true
    rec.interimResults = true
    finalRef.current = ''
    interimRef.current = ''
    consumedRef.current = false
    setTranscript('')
    setInterim('')
    setError('')
    rec.onresult = (e) => {
      let fin = '', int = ''
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) fin += r[0].transcript + ' '
        else int += r[0].transcript
      }
      finalRef.current = fin.trim()
      interimRef.current = int
      setTranscript(fin.trim())
      setInterim(int)
    }
    rec.onerror = (e) => {
      if (e.error !== 'no-speech' && e.error !== 'aborted') setError(e.error === 'not-allowed' ? 'Trình duyệt chưa được cấp quyền micro.' : `Lỗi micro: ${e.error}`)
    }
    rec.onend = () => {
      recRef.current = null
      setBusy('mic', false)
      setListening(false)
      const text = (finalRef.current + ' ' + (interimRef.current || '')).trim()
      finalRef.current = text
      interimRef.current = ''
      setTranscript(text)
      setInterim('')
      resolveRef.current?.(text)
      resolveRef.current = null
    }
    try {
      rec.start()
      recRef.current = rec
      setBusy('mic', true)
      setListening(true)
    } catch (err) {
      setError(String(err))
    }
  }, [lang])

  const stop = useCallback(() => {
    return new Promise((resolve) => {
      if (!recRef.current) {
        // đã tự kết thúc trước khi thả phím: trả kết quả một lần duy nhất
        const out = consumedRef.current ? '' : finalRef.current
        consumedRef.current = true
        return resolve(out)
      }
      consumedRef.current = true
      resolveRef.current = resolve
      recRef.current.stop()
    })
  }, [])

  const reset = useCallback(() => {
    finalRef.current = ''
    setTranscript('')
    setInterim('')
  }, [])

  useEffect(() => () => recRef.current?.abort(), [])

  return { supported: sttSupported, listening, transcript, interim, error, start, stop, reset, setTranscript }
}

// Đọc theo giọng Anh-Mỹ ('US') hoặc Anh-Anh ('UK'). Trả về false nếu máy không có giọng phù hợp.
export function accentVoice(accent) {
  const lang = accent === 'UK' ? 'en-GB' : 'en-US'
  const voices = getVoices().filter((v) => v.lang.replace('_', '-').startsWith(lang))
  return voices.find((v) => /natural|google|online/i.test(v.name)) || voices[0] || null
}

export function speakAccent(text, accent = 'US', { rate = 1 } = {}) {
  return new Promise((resolve) => {
    if (!ttsSupported) return resolve(false)
    stopSpeaking()
    track(text)
    const u = new SpeechSynthesisUtterance(text)
    const v = accentVoice(accent)
    u.lang = accent === 'UK' ? 'en-GB' : 'en-US'
    if (v) u.voice = v
    u.rate = rate
    u.onend = () => resolve(!!v)
    u.onerror = () => resolve(!!v)
    window.speechSynthesis.speak(u)
  })
}

// Phát file âm thanh (giọng người thật từ từ điển); lỗi thì trả về false
export function playAudio(url, rate = 1) {
  return new Promise((resolve) => {
    try {
      stopSpeaking()
      const a = new Audio(url)
      currentAudio = a
      a.playbackRate = rate
      setBusy('audio', true)
      a.onended = () => { if (currentAudio === a) currentAudio = null; setBusy('audio', false); resolve(true) }
      a.onerror = () => { setBusy('audio', false); resolve(false) }
      a.play().catch(() => { setBusy('audio', false); resolve(false) })
    } catch { resolve(false) }
  })
}
