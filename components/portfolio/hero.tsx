import { ArrowRight, Code2, ShieldCheck } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-24 pt-20 md:pt-32">
      <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-brand">
        <ShieldCheck className="size-4" />
        서울여자대학교 지능정보보호학부 사이버보안전공 2학년
      </span>
      <h1 className="mt-8 max-w-4xl break-keep text-3xl font-bold leading-snug tracking-tight sm:text-4xl md:text-5xl md:leading-snug">
        맡은 바 최선을 다하며,
        <br className="hidden sm:block" /> 항상 노력하는 <span className="text-brand">윤채영</span>입니다.
      </h1>
      <p className="mt-6 max-w-2xl break-keep text-lg leading-relaxed text-ink-muted">
        보안 분석과 웹 개발 역량을 꾸준히 쌓아가고 있는 사이버보안전공 학생입니다.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand/90"
        >
          프로젝트 보기
          <ArrowRight className="size-4" />
        </a>
        <a
          href="https://github.com/youngown06"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
        >
          <Code2 className="size-4" />
          GitHub 방문
        </a>
      </div>
    </section>
  )
}
