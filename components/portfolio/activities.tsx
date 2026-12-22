const items = [
  { date: '2025.03 ~ 현재', title: '서울여자대학교 지능정보보호학부 학생회 활동' },
  { date: '2025.03 ~ 현재', title: '정보보호학과 소학회 SWLUG 활동' },
  { date: 'Ongoing', title: 'CTF·워게임 풀이 및 파이썬 알고리즘 문제 풀이' },
]

export function Activities() {
  return (
    <section id="activities" className="bg-surface py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight">Activities &amp; Experience</h2>
        <ol className="mt-10 border-l-2 border-line">
          {items.map((i) => (
            <li key={i.title} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[9px] top-1.5 size-4 rounded-full border-4 border-surface bg-brand" />
              <p className="font-mono text-sm font-medium text-brand">{i.date}</p>
              <p className="mt-1 text-lg font-medium">{i.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
