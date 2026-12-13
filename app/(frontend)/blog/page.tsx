import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowRight } from "lucide-react"
import HeroFoliage from "@/components/hero-foliage"
import { getPublishedPosts } from "@/lib/cms"

export const metadata: Metadata = {
  title: "News & Stories",
  description: "Field stories, press releases and cohort graduations from the Caywood Brown Foundation.",
}

const formatDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts()
  // Until the first article is published, news lives on the events page.
  if (posts.length === 0) redirect("/events")

  return (
    <div className="home-page min-h-screen">
      <section className="relative overflow-hidden bg-[#12291b] px-6 pb-20 pt-36 text-[#f7f2e7] sm:px-8 sm:pb-28">
        <HeroFoliage />
        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="home-label text-[#c7ed9f] mb-4">News &amp; Stories</p>
          <h1 className="max-w-3xl font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-[1.1] tracking-tight">
            Updates from the field.
          </h1>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#faf7f0]">
        <div className="home-shell grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#00521a]/15 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              {post.image && (
                <div className="relative aspect-[16/10] overflow-hidden bg-[#173421]">
                  <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-3 p-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#df6827]">
                  {post.categoryLabel}
                  {post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : ""}
                </p>
                <h2 className="font-serif text-2xl leading-snug text-[#173421]">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#00521a]">
                    {post.title}
                  </Link>
                </h2>
                <p className="flex-1 text-sm leading-relaxed text-[#173421]/80">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00521a] hover:text-[#df6827]">
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
