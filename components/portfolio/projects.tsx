import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    name: '파일 개인정보 위험 점검 대시보드',
    summary: '업로드한 파일 내 개인정보를 탐색하고 위험 요소를 경고하는 웹 서비스',
    role: '백엔드 구현',
    tags: ['Java', 'HTML'],
    href: 'https://github.com/youngown06/pii-detection-system',
  },
  {
    name: '인공지능 활용 안드로이드 악성 앱 탐지',
    summary: '안드로이드 앱 권한 셋(Permission Set) 데이터를 분석해 악성 앱을 판별하는 머신러닝 모델',
    role: '데이터 분석 및 모델 구현',
    tags: ['Python', 'scikit-learn'],
    href: undefined,
  },
]

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.name}
            className="flex flex-col rounded-xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-brand">{p.role}</p>
            <h3 className="mt-3 text-xl font-bold leading-snug text-balance">{p.name}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-md bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
                  {t}
                </li>
              ))}
            </ul>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1 self-start text-sm font-medium text-ink hover:text-brand"
              >
                GitHub →
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
