import { Cpu, Database, Terminal } from 'lucide-react'

const groups = [
  {
    title: 'Security & System',
    icon: Terminal,
    items: [
      'Immunity Debugger',
      'Wireshark',
      '키로거 시뮬레이션 분석 (Python)',
      'Linux 셸 스크립팅',
      'VMware',
      'VirtualBox',
      'Docker',
    ],
  },
  {
    title: 'Languages & CS',
    icon: Cpu,
    items: ['Python', 'C++', 'C', 'Java', '자료구조', '컴퓨터구조', '암호학', '네트워크 기초'],
  },
  {
    title: 'Data & ML',
    icon: Database,
    items: ['scikit-learn', 'NumPy', 'Pandas'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="bg-surface py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight">Skills</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {groups.map(({ title, icon: Icon, items }) => (
            <div key={title} className="rounded-xl border border-line bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-bold">{title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="rounded-md bg-surface px-3 py-1.5 text-sm text-ink-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
