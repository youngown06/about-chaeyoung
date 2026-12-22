'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Check, Code2, Mail } from 'lucide-react'

const EMAIL = 'sallyycy0418@naver.com'
const btn =
  'inline-flex items-center gap-2 rounded-lg border border-line bg-white px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand'

export function Contact() {
  const [toast, setToast] = useState(false)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(false), 2200)
    return () => clearTimeout(t)
  }, [toast])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = EMAIL
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setToast(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
      <p className="mt-4 text-lg text-ink-muted">프로젝트 협업이나 스터디 등 편하게 연락해 주세요.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand/90"
        >
          <Mail className="size-4" />
          {EMAIL}
        </button>
        <a href="https://github.com/youngown06" target="_blank" rel="noopener noreferrer" className={btn}>
          <Code2 className="size-4" />
          GitHub
        </a>
        <a href="https://blog.naver.com/yooncy06" target="_blank" rel="noopener noreferrer" className={btn}>
          <BookOpen className="size-4" />
          Blog
        </a>
      </div>
      <div
        role="status"
        aria-live="polite"
        className={
          toast
            ? 'fixed bottom-8 left-1/2 z-50 flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-lg [animation:toast-in_0.25s_ease-out_forwards]'
            : 'sr-only'
        }
      >
        {toast && (
          <>
            <Check className="size-4" />
            복사되었습니다
          </>
        )}
      </div>
    </section>
  )
}
