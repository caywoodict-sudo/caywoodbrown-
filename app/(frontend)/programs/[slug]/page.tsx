import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, Heart, Users } from "lucide-react"
import HeroFoliage from "@/components/hero-foliage"
import { getProgramBySlug, mediaUrl } from "@/lib/cms"

// Programmes created in the CMS. The hand-built programme pages next to this
// folder (computer-appreciation, music-training, ...) take precedence over it.

type Props = { params: Promise<{ slug: string }> }

const STATUS_LABELS: Record<string, string> = {
  active: "Enrollment Open",
  upcoming: "Upcoming Cohort",
  "in-progress": "In Progress",
  archived: "Completed",
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const program = await getProgramBySlug(slug)
  if (!program) return { title: "Programme not found" }
  return { title: program.title, description: program.summary }
}

export default async function CmsProgramPage({ params }: Props) {
  const { slug } = await params
  const program = await getProgramBySlug(slug)
  if (!program) notFound()

  const image = mediaUrl(program.heroImage)
  const highlights = (program.highlights ?? []).map((h) => h.text).filter(Boolean)
  const modules = program.modules ?? []

  return (
    <div className="home-page min-h-screen">
      <section className="relative overflow-hidden bg-[#12291b] px-6 pb-20 pt-36 text-[#f7f2e7] sm:px-8 sm:pb-28">
        <HeroFoliage />
        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="home-label text-[#c7ed9f] mb-4">
            {program.pillarLabel || "Programme"} · {STATUS_LABELS[program.status ?? "active"] ?? "Programme"}
          </p>
          <h1 className="max-w-4xl font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.1] tracking-tight">
            {program.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f7f2e7]/85">{program.summary}</p>
          {program.partner && (
            <p className="mt-4 text-sm text-[#c7ed9f]">In partnership with {program.partner}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/donate"
              className="home-button inline-flex items-center gap-2 bg-[#f6ce40] text-[#142118] hover:bg-[#e5bf32] border-[#f6ce40]"
            >
              <Heart className="h-4 w-4 fill-[#db1c55] text-[#db1c55]" />
              <span>Sponsor a Trainee</span>
            </Link>
            <Link
              href="/volunteer"
              className="home-button-outline inline-flex items-center gap-2 text-[#faf7f0] border-white/40 hover:bg-white/10"
            >
              <Users className="h-4 w-4 text-[#c7ed9f]" />
              <span>Volunteer With Us</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#faf7f0]">
        <div className="home-shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            {image && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#173421]">
                <Image src={image} alt={program.title} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
              </div>
            )}

            {modules.length > 0 && (
              <div className="space-y-4">
                <h2 className="home-heading">Curriculum</h2>
                <ol className="space-y-4">
                  {modules.map((mod) => (
                    <li key={mod.id ?? mod.title} className="rounded-2xl bg-white border border-[#00521a]/15 p-6 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#df6827]">
                        {mod.moduleNumber}
                        {mod.duration ? ` · ${mod.duration}` : ""}
                      </p>
                      <h3 className="font-serif text-xl text-[#173421]">{mod.title}</h3>
                      <p className="text-sm text-[#173421]/80 leading-relaxed">{mod.description}</p>
                      {(mod.learningOutcomes ?? []).length > 0 && (
                        <ul className="pt-2 space-y-1.5 text-sm text-[#173421]/85">
                          {(mod.learningOutcomes ?? []).map((o, i) =>
                            o.outcome ? (
                              <li key={o.id ?? i} className="flex gap-2">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00521a]" />
                                <span>{o.outcome}</span>
                              </li>
                            ) : null
                          )}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            {highlights.length > 0 && (
              <div className="rounded-3xl bg-white border border-[#00521a]/15 p-7 space-y-3">
                <h2 className="font-serif text-2xl text-[#173421]">Highlights</h2>
                <ul className="space-y-2 text-sm text-[#173421]/85">
                  {highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00521a]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="rounded-3xl bg-[#173421] text-[#faf7f0] p-7 space-y-3">
              <h2 className="font-serif text-2xl">Get involved</h2>
              <p className="text-sm text-[#faf7f0]/80">
                Apply for the next cohort, mentor participants, or sponsor a trainee.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-[#f6ce40] hover:underline">
                <span>Contact the programme team</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
