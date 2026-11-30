// Cách đọc: các cách đọc khác (đúng), cách đọc sai hay gặp + vì sao, thêm ví dụ đọc ký hiệu
import { useState } from 'react'
import { readNotesFor } from '../data/readNotes'
import { useStore, update } from '../lib/store'
import { speak } from '../lib/speech'
import { aiEnabled, explainReading } from '../lib/ai'
import { Elapsed } from './Elapsed'

export function getReadNotes(en, store = {}) {
  return readNotesFor(en) || store[String(en).toLowerCase()] || null
}
// Các cách đọc khác được chấp nhận khi trả lời (bỏ phần trong ngoặc / "(không đọc)")
export function altReadings(en, store) {
  const n = getReadNotes(en, store)
  // bỏ ghi chú trong ngoặc, tách "a / b"; bỏ cách quá ngắn (is, by, over…) để không chấm đúng nhầm
  return (n?.ok || []).flatMap(([s]) => String(s).replace(/\(.*?\)/g, '').split('/')).map((s) => s.trim()).filter((s) => s.length >= 5 && !/…|\.\.\./.test(s))
}

export function ReadNotes({ item, open: open0 = true }) {
  const store = useStore((s) => s.readNotes || {})
  const data = getReadNotes(item.en, store)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const ask = async () => {
    setLoading(true); setErr('')
    try {
      const r = await explainReading({ en: item.en, vi: item.vi, sym: item.sym, ex: item.ex })
      const pick = (a, f) => (Array.isArray(a) ? a.map(f).filter((x) => x[0]) : [])
      const n = { ok: pick(r.ok, (x) => [x.say, x.note]), no: pick(r.no, (x) => [x.say, x.why]), more: pick(r.more, (x) => [x.sym, x.say]) }
      update((s) => { s.readNotes = s.readNotes || {}; s.readNotes[item.en.toLowerCase()] = n })
    } catch (e) { setErr(String(e.message || e)) }
    setLoading(false)
  }
  if (!data) {
    if (!aiEnabled()) return null
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-3">
        <button className="btn-ghost !py-1 text-xs" onClick={ask} disabled={loading}>{loading ? <>AI đang soạn…<Elapsed /></> : '✨ Cách đọc khác, đọc sai hay gặp & vì sao (AI)'}</button>
        {err && <div className="text-xs text-rose-600">{err}</div>}
      </div>
    )
  }
  return (
    <details open={open0} className="rounded-xl border border-slate-200 p-3 text-sm">
      <summary className="cursor-pointer font-semibold text-slate-700">🗣️ Cách đọc: đúng / sai & vì sao</summary>
      <div className="mt-2 space-y-2">
        {data.ok?.length > 0 && (
          <div className="space-y-1">
            <div className="text-xs font-semibold text-emerald-600">✅ Cũng đọc được</div>
            {data.ok.map(([s, n]) => (
              <div key={s}><button onClick={() => speak(s)} className="font-medium text-emerald-700 hover:underline">🔈 {s}</button>{n && <span className="text-slate-500"> – {n}</span>}</div>
            ))}
          </div>
        )}
        {data.no?.length > 0 && (
          <div className="space-y-1">
            <div className="text-xs font-semibold text-rose-600">❌ Đừng đọc</div>
            {data.no.map(([s, n]) => (
              <div key={s}><s className="text-rose-600">{s}</s>{n && <span className="text-slate-500"> – {n}</span>}</div>
            ))}
          </div>
        )}
        {data.more?.length > 0 && (
          <div className="space-y-1">
            <div className="text-xs font-semibold text-indigo-600">📐 Thêm ví dụ</div>
            {data.more.map(([sym, s]) => (
              <div key={sym}><span className="font-mono font-semibold">{sym}</span> <span className="text-slate-400">→</span> <button onClick={() => speak(s.split('/')[0])} className="text-indigo-700 hover:underline">🔈 {s}</button></div>
            ))}
          </div>
        )}
        {aiEnabled() && !readNotesFor(item.en) && <button className="text-xs text-indigo-500 hover:underline" onClick={ask} disabled={loading}>{loading ? <>Đang soạn…<Elapsed /></> : '✨ AI làm lại'}</button>}
        {err && <div className="text-xs text-rose-600">{err}</div>}
      </div>
    </details>
  )
}
