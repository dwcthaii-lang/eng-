// KIẾN THỨC SÁCH: Introduction to Semiconductor Manufacturing Technology (H. Xiao)
// Mỗi chương sinh ra: 1 chủ đề từ vựng (Lộ trình, cấp 6), 1 tình huống tầng 4 (thẻ nói + bài nghe + nhập vai),
// và 1 bài ôn kiến thức (ý chính + quiz) ở trang #/book. Tất cả đều có lịch ôn SRS.
import { book1 } from './book1'
import { book2 } from './book2'
import { book3 } from './book3'

export const BOOK = {
  short: 'Xiao – Semiconductor Manufacturing',
  cite: 'H. Xiao, Introduction to Semiconductor Manufacturing Technology, 2nd ed. Bellingham, WA, USA: SPIE Press, 2012.',
  note: 'Sách viết năm 2012: số liệu công nghệ (nút nm, năm) là theo thời điểm đó.',
}

export const bookChapters = [...book1, ...book2, ...book3]

export const findChapter = (id) => bookChapters.find((c) => c.id === id)

// → Lộ trình từ vựng (cấp 6)
export const bookUnits = bookChapters.map((c) => ({ id: `${c.id}-vocab`, level: 6, emoji: c.emoji, title: `Ch.${c.ch} ${c.title}`, titleVi: `Ch.${c.ch} · ${c.titleVi}`, items: c.terms }))

// → Tình huống tầng 4: thẻ nói (giải thích kiến thức), bài nghe, nhập vai thi vấn đáp
export const bookSituations = bookChapters.map((c) => ({
  id: c.id, tier: 4, emoji: c.emoji, freq: 'common', cat: 'Kiến thức sách', title: `Ch.${c.ch} ${c.title}`, titleVi: `Ch.${c.ch} · ${c.titleVi}`,
  recall: c.recall.map((r, i) => ({ ...r, id: `${c.id}-${i + 1}` })),
  listening: c.listening,
  roleplay: {
    aiName: 'Prof. Lin', roleVi: 'Giáo sư hỏi thi vấn đáp',
    aiRoleEn: `a Taiwanese professor giving the learner an oral exam on "${c.title}" (chapter ${c.ch} of Xiao, Introduction to Semiconductor Manufacturing Technology). Ask clear technical questions, accept correct answers in the learner's own words, and gently correct wrong facts`,
    setupEn: `Oral exam on chapter ${c.ch}: ${c.title}.`,
    goalVi: 'Trả lời đúng kiến thức của chương bằng câu tiếng Anh hoàn chỉnh, rõ ràng.',
    ...c.roleplay,
  },
}))

// ── Kiến thức sách làm NGUỒN cho AI khi tạo bài/hội thoại mới (tầng 2–4, từ vựng chuyên ngành)
// Chọn các ý chính của chương liên quan nhất tới chủ đề (so khớp thuật ngữ Anh/Việt); không khớp → lấy ngẫu nhiên 1 chương.
const lc = (x) => String(x || '').toLowerCase()
function chapterScore(c, text) {
  let sc = 0
  for (const line of c.terms.trim().split('\n')) {
    const [en, vi] = line.split('|')
    if (en && en.length > 3 && text.includes(lc(en))) sc += 3
    const viKey = lc(vi).split(/[(,–-]/)[0].trim()
    if (viKey.length > 4 && text.includes(viKey)) sc += 2
  }
  for (const w of lc(c.title).split(/[^a-z]+/)) if (w.length > 4 && text.includes(w)) sc += 2
  return sc
}
export function bookFacts(topic = '', { max = 7, fallback = true } = {}) {
  const text = lc(topic)
  const ranked = bookChapters.map((c) => [chapterScore(c, text), c]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0])
  let chs = ranked.slice(0, 2).map(([, c]) => c)
  if (!chs.length) { if (!fallback) return ''; chs = [bookChapters[Math.floor(Math.random() * bookChapters.length)]] }
  const facts = chs.flatMap((c) => c.points.map((p) => `- (Ch.${c.ch} ${c.title}, sec. ${p.src}) ${p.en}`)).slice(0, max)
  return `Ground the technical content in these facts from the learner's own textbook (H. Xiao, Introduction to Semiconductor Manufacturing Technology, 2nd ed.). Build the lesson around one or more of them when relevant, never contradict them, and do not invent numbers that are not given here:\n${facts.join('\n')}`
}
