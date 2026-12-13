import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { RichText } from "@payloadcms/richtext-lexical/react"
import { ArrowLeft } from "lucide-react"
import HeroFoliage from "@/components/hero-foliage"
import CommentForm from "@/components/comment-form"
import { getPostWithComments } from "@/lib/cms"

type Props = { params: Promise<{ slug: string }> }

const formatDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await getPostWithComments(slug)
  if (!data) return { title: "Article not found" }
  return {
    title: data.post.title,
    description: data.post.excerpt,
    openGraph: data.image ? { images: [data.image] } : undefined,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const data = await getPostWithComments(slug)
  if (!data) notFound()
  const { post, image, categoryLabel, authorName, comments } = data

  return (
    <div className="home-page min-h-screen">
      <section className="relative overflow-hidden bg-[#12291b] px-6 pb-16 pt-36 text-[#f7f2e7] sm:px-8 sm:pb-24">
        <HeroFoliage />
        <div className="relative z-10 mx-auto max-w-3xl">
          <Link href="/blog" className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c7ed9f] hover:text-[#f6ce40]">
            <ArrowLeft className="h-4 w-4" />
            <span>All news &amp; stories</span>
          </Link>
          <p className="home-label text-[#c7ed9f] mb-3">
            {categoryLabel}
            {post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : ""}
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.12] tracking-tight">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[#f7f2e7]/85">{post.excerpt}</p>
          {authorName && <p className="mt-4 text-sm text-[#c7ed9f]">By {authorName}</p>}
        </div>
      </section>

      <article className="bg-[#faf7f0] py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 space-y-10">
          {image && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-[#173421]">
              <Image src={image} alt="" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
            </div>
          )}
          {post.content && (
            <div className="rich-text">
              <RichText data={post.content} />
            </div>
          )}
        </div>
      </article>

      {(post.allowComments !== false || comments.length > 0) && (
        <section className="border-t border-[#00521a]/10 bg-white py-14" aria-labelledby="comments-heading">
          <div className="mx-auto max-w-3xl px-6 sm:px-8 space-y-8">
            <h2 id="comments-heading" className="font-serif text-2xl text-[#173421]">
              Comments {comments.length > 0 && <span className="text-[#173421]/50">({comments.length})</span>}
            </h2>
            {comments.length > 0 && (
              <ul className="space-y-5">
                {comments.map((c) => (
                  <li key={c.id} className="rounded-2xl border border-[#00521a]/10 bg-[#faf7f0] p-5 space-y-2">
                    <p className="text-sm font-bold text-[#173421]">
                      {c.authorName} <span className="font-normal text-[#173421]/50">· {formatDate(c.createdAt)}</span>
                    </p>
                    <p className="text-sm leading-relaxed text-[#173421]/85 whitespace-pre-line">{c.content}</p>
                    {c.adminResponse && (
                      <div className="mt-3 rounded-xl border-l-4 border-[#00521a] bg-white p-4 text-sm">
                        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#00521a]">Foundation response</p>
                        <p className="text-[#173421]/85 whitespace-pre-line">{c.adminResponse}</p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {post.allowComments !== false && <CommentForm relationType="posts" relationId={post.id} />}
          </div>
        </section>
      )}
    </div>
  )
}
