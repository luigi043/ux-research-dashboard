import { Heatmap } from "@/components/Heatmap";
import { activeSession, project, sessions } from "@/lib/research-data";

const completionTone = {
  completed: "bg-emerald-50 text-emerald-700",
  partial: "bg-amber-50 text-amber-700",
  failed: "bg-rose-50 text-rose-700",
};

export default function Page() {
  return (
    <main className="min-h-screen px-5 py-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-5">
        <header className="flex flex-col gap-4 rounded-lg border border-line bg-panel p-5 shadow-soft lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-normal">{project.name}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{project.description}</p>
          </div>
          <div className="rounded-md border border-line bg-canvas px-4 py-3 text-sm">
            <span className="block text-muted">Owner</span>
            <strong>{project.owner}</strong>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <MetricCard label="Sessions" value={project.sessions} detail="3 reviewed in demo" />
          <MetricCard label="Completion" value={`${project.completionRate}%`} detail="Across active tasks" />
          <MetricCard label="Top pain point" value={project.topPainPoint} detail="Repeated in 2 sessions" />
        </section>

        <section className="grid gap-5 lg:grid-cols-[360px_1fr]">
          <aside className="rounded-lg border border-line bg-panel p-4 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold">Sessions</h2>
              <span className="text-xs uppercase text-muted">{sessions.length} total</span>
            </div>
            <div className="grid gap-3">
              {sessions.map((session) => (
                <article
                  className={`rounded-md border p-3 ${
                    session.id === activeSession.id ? "border-accent bg-blue-50" : "border-line bg-white"
                  }`}
                  key={session.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-medium">{session.participant}</h3>
                      <p className="mt-1 text-xs leading-5 text-muted">{session.task}</p>
                    </div>
                    <span className={`rounded-full px-2 py-1 text-xs ${completionTone[session.completion]}`}>
                      {session.completion}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted">
                    <span>{session.segment}</span>
                    <span>{session.duration}</span>
                  </div>
                </article>
              ))}
            </div>
          </aside>

          <div className="grid gap-5">
            <section className="rounded-lg border border-line bg-panel p-5 shadow-soft">
              <div className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{activeSession.participant}</h2>
                  <p className="text-sm text-muted">
                    {activeSession.task} · {activeSession.recordedAt} · {activeSession.duration}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-accent">
                  Usability score {activeSession.insight.score}
                </span>
              </div>
              <Heatmap points={activeSession.clicks} />
            </section>

            <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
              <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
                <h2 className="text-base font-semibold">Annotation Timeline</h2>
                <div className="mt-4 grid gap-3">
                  {activeSession.annotations.map((annotation) => (
                    <div className="grid grid-cols-[64px_1fr] gap-3 rounded-md border border-line bg-white p-3" key={annotation.id}>
                      <span className="text-sm font-semibold text-accent">{annotation.timestamp}</span>
                      <div>
                        <span className="rounded-full bg-canvas px-2 py-1 text-xs uppercase text-muted">
                          {annotation.tag}
                        </span>
                        <p className="mt-2 text-sm leading-6">{annotation.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
                <h2 className="text-base font-semibold">Mock AI Insight</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{activeSession.insight.summary}</p>
                <InsightList title="Pain points" items={activeSession.insight.painPoints} tone="text-coral" />
                <InsightList title="Positive moments" items={activeSession.insight.positives} tone="text-mint" />
              </article>
            </section>
          </div>
        </section>
      </section>
    </main>
  );
}

function MetricCard({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return (
    <article className="rounded-lg border border-line bg-panel p-5 shadow-soft">
      <span className="text-sm text-muted">{label}</span>
      <strong className="mt-2 block text-2xl font-semibold">{value}</strong>
      <p className="mt-2 text-sm text-muted">{detail}</p>
    </article>
  );
}

function InsightList({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return (
    <div className="mt-5">
      <h3 className={`text-sm font-semibold ${tone}`}>{title}</h3>
      <ul className="mt-2 grid gap-2">
        {items.map((item) => (
          <li className="rounded-md bg-canvas px-3 py-2 text-sm leading-5" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
