// 📖 Ôn kiến thức sách: Introduction to Semiconductor Manufacturing Technology (H. Xiao)
// Mỗi chương: 1) Ý chính (trích dẫn * có nguồn mục) → 2) Kiểm tra (trắc nghiệm + nói/gõ thuật ngữ) → 3) Luyện nói, nghe, nhập vai, từ vựng.
// Làm xong phần kiểm tra → xếp lịch ôn SRS (scheduleReview 'book'). Ôn bài đến hạn trước, giới hạn chương mới mỗi ngày.
import { useMemo, useState } from 'react'
import { useStore, logHistory, getState } from '../lib/store'
import { scheduleReview, nextDueLabel, newStartedToday } from '../lib/review'
import { today } from '../lib/date'
import { sameAnswer } from '../lib/text'
import { useHotkeys } from '../lib/hotkeys'
import { useMic, MicButton, LiveTranscript } from '../components/Mic'
import { PageHeader, KeyActions, Progress, Shortcuts } from '../components/ui'
import { SentenceVi } from '../components/SentenceVi'
import { BOOK, bookChapters, findChapter } from '../data/book'

const NEW_PER_DAY = 2

export default function Book({ id }) {
  const ch = id && findChapter(id)
  if (ch) return <Chapter key={ch.id} ch={ch} />
  return <Overview />
}

function Overview() {
  const reviews = useStore((s) => s.reviews)
  const t = today()
  const rv = (c) => reviews[`book:${c.id}`]
  const due = bookChapters.filter((c) => rv(c) && rv(c).due <= t)
  const learned = bookChapters.filter((c) => rv(c)).length
  const newToday = newStartedToday('book')
  const nextNew = bookChapters.find((c) => !rv(c))
  return (
    <div>
      <PageHeader title="📖 Ôn kiến thức sách" subtitle="Introduction to Semiconductor Manufacturing Technology (H. Xiao). Mỗi chương: đọc ý chính → kiểm tra bằng tiếng Anh → luyện nói, nghe, nhập vai. Làm xong được xếp lịch ôn lại." />
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <div className={`card !p-4 ${due.length ? 'border-rose-300 bg-rose-50' : ''}`}>
          <div className="text-sm text-slate-500">Chương cần ôn hôm nay</div>
          <div className={`text-3xl font-bold ${due.length ? 'text-rose-600' : 'text-emerald-600'}`}>{due.length}</div>
          {due.length > 0 && <div className="text-sm text-rose-700">Ôn trước khi học chương mới</div>}
        </div>
        <div className="card !p-4">
          <div className="text-sm text-slate-500">Chương mới hôm nay</div>
          <div className="text-3xl font-bold">{newToday}<span className="text-base text-slate-400">/{NEW_PER_DAY}</span></div>
          <Progress value={newToday} max={NEW_PER_DAY} />
        </div>
        <div className="card !p-4">
          <div className="text-sm text-slate-500">Đã học</div>
          <div className="text-3xl font-bold">{learned}<span className="text-base text-slate-400">/{bookChapters.length} chương</span></div>
          <Progress value={learned} max={bookChapters.length} color="bg-emerald-500" />
        </div>
      </div>

      <KeyActions className="mb-5 flex flex-wrap gap-2">
        {due.length > 0 && <a data-primary className="btn-primary" href={`#/book/${due[0].id}`}>📅 Ôn: Ch.{due[0].ch} · {due[0].titleVi}</a>}
        {nextNew && <a {...(due.length ? {} : { 'data-primary': true })} className={due.length ? 'btn-ghost' : 'btn-primary'} href={`#/book/${nextNew.id}`}>▶ Học chương mới: Ch.{nextNew.ch} · {nextNew.titleVi}</a>}
      </KeyActions>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {bookChapters.map((c) => {
          const r = rv(c)
          const isDue = r && r.due <= t
          const last = r?.log?.[r.log.length - 1]
          return (
            <a key={c.id} href={`#/book/${c.id}`} className={`card !p-4 hover:border-indigo-300 hover:shadow transition ${isDue ? '!border-rose-300' : ''}`}>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{c.emoji}</span>
                <div className="flex-1">
                  <div className="font-semibold leading-tight">Ch.{c.ch} · {c.titleVi}</div>
                  <div className="text-xs text-slate-500">{c.title}</div>
                </div>
                {isDue ? <span className="chip bg-rose-100 text-rose-700">📅 Ôn</span> : r ? <span className="chip bg-emerald-100 text-emerald-700">{nextDueLabel(r).replace('Ôn lại ', '')}</span> : <span className="chip bg-slate-100 text-slate-600">Mới</span>}
              </div>
              <div className="mt-2 text-[11px] text-slate-500">
                {c.points.length} ý chính · {c.quiz.length} câu hỏi{last ? ` · lần cuối ${last.g}/5` : ''}{c.gap ? ' · ⚠️ file thiếu một phần' : ''}
              </div>
            </a>
          )
        })}
      </div>

      <div className="mt-6 text-xs text-slate-500 space-y-1">
        <div>Nguồn: {BOOK.cite}</div>
        <div>Dấu <b>*</b> = câu trích nguyên văn từ sách, kèm số mục. Câu không có dấu * là diễn giải sát nội dung của mục được ghi. {BOOK.note}</div>
      </div>
    </div>
  )
}

function Chapter({ ch }) {
  const r = useStore((s) => s.reviews[`book:${ch.id}`])
  const isDue = r && r.due <= today()
  const tooManyNew = !r && newStartedToday('book') >= NEW_PER_DAY
  const [step, setStep] = useState(isDue ? 'quiz' : 'read')
  const [force, setForce] = useState(false)
  const idx = bookChapters.findIndex((c) => c.id === ch.id)
  const next = bookChapters[idx + 1]

  if (tooManyNew && !force) {
    return (
      <div>
        <Header ch={ch} />
        <div className="card">
          <div className="font-semibold">Hôm nay bạn đã học {NEW_PER_DAY} chương mới.</div>
          <p className="mt-1 text-sm text-slate-600">Học dồn nhiều chương một ngày dễ quên. Nên ôn các bài đến hạn trước, mai học tiếp chương này.</p>
          <KeyActions className="mt-3 flex flex-wrap gap-2">
            <a data-primary className="btn-primary" href="#/review">📅 Đi ôn tập hôm nay</a>
            <button className="btn-ghost" onClick={() => setForce(true)}>Vẫn học chương này</button>
            <a className="btn-ghost" href="#/book">← Danh sách chương</a>
          </KeyActions>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Header ch={ch} />
      <div className="mb-4 flex flex-wrap gap-2">
        {[['read', '1 · Ý chính'], ['quiz', '2 · Kiểm tra'], ['practice', '3 · Luyện nói & nghe']].map(([k, l]) => (
          <button key={k} onClick={() => setStep(k)} className={step === k ? 'btn-primary !py-1' : 'btn-ghost !py-1'}>{l}</button>
        ))}
        {r && <span className={`chip self-center ${isDue ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>{isDue ? '📅 Đến hạn ôn' : nextDueLabel(r)}</span>}
      </div>
      {ch.gap && <div className="card mb-4 !border-amber-200 !bg-amber-50/60 text-sm">⚠️ {ch.gap}</div>}
      {step === 'read' && <Points ch={ch} onNext={() => setStep('quiz')} />}
      {step === 'quiz' && <Quiz key={ch.id} ch={ch} onPractice={() => setStep('practice')} onRead={() => setStep('read')} next={next} />}
      {step === 'practice' && <Practice ch={ch} next={next} />}
    </div>
  )
}

function Header({ ch }) {
  return <PageHeader title={`${ch.emoji} Ch.${ch.ch} · ${ch.titleVi}`} subtitle={`${ch.title} · ${BOOK.short}`} right={<a className="btn-ghost" href="#/book">← Các chương</a>} />
}

function Points({ ch, onNext }) {
  return (
    <div>
      <div className="space-y-3">
        {ch.points.map((p, i) => (
          <div key={i} className="card !p-4">
            <div className="text-base">
              {p.q ? <><b className="text-indigo-600">* </b>“{p.en}”</> : p.en}
            </div>
            <SentenceVi en={p.en} vi={p.vi} className="mt-1 !text-sm" />
            <div className="mt-1 text-[11px] text-slate-400">{p.q ? `* Trích nguyên văn – Xiao, mục ${p.src}` : `Diễn giải theo mục ${p.src}`}</div>
          </div>
        ))}
      </div>
      <KeyActions className="mt-4 flex flex-wrap gap-2">
        <button data-primary className="btn-primary" onClick={onNext}>Làm bài kiểm tra →</button>
        <a className="btn-ghost" href={`#/course/${ch.id}-vocab`}>📚 Học {ch.terms.trim().split('\n').length} thuật ngữ của chương</a>
      </KeyActions>
      <div className="mt-3 text-xs text-slate-500">Nguồn: {BOOK.cite}</div>
    </div>
  )
}

// Xáo đáp án trắc nghiệm (dữ liệu luôn để đáp án đúng ở vị trí a)
function shuffled(n) {
  const a = [...Array(n).keys()]
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

function Quiz({ ch, onPractice, onRead, next }) {
  const orders = useMemo(() => ch.quiz.map((q) => (q.options ? shuffled(q.options.length) : null)), [ch])
  const [i, setI] = useState(0)
  const [results, setResults] = useState([]) // true/false mỗi câu
  const [done, setDone] = useState(null)
  const q = ch.quiz[i]

  const record = (ok) => setResults((r) => { const n = [...r]; n[i] = ok; return n })
  const goNext = () => {
    if (i + 1 < ch.quiz.length) { setI(i + 1); return }
    const correct = results.filter(Boolean).length
    const pct = correct / ch.quiz.length
    const grade = pct === 1 ? 5 : pct >= 0.8 ? 4 : pct >= 0.6 ? 3 : pct >= 0.4 ? 2 : 1
    scheduleReview('book', ch.id, grade, `Ch.${ch.ch} · ${ch.titleVi}`)
    logHistory('book', `Ch.${ch.ch} · ${ch.titleVi}: ${correct}/${ch.quiz.length}`)
    setDone({ correct, grade })
  }

  if (done) {
    const r = getState().reviews[`book:${ch.id}`]
    return (
      <div className="card">
        <div className="text-lg font-semibold">{done.grade >= 4 ? '🎉' : done.grade >= 3 ? '👍' : '💪'} Đúng {done.correct}/{ch.quiz.length} câu</div>
        <p className="mt-1 text-sm text-slate-600">{done.grade >= 3 ? 'Chương này đã được xếp lịch ôn' : 'Còn hổng kiến thức, chương này sẽ quay lại sớm'}: <b>{nextDueLabel(r)}</b>. Đọc lại các câu sai ở phần Ý chính nhé.</p>
        <div className="mt-3 space-y-1 text-sm">
          {ch.quiz.map((x, k) => !results[k] && <div key={k} className="text-rose-700">✗ {x.q} → <b>{x.options ? x.options[x.a][0] : x.answer}</b> <span className="text-slate-500">(mục {x.src})</span></div>)}
        </div>
        <KeyActions className="mt-4 flex flex-wrap gap-2">
          <button data-primary className="btn-primary" onClick={onPractice}>🗣️ Luyện nói & nghe chương này →</button>
          <button className="btn-ghost" onClick={onRead}>📄 Đọc lại ý chính</button>
          {next && <a className="btn-ghost" href={`#/book/${next.id}`}>Chương tiếp: Ch.{next.ch}</a>}
          <a className="btn-ghost" href="#/book">← Các chương</a>
        </KeyActions>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
        <span>Câu {i + 1}/{ch.quiz.length}</span>
        <span>Đúng {results.filter(Boolean).length}</span>
      </div>
      <Progress value={i} max={ch.quiz.length} />
      <div className="card mt-3">
        <div className="text-lg font-medium">{q.q}</div>
        <SentenceVi en={q.q} vi={q.vi} className="mt-1 !text-sm" />
        {q.options
          ? <Choice key={i} q={q} order={orders[i]} onAnswer={record} onNext={goNext} />
          : <TermAnswer key={i} q={q} onAnswer={record} onNext={goNext} />}
      </div>
    </div>
  )
}

function Explain({ q, ok }) {
  return (
    <div className={`mt-3 rounded-xl p-3 text-sm ${ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}`}>
      <b>{ok ? '✓ Đúng.' : '✗ Chưa đúng.'}</b> {q.why} <span className="text-xs opacity-70">(Xiao, mục {q.src})</span>
    </div>
  )
}

function Choice({ q, order, onAnswer, onNext }) {
  const [picked, setPicked] = useState(null)
  const pick = (k) => {
    if (picked !== null || k == null) return
    setPicked(k)
    onAnswer(k === q.a)
  }
  useHotkeys(Object.fromEntries(order.map((k, n) => [String(n + 1), () => pick(k)])), picked === null)
  return (
    <div className="mt-4">
      <div className="grid gap-2">
        {order.map((k, n) => {
          const [en, vi] = q.options[k]
          const state = picked === null ? '' : k === q.a ? '!border-emerald-400 !bg-emerald-50' : k === picked ? '!border-rose-400 !bg-rose-50' : 'opacity-60'
          return (
            <button key={k} disabled={picked !== null} onClick={() => pick(k)} className={`flex items-start gap-3 rounded-xl border border-slate-200 px-4 py-2 text-left hover:border-indigo-300 disabled:cursor-default ${state}`}>
              <span className="kbd mt-0.5">{n + 1}</span>
              <span>{en} {vi && vi !== en && <span className="text-xs text-slate-500">· {vi}</span>}</span>
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <>
          <Explain q={q} ok={picked === q.a} />
          <KeyActions className="mt-3 flex gap-2"><button data-primary className="btn-primary" onClick={onNext}>Câu tiếp →</button></KeyActions>
        </>
      )}
      {picked === null && <div className="mt-3"><Shortcuts items={[['1–4', 'chọn đáp án'], ['Enter', 'câu tiếp']]} /></div>}
    </div>
  )
}

// Câu hỏi thuật ngữ: NÓI (giữ Space / nút mic) hoặc GÕ. Sai thì thử lại ngay (tối đa 2 lần), sau đó hiện đáp án.
function TermAnswer({ q, onAnswer, onNext }) {
  const [tries, setTries] = useState([])
  const [result, setResult] = useState(null) // true | false
  const accept = [q.answer, ...(q.accept || [])]
  const check = (text) => {
    if (result !== null) return
    const ok = sameAnswer(text, accept) || accept.some((a) => a.length >= 4 && text.toLowerCase().includes(a.toLowerCase()))
    const t = [...tries, text]
    setTries(t)
    if (ok) { setResult(true); onAnswer(true) } else if (t.length >= 2) { setResult(false); onAnswer(false) }
  }
  const mic = useMic({ onFinal: check, enabled: result === null })
  return (
    <div className="mt-4">
      {result === null && (
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
          <MicButton mic={mic} size="sm" label="Giữ để nói thuật ngữ" />
          <div className="w-full flex-1"><LiveTranscript mic={mic} placeholder="Nói thuật ngữ tiếng Anh…" typePlaceholder="⌨️ Hoặc gõ thuật ngữ rồi Enter…" /></div>
        </div>
      )}
      {tries.length > 0 && result === null && <div className="mt-2 text-sm text-rose-700">✗ “{tries[tries.length - 1]}” chưa đúng. Thử lại một lần nữa (gõ hoặc nói).</div>}
      {result !== null && (
        <>
          <div className="mt-1 text-sm">Đáp án: <b>{q.answer}</b>{tries.length ? <span className="text-slate-500"> · bạn trả lời: “{tries[tries.length - 1]}”</span> : null}</div>
          <Explain q={q} ok={result} />
          <KeyActions className="mt-3 flex gap-2"><button data-primary className="btn-primary" onClick={onNext}>Câu tiếp →</button></KeyActions>
        </>
      )}
    </div>
  )
}

function Practice({ ch, next }) {
  const items = [
    ['🗣️', 'Thẻ nói: giải thích kiến thức', `${ch.recall.length} tình huống, nói hoặc gõ, AI chấm`, '#/recall/tier-4'],
    ['🎧', 'Bài nghe cai phụ đề', 'Nghe mù → điền từ → shadowing', `#/listening/${ch.id}`],
    ['⏱️', 'Nhập vai thi vấn đáp', `${ch.roleplay.turns.length} câu hỏi của giáo sư, có đếm giờ và gợi ý`, `#/roleplay/${ch.id}`],
    ['📚', 'Từ vựng của chương', `${ch.terms.trim().split('\n').length} thuật ngữ trong Lộ trình từ vựng`, `#/course/${ch.id}-vocab`],
  ]
  return (
    <div>
      <p className="mb-3 text-sm text-slate-600">Mỗi phần đều có lịch ôn riêng và hiện ở trang Ôn tập hôm nay khi đến hạn.</p>
      <KeyActions className="grid gap-2 sm:grid-cols-2">
        {items.map(([icon, t, d, href], k) => (
          <a key={href} {...(k === 0 ? { 'data-primary': true } : {})} href={href} className="card !p-4 hover:border-indigo-300 hover:shadow transition focus:ring-2 focus:ring-indigo-400 outline-none">
            <div className="font-semibold">{icon} {t}</div>
            <div className="text-xs text-slate-500">{d}</div>
          </a>
        ))}
      </KeyActions>
      <div className="mt-4 flex flex-wrap gap-2">
        {next && <a className="btn-ghost" href={`#/book/${next.id}`}>Chương tiếp: Ch.{next.ch} · {next.titleVi}</a>}
        <a className="btn-ghost" href="#/book">← Các chương</a>
      </div>
    </div>
  )
}
