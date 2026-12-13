import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import HeroNarrative from "@/components/hero-narrative"
import ThematicPillars from "@/components/thematic-pillars"
import FeaturedEvents from "@/components/featured-events"
import PartnersMarquee from "@/components/partners-marquee"
import CopyAccountButton from "@/components/copy-account-button"
import { getHomeTestimonials, getSiteSettings } from "@/lib/cms"

export default async function Home() {
  const [settings, testimonials] = await Promise.all([getSiteSettings(), getHomeTestimonials()])
  const featuredStory = testimonials.find((t) => t.isFeaturedStory)
  const storyCards = testimonials.filter((t) => t !== featuredStory).slice(0, 6)
  return (
    <div className="home-page">
      <HeroNarrative />

      {/* ─── IMPACT STATISTICS (FROM OFFICIAL DATABASE) ─── */}
      <section className="bg-[#173421] text-[#faf7f0] py-14 px-6 border-y border-[#c7ed9f]/20" aria-label="Key Impact Statistics">
        <div className="home-shell">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f6ce40] block">15,000+</span>
              <p className="text-xs sm:text-sm uppercase tracking-wider text-[#c7ed9f]/90 font-medium">People Helped</p>
            </div>
            <div className="space-y-1">
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f6ce40] block">48</span>
              <p className="text-xs sm:text-sm uppercase tracking-wider text-[#c7ed9f]/90 font-medium">Communities Served</p>
            </div>
            <div className="space-y-1">
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f6ce40] block">19+</span>
              <p className="text-xs sm:text-sm uppercase tracking-wider text-[#c7ed9f]/90 font-medium">Years of Service (Since 2006)</p>
            </div>
            <div className="space-y-1">
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f6ce40] block">3,000+</span>
              <p className="text-xs sm:text-sm uppercase tracking-wider text-[#c7ed9f]/90 font-medium">Students Certified</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── THEMATIC PILLARS ─── */}
      <ThematicPillars />

      {/* ─── FEATURED PARTNERSHIP: GOOGLE DIGITAL SKILLS ─── */}
      <section className="home-section learning-section" aria-labelledby="learning-title">
        <div className="home-shell learning-layout">
          <figure className="learning-photo">
            <Image
              src="/images/programs/google-training.png"
              alt="Participants at the Google digital skills programme in Port Harcourt"
              fill
              className="object-cover"
              sizes="(max-width: 760px) 100vw, 45vw"
            />
          </figure>
          <div className="learning-copy">
            <p className="home-label">Featured Strategic Partnership</p>
            <h2 id="learning-title" className="home-heading">
              Google Digital Skills<br />for Africa
            </h2>
            <p className="home-copy">
              In our commitment to equipping young people with future-forward skills, we proudly partner with Google to deliver comprehensive digital skills training to students in underserved communities across Rivers State. This flagship initiative bridges the digital divide and empowers youth with the technical know-how and confidence needed to thrive in today’s competitive economy.
            </p>
            <ul className="learning-topics" aria-label="Training topics">
              <li>Coding Fundamentals</li>
              <li>Digital Marketing</li>
              <li>Career Certification</li>
              <li>Industry Mentorship</li>
            </ul>
            <p className="text-xs text-[#173421]/75 italic mb-4">
              Over 200+ young people have completed this flagship cohort, securing meaningful jobs, freelance roles, or launching entrepreneurial ventures.
            </p>
            <Link href="/programs/google-training" className="home-link">
              Explore the Google partnership <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FEATURED EVENTS & OUTREACHES ─── */}
      <FeaturedEvents />

      {/* ─── STORIES OF IMPACT (AUTHENTIC DATABASE TESTIMONIALS) ─── */}
      <section className="home-section voice-section" aria-labelledby="testimonials-heading">
        <div className="home-shell space-y-12">
          <div className="max-w-2xl">
            <p className="home-label">Real People · Meaningful Change</p>
            <h2 id="testimonials-heading" className="home-heading text-[#173421]">
              Stories of Transformation
            </h2>
            <p className="home-copy mt-2">
              Every program we run leaves behind a trail of transformation. Hear beneficiaries and alumni share firsthand how the Caywood Brown Foundation has restored hope and opened doors.
            </p>
          </div>

          {/* Featured Long-Form Impact Story (CMS: Beneficiary Testimonials) */}
          {featuredStory && (
            <div className="rounded-3xl bg-white p-8 sm:p-10 border border-[#00521a]/15 shadow-sm space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#df6827] block">
                Featured Story · {featuredStory.programLabel}
              </span>
              {featuredStory.headline && (
                <h3 className="font-serif text-2xl sm:text-3xl text-[#173421] font-bold leading-tight">
                  &ldquo;{featuredStory.headline}&rdquo;
                </h3>
              )}
              <blockquote className="text-base sm:text-lg text-[#173421]/85 leading-relaxed italic">
                &ldquo;{featuredStory.quote}&rdquo;
              </blockquote>
              <p className="text-sm font-semibold text-[#00521a] pt-2 border-t border-[#00521a]/10">
                <cite className="not-italic">— {featuredStory.personName}, {featuredStory.roleOrProgram}</cite>
              </p>
            </div>
          )}

          {/* Beneficiary cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {storyCards.map((story, idx) => {
              const accent = idx % 2 === 0 ? "#00521a" : "#df6827"
              const initials = story.personName
                .replace(/[^A-Za-z ]/g, "")
                .split(" ")
                .filter(Boolean)
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()
              return (
                <div
                  key={`${story.personName}-${idx}`}
                  className="p-6 rounded-2xl bg-[#faf7f0] border border-[#00521a]/10 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                      {story.programLabel}
                    </span>
                    <blockquote className="text-sm text-[#173421]/85 italic leading-relaxed">
                      &ldquo;{story.quote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="pt-3 border-t border-[#00521a]/10 text-xs flex items-center gap-3">
                    {story.photo ? (
                      <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 bg-[#00521a]/10">
                        <Image src={story.photo} alt={story.personName} fill sizes="36px" className="object-cover" />
                      </div>
                    ) : (
                      <div
                        className="w-9 h-9 rounded-full text-white flex items-center justify-center font-bold text-xs shrink-0"
                        style={{ backgroundColor: accent }}
                      >
                        {initials}
                      </div>
                    )}
                    <div>
                      <cite className="text-[#173421] block font-bold not-italic">{story.personName}</cite>
                      <span className="text-[#173421]/60">{story.roleOrProgram}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── GIVING SECTION (POSITIONED AFTER IMPACT & OUTREACH) ─── */}
      <section className="home-section giving-section" aria-labelledby="giving-title">
        <div className="home-shell giving-layout">
          <div>
            <span className="home-label text-[#00521a]">Support Our Mission</span>
            <h2 id="giving-title" className="home-heading mt-2">
              A little support.<br />A world of possibility.
            </h2>
            <p className="home-copy">
              Help a young person learn a skill, find their confidence, and take the next step. Every donation directly funds tuition-free computing labs, music equipment, clinical recovery therapy, and childhood immunization drives.
            </p>
            <div className="home-actions mt-6">
              <Link className="home-button home-button-flame" href="/donate#donate-now">Make a donation</Link>
              <Link className="home-button home-button-outline" href="/donate#monthly-giving">
                Monthly giving <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="giving-purpose">
            <p className="home-label">Your support directly funds</p>
            {[
              "Tuition-free computer lab workstations & software",
              "Studio music equipment and masterclass instructors",
              "Substance addiction counseling & psychosocial therapy",
              "Childhood immunization supplies & community health road shows",
            ].map((item, index) => (
              <div className="giving-item" key={item}>
                <span>{`0${index + 1}`}</span>
                <p>{item}</p>
              </div>
            ))}
            <div className="pt-4 mt-6">
              <div className="p-4 rounded-xl bg-white border border-[#00521a]/15 shadow-sm flex items-center justify-between">
                <div className="text-sm">
                  <span className="font-bold block text-[#00521a] mb-1">Direct Bank Transfer</span>
                  <div className="text-[#173421]">
                    <span className="block text-sm">{settings.bankName} · <strong className="font-mono text-base">{settings.accountNumber}</strong></span>
                    <span className="text-xs text-[#173421]/70">{settings.accountName}</span>
                  </div>
                </div>
                <CopyAccountButton accountNumber={settings.accountNumber} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ROOTED IN COMMUNITY & MARQUEE ─── */}
      <section className="home-section community-section" aria-labelledby="community-title">
        <div className="home-shell community-layout">
          <div>
            <p className="home-label">Rooted in Community</p>
            <h2 id="community-title" className="home-heading">
              Here for the<br />Niger Delta.
            </h2>
          </div>
          <div>
            <p className="home-copy">
              From our headquarters and laboratories at Close B, 1 IPIC Estate, off Akpajo Elelenwo, Port Harcourt, and our Abuja liaison office, our work reaches young people, schools, and families across Rivers State and neighbouring communities.
            </p>
            <Link href="/about" className="home-link">
              Get to know the foundation <ArrowRight size={19} />
            </Link>
          </div>
        </div>
        <PartnersMarquee />
      </section>

      {/* ─── CLOSING PATHWAYS ─── */}
      <section className="home-section closing-section" aria-labelledby="closing-title">
        <div className="home-shell">
          <div className="closing-heading">
            <h2 id="closing-title" className="home-heading">
              Be part of<br />what comes next.
            </h2>
            <p className="home-copy">
              A skill shared. A gift given. A life transformed.<br />There’s an important place for you in this work.
            </p>
          </div>
          <div className="closing-links">
            {[
              { title: "Give a young person a chance", detail: "Support our programmes", href: "/donate" },
              { title: "Share your time and skills", detail: "Volunteer with us", href: "/volunteer" },
              { title: "Explore institutional partnership", detail: "Partner with us", href: "/partner" },
              { title: "Reach out to our secretariat", detail: "Get in touch", href: "/contact" },
            ].map((item) => (
              <Link href={item.href} key={item.href}>
                <span className="home-label">{item.detail}</span>
                <span className="closing-link-title flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowRight size={16} className="shrink-0 ml-2" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
