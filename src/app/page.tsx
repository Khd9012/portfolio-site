import { portfolioEntries, skillGroups, timeline } from "@/lib/portfolio-data";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function Home() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <main className="grain min-h-screen">
      <section className="relative overflow-hidden px-6 pb-20 pt-8 md:px-10 lg:px-14">
        <div className="mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-between">
          <header className="fade-up flex items-center justify-between border-b border-[var(--line)] py-5 text-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-3 w-3 rounded-full bg-[var(--accent)]" />
              <span className="font-medium tracking-[0.24em] uppercase">
                Archive Folio
              </span>
            </div>
            <nav className="hidden gap-6 text-[var(--ink-soft)] md:flex">
              <a href="#work">Work</a>
              <a href="#profile">Profile</a>
              <a href="#contact">Contact</a>
            </nav>
          </header>

          <div className="grid flex-1 items-end gap-10 py-12 lg:grid-cols-[1.25fr_0.9fr] lg:py-16">
            <div className="max-w-4xl">
              <p className="eyebrow fade-up text-xs">Selected works, notes, and history</p>
              <h1 className="display fade-up fade-up-delay mt-6 max-w-4xl text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
                작업을 흩어두지 않고
                <br />
                하나의 아카이브로 정리하는
                <br />
                포트폴리오 사이트
              </h1>
              <p className="muted fade-up fade-up-delay-2 mt-8 max-w-xl text-base leading-7 sm:text-lg">
                Next.js로 만든 개인 포트폴리오 베이스입니다. 지금은 샘플 데이터로
                구성되어 있고, 이후 Supabase를 붙이면 프로젝트 추가, 수정, 공개
                상태 관리까지 바로 확장할 수 있습니다.
              </p>

              <div className="fade-up fade-up-delay-2 mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--paper)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  작업 보기
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium backdrop-blur transition-colors duration-200 hover:border-[var(--accent)]"
                >
                  Supabase 연결 준비
                </a>
              </div>
            </div>

            <div className="accent-ring fade-up fade-up-delay-2 rounded-[2rem] border border-white/40 bg-[rgba(255,248,240,0.66)] p-6 backdrop-blur-sm sm:p-8">
              <p className="eyebrow text-xs">Build snapshot</p>
              <div className="mt-8 space-y-6">
                <div>
                  <p className="text-sm text-[var(--ink-soft)]">Stack</p>
                  <p className="mt-2 text-2xl font-semibold">Next.js + Tailwind + Supabase</p>
                </div>
                <div className="section-divider pt-6">
                  <p className="text-sm text-[var(--ink-soft)]">Current mode</p>
                  <p className="mt-2 text-lg font-medium">
                    {supabaseReady ? "Supabase keys detected" : "Sample data mode"}
                  </p>
                </div>
                <div className="section-divider grid gap-4 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-3xl font-semibold">3</p>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">featured works</p>
                  </div>
                  <div>
                    <p className="text-3xl font-semibold">4</p>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">skill groups</p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-[var(--ink-soft)]">
                  포트폴리오 본문과 메타데이터를 DB에 저장하고, 관리자 화면을 추가하면
                  바로 운영 가능한 구조입니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section-divider px-6 py-20 md:px-10 lg:px-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-xs">Featured archive</p>
              <h2 className="display mt-4 text-4xl tracking-[-0.04em] sm:text-5xl">
                대표 작업을
                <br />
                한눈에 읽히게
              </h2>
              <p className="muted mt-5 max-w-sm leading-7">
                처음에는 정적인 섹션으로 시작해도 좋고, 이후 Supabase에서
                프로젝트를 불러오도록 바꾸면 운영형 포트폴리오가 됩니다.
              </p>
            </div>

            <div className="space-y-8">
              {portfolioEntries.map((entry, index) => (
                <article
                  key={entry.title}
                  className="grid gap-5 border-t border-[var(--line)] pt-6 sm:grid-cols-[90px_1fr]"
                >
                  <p className="text-sm text-[var(--ink-soft)]">
                    0{index + 1}
                  </p>
                  <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-[var(--accent)]">
                        {entry.category}
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold">{entry.title}</h3>
                      <p className="muted mt-3 max-w-xl leading-7">{entry.description}</p>
                    </div>
                    <div className="rounded-[1.75rem] border border-[var(--line)] bg-white/50 p-5">
                      <p className="text-sm text-[var(--ink-soft)]">Highlights</p>
                      <ul className="mt-3 space-y-2 text-sm leading-6">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="profile" className="section-divider px-6 py-20 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow text-xs">Profile system</p>
            <h2 className="display mt-4 text-4xl tracking-[-0.04em] sm:text-5xl">
              경력과 기술도
              <br />
              같은 톤으로 정리
            </h2>
          </div>

          <div className="grid gap-12">
            <div className="grid gap-6 md:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.title} className="border-t border-[var(--line)] pt-5">
                  <p className="text-sm uppercase tracking-[0.22em] text-[var(--accent)]">
                    {group.title}
                  </p>
                  <p className="muted mt-3 leading-7">{group.items.join(", ")}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-5">
              {timeline.map((item) => (
                <div
                  key={`${item.period}-${item.title}`}
                  className="grid gap-3 border-t border-[var(--line)] pt-5 md:grid-cols-[140px_1fr]"
                >
                  <p className="text-sm text-[var(--ink-soft)]">{item.period}</p>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="muted mt-2 leading-7">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-divider px-6 py-20 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2.4rem] border border-[var(--line)] bg-[rgba(255,251,247,0.75)] p-8 sm:p-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="eyebrow text-xs">Next step</p>
            <h2 className="display mt-4 text-4xl tracking-[-0.04em] sm:text-5xl">
              다음 단계는
              <br />
              Supabase 연결입니다
            </h2>
            <p className="muted mt-5 max-w-xl leading-7">
              `NEXT_PUBLIC_SUPABASE_URL`과 `NEXT_PUBLIC_SUPABASE_ANON_KEY`만
              넣으면 클라이언트 연결이 가능합니다. 이후 프로젝트 테이블, 로그인,
              관리자 작성 화면 순서로 확장하면 됩니다.
            </p>
          </div>

          <div className="rounded-[1.8rem] bg-[var(--ink)] p-6 text-[var(--paper)]">
            <p className="text-sm uppercase tracking-[0.22em] text-white/60">
              Ready checklist
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-white/84">
              <li>Supabase 프로젝트 생성</li>
              <li>.env.local에 URL과 anon key 입력</li>
              <li>portfolio_items 테이블 생성</li>
              <li>관리자 로그인 여부 결정</li>
              <li>목록/상세/작성 화면 연결</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
