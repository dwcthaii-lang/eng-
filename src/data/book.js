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
