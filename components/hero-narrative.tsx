import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, Sparkles, HeartPulse, CheckCircle2 } from "lucide-react"
import HeroFoliage from "@/components/hero-foliage"

export default function HeroNarrative() {
  return (
    <div className="overflow-hidden">
      {/* ─── EDITORIAL SPLIT HERO (FARM AFRICA STYLE) ─── */}
      <section className="opening-hero relative flex min-h-[92svh] items-center justify-center bg-[#12291b] px-5 sm:px-8 pb-16 pt-28 sm:pt-32 text-[#f7f2e7]">
        <HeroFoliage />
        
        <div className="relative z-10 mx-auto max-w-7xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c7ed9f]/15 border border-[#c7ed9f]/30 text-[#c7ed9f] text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Preparing Leaders of Tomorrow · Est. 2006</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#f7f2e7] leading-[1.08]">
                Empowering Communities. <br className="hidden sm:block" />
                <span className="text-[#f6ce40]">Building Futures.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[#f7f2e7]/85 leading-relaxed font-sans mx-auto lg:mx-0">
                At Caywood Brown Foundation (CBF), we improve lives and promote sustainable community development through impactful interventions in healthcare, education, agriculture, entrepreneurship, and social empowerment — building healthy, empowered, educated, and economically productive communities across Nigeria.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href="/donate"
                  className="inline-flex items-center justify-center gap-2 bg-[#f6ce40] hover:bg-[#e5bf32] text-[#142118] px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg transition-transform active:scale-95"
                >
                  <span>Donate Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/volunteer"
                  className="inline-flex items-center justify-center gap-2 bg-[#df6827] hover:bg-[#c9591c] text-white px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg transition-transform active:scale-95"
                >
                  <span>Volunteer With Us</span>
                </Link>
                <Link
                  href="/partner"
                  className="inline-flex items-center justify-center gap-2 border border-white/35 hover:border-white text-[#f7f2e7] hover:bg-white/10 px-6 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>

              {/* Trust Metrics Pill Strip */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-[#c7ed9f]/90">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#f6ce40]" />
                  <span>Certified Non-Profit · RC: 0022482</span>
                </span>
                <span className="hidden sm:inline text-white/30" aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#f6ce40]" />
                  <span>19+ Years of Active Service</span>
                </span>
              </div>
            </div>

            {/* Right Visual Column: Organic Arched Photo with Floating Impact Badge */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                {/* Ambient Glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#00521a] to-[#f6ce40]/20 rounded-[3rem] blur-2xl opacity-60 -z-10" />

                {/* Organic Curved Photo Frame (Farm Africa signature style) */}
                <div className="relative aspect-[4/5] w-full rounded-3xl lg:rounded-tr-[5rem] lg:rounded-bl-[5rem] overflow-hidden shadow-2xl border-2 border-white/20 bg-[#0a180f]">
                  <Image
                    src="/images/gallery/workshop-2.jpg"
                    alt="Caywood Brown Foundation community healthcare and immunization outreach empowering mothers and children"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                {/* Floating Live Impact Badge */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-[#173421]/95 backdrop-blur-md border border-[#c7ed9f]/30 p-4 sm:p-4.5 rounded-2xl shadow-2xl max-w-[280px] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#f6ce40] text-[#142118] flex items-center justify-center shrink-0 shadow-md">
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-serif text-lg font-bold text-[#faf7f0] block leading-tight">15,000+ Reached</span>
                    <span className="text-[11px] text-[#c7ed9f] block leading-snug">Across 48 communities in Rivers &amp; Abuja</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <a
          href="#our-origins"
          className="absolute bottom-4 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f7f2e7]/70 hover:text-[#f6ce40] transition-colors"
        >
          <span>Our Story &amp; Founder</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </section>

      <section id="our-origins" className="founder-section relative isolate overflow-hidden bg-[#fbf8f2] text-[#173421]">
        <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-14 w-full fill-[#12291b] sm:h-20">
          <path d="M0 0H1440V24C1120 4 956 84 704 58 404 27 214 105 0 59V0Z" />
        </svg>
        <div className="home-shell founder-layout">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00521a]">How We Started</p>
            <h2 className="home-heading founder-heading">
              A living legacy of <span className="text-[#df6827]">service &amp; compassion.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#173421]/90 sm:text-lg">
              The Caywood Brown Foundation was established in 2006 by Dr. Ipalibo Harry Banigo in honor of her late father, Caywood Brown, whose life of compassion, discipline, and community service continues to guide every initiative we undertake. What began as small volunteer-led community tutoring and medical outreaches in Port Harcourt has grown into an enduring institutional force, empowering over 15,000 individuals across 48 communities.
            </p>
            
            <div className="mt-6 rounded-2xl bg-white/85 p-6 border border-[#00521a]/15 backdrop-blur-sm space-y-4 shadow-sm">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#00521a] block mb-1">Our Vision</span>
                <p className="text-sm font-medium text-[#173421] leading-relaxed">
                  To Build Healthy, Empowered, Educated And Economically Productive Communities Where Individuals Can Achieve Their Full Potential.
                </p>
              </div>
              <div className="pt-3 border-t border-[#00521a]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#df6827] block mb-1">Our Mission</span>
                <p className="text-sm text-[#173421]/85 leading-relaxed">
                  To improve lives &amp; promote sustainable community development through impactful interventions in healthcare, education, agriculture, entrepreneurship &amp; social empowerment.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/about" className="home-button">
                Read our full history <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about/founders-message" className="home-button home-button-outline">
                Founder&apos;s Message <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <figure className="founder-figure">
            <div className="founder-portrait relative aspect-[3/4] overflow-hidden bg-[#006f62]">
              <Image
                src="/images/about/senator-scaled.jpg"
                alt="Senator Dr. Ipalibo Harry Banigo, founder of Caywood Brown Foundation"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 1024px) min(100vw - 48px, 430px), 430px"
              />
            </div>
            <figcaption className="mt-4 text-center text-sm font-medium text-[#173421]">
              Senator Dr. Ipalibo Harry Banigo · Founder
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  )
}
