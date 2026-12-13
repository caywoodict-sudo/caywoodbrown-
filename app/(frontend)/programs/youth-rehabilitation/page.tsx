"use client"

import React from "react"
import Link from "next/link"
import HeroFoliage from "@/components/hero-foliage"
import {
  HeartHandshake,
  Shield,
  Users,
  Compass,
  Briefcase,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  PhoneCall,
  Activity,
  Heart
} from "lucide-react"
import BotanicalGraphic from "@/components/botanical-graphic"

export default function YouthRehabilitationPage() {
  const components = [
    {
      title: "Community-Based Outreach & Case Finding",
      icon: Users,
      badge: "Pillar 01",
      description: "Actively identifying and engaging at-risk youth through grassroots outreach efforts, in collaboration with local leaders, families, and community-based networks across vulnerable neighborhoods.",
      highlights: [
        "Street outreach and trust-building in at-risk communities",
        "Partnership with community elders and youth leaders",
        "Safe, non-judgmental initial assessment and referral",
        "Family counseling and home visitation support"
      ]
    },
    {
      title: "Counseling & Psychosocial Support",
      icon: HeartHandshake,
      badge: "Pillar 02",
      description: "Individual and group counseling sessions led by trained professionals to address trauma, mental health, and emotional resilience during the rehabilitation process.",
      highlights: [
        "One-on-one confidential trauma-informed therapy",
        "Structured peer support group recovery circles",
        "Cognitive Behavioral Therapy (CBT) techniques",
        "Emotional self-regulation and relapse prevention plans"
      ]
    },
    {
      title: "Substance Abuse Education & Behavioral Therapy",
      icon: Activity,
      badge: "Pillar 03",
      description: "Structured learning and therapy modules that help participants understand the biological and psychological nature of addiction, develop healthy coping strategies, and adopt lasting behavioral patterns.",
      highlights: [
        "Understanding triggers, brain chemistry, and addiction patterns",
        "Managing cravings and building personal resilience",
        "Developing positive routines and healthy physical lifestyle habits",
        "Peer accountability partnerships"
      ]
    },
    {
      title: "Life Skills & Values Reorientation",
      icon: Compass,
      badge: "Pillar 04",
      description: "Training in essential life skills such as communication, self-discipline, goal setting, and personal responsibility — helping participants rediscover self-worth, spiritual grounding, and clear direction.",
      highlights: [
        "Personal responsibility, integrity, and self-worth workshops",
        "Time management, financial literacy, and personal budgeting",
        "Conflict resolution and peaceful communication",
        "Long-term goal setting and action planning"
      ]
    },
    {
      title: "Vocational & Digital Skills Training",
      icon: Briefcase,
      badge: "Pillar 05",
      description: "Hands-on training in trades or digital tools to equip participants with income-generating skills and improve their employability post-rehabilitation, ensuring economic independence.",
      highlights: [
        "Direct transition into Computer Appreciation or Music training",
        "Hands-on technical and artisan trade apprenticeships",
        "Micro-business management and entrepreneurship fundamentals",
        "Financial independence mentoring to prevent economic relapse"
      ]
    },
    {
      title: "Post-Rehabilitation Mentorship & Reintegration",
      icon: Shield,
      badge: "Pillar 06",
      description: "Ongoing mentorship, community reintegration assistance, and follow-up support to ensure sustained recovery, personal development, and social acceptance back into society.",
      highlights: [
        "Dedicated mentor assigned for minimum 12 months follow-up",
        "Reintegration mediation with family and community members",
        "Alumni recovery network and regular reunion check-ins",
        "Emergency crisis support line and continuous monitoring"
      ]
    }
  ]

  return (
    <div className="home-page min-h-screen">
      {/* ─── 1. HERO SECTION (Farm Africa Forest Green #00521a) ─── */}
      <section className="relative overflow-hidden bg-[#12291b] px-6 pb-24 pt-36 text-[#f7f2e7] sm:px-8 sm:pb-32">
        <HeroFoliage />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="max-w-3xl space-y-6">
            <p className="home-label mb-4 inline-flex items-center gap-2 text-[#c7ed9f]">
              <Shield className="w-4 h-4 text-[#f6ce40]" />
              <span>Social Welfare &bull; Recovery &bull; Reintegration</span>
            </p>

            <h1 className="max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,4.2rem)] font-medium leading-[1.08] tracking-tight text-white">
              Youth Rehabilitation & <br />
              <span className="text-[#f6ce40]">Empowerment Program</span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-[#f7f2e7]/85">
              Restoring hope, rebuilding lives — empowering young people to rise above addiction and reclaim their future with purpose, dignity, and strength.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="#approach" className="home-button home-button-flame">Our Approach</Link>
              <Link href="/contact" className="home-button home-button-light-outline">Refer a Youth in Need</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. IMPACT BANNER ─── */}
      <section className="w-full bg-[#12291b] text-white py-12 border-b border-[#c7ed9f]/20">
        <div className="home-shell">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-[#f6ce40]">1,200+</div>
              <div className="text-xs uppercase tracking-widest text-[#c7ed9f] font-bold">Youths Supported</div>
              <p className="text-xs text-[#f7f2e7]/70">Addiction recovery & counseling</p>
            </div>
            <div className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-[#f6ce40]">80%+</div>
              <div className="text-xs uppercase tracking-widest text-[#c7ed9f] font-bold">Sustained Sobriety</div>
              <p className="text-xs text-[#f7f2e7]/70">With 12-month mentorship follow-up</p>
            </div>
            <div className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-[#f6ce40]">48+</div>
              <div className="text-xs uppercase tracking-widest text-[#c7ed9f] font-bold">Communities Reached</div>
              <p className="text-xs text-[#f7f2e7]/70">Across Rivers State & Niger Delta</p>
            </div>
            <div className="space-y-1">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-[#f6ce40]">100%</div>
              <div className="text-xs uppercase tracking-widest text-[#c7ed9f] font-bold">Compassionate & Free</div>
              <p className="text-xs text-[#f7f2e7]/70">Zero stigma, full dignity</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. ABOUT THE PROGRAM (Authentic DB text) ─── */}
      <section className="w-full py-20 bg-[#faf7f0]">
        <div className="home-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00521a] bg-[#c7ed9f]/60 px-4 py-1.5 rounded-full inline-block">
                SECOND CHANCES &bull; LASTING CHANGE
              </span>
              <h2 className="home-heading text-[#173421]">
                Guiding the Next Generation from Struggle to Strength
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-[#173421]/80 leading-relaxed">
                <p>
                  At <strong>Caywood Brown Foundation</strong>, we are passionate about giving young people a second chance — an opportunity to rise above their past and create a brighter future. The <strong>Youth Rehabilitation & Empowerment Program</strong> is designed to support young individuals struggling with drug addiction, guiding them through a structured journey of <strong>recovery, transformation, and reintegration</strong>.
                </p>
                <p>
                  This initiative takes a <strong>holistic, compassionate approach</strong> — combining professional counseling, mentorship, life skills development, and hands-on training to help participants heal, rebuild, and re-engage with their communities in meaningful ways.
                </p>
                <p>
                  More than just a recovery program, it’s a pathway to purpose, dignity, and lasting change.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00521a] text-[#f6ce40] flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#173421]">Confidential & Safe</h4>
                    <p className="text-xs text-[#173421]/70">Strict privacy & medical ethics</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f47e28] text-white flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#173421]">Full Reintegration</h4>
                    <p className="text-xs text-[#173421]/70">Skills & economic enablement</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#f7f2e7] p-8 sm:p-10 rounded-3xl border border-[#00521a]/10 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#f47e28]/15 rounded-bl-full pointer-events-none" />
              <h3 className="font-serif text-2xl font-bold text-[#00521a] mb-4">
                The Recovery Pathway
              </h3>
              <ul className="space-y-3.5 text-sm text-[#173421]/85">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00521a] shrink-0 mt-0.5" />
                  <span><strong>Assessment:</strong> Medical and psychosocial evaluation in a safe space</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00521a] shrink-0 mt-0.5" />
                  <span><strong>Therapy:</strong> Individual trauma counseling and behavioral coaching</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00521a] shrink-0 mt-0.5" />
                  <span><strong>Re-skilling:</strong> Enrollment in computer or music equipment training</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00521a] shrink-0 mt-0.5" />
                  <span><strong>Restoration:</strong> Reconciliation with family and community leaders</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00521a] shrink-0 mt-0.5" />
                  <span><strong>Independence:</strong> Sustainable employment or small business launch</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-[#00521a]/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[#00521a] font-bold hover:text-[#f47e28] transition-colors text-sm"
                >
                  <span>Connect with a counselor today</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. CORE COMPONENTS (Grid) ─── */}
      <section id="approach" className="w-full py-24 bg-white border-y border-[#00521a]/10">
        <div className="home-shell">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00521a] bg-[#c7ed9f]/60 px-4 py-1.5 rounded-full inline-block">
              STRUCTURED INTERVENTION
            </span>
            <h2 className="home-heading text-[#173421]">
              Core Components of the Program
            </h2>
            <p className="text-[#173421]/75 text-base sm:text-lg">
              A balanced 6-pillar framework addressing biological, emotional, and social dimensions of recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {components.map((c, idx) => {
              const Icon = c.icon
              return (
                <div
                  key={idx}
                  className="bg-[#faf7f0] p-8 rounded-2xl border border-[#00521a]/10 hover:border-[#00521a] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#00521a] text-[#f6ce40] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold tracking-wider text-[#f47e28] bg-[#f47e28]/10 px-3 py-1 rounded-full uppercase">
                        {c.badge}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#173421] mb-3 group-hover:text-[#00521a] transition-colors">
                      {c.title}
                    </h3>

                    <p className="text-sm text-[#173421]/80 leading-relaxed mb-6">
                      {c.description}
                    </p>
                  </div>

                  <div className="border-t border-[#00521a]/10 pt-4 space-y-2">
                    {c.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-[#173421]/75">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00521a] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── 5. CALL TO ACTION ─── */}
      <section className="w-full py-20 bg-[#00521a] text-white text-center relative overflow-hidden">
        <BotanicalGraphic
          variant="sprouts"
          color="#f6ce40"
          opacity={0.08}
          className="-top-12 -right-12 w-64 h-64"
        />
        <div className="container max-w-4xl mx-auto px-4 sm:px-8 relative z-10 space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#f6ce40]">
            STAND WITH US IN SAVING LIVES
          </span>
          <h2 className="home-heading text-[#f7f2e7]">
            Help Us Give a Young Person a Second Chance
          </h2>
          <p className="text-[#f7f2e7]/85 text-base sm:text-lg max-w-2xl mx-auto">
            Your support provides counseling materials, vocational toolkits, and medical evaluation for youths fighting addiction.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link href="/donate" className="home-button home-button-gold">Sponsor Rehabilitation Kit</Link>
            <Link href="/volunteer" className="home-button home-button-light-outline">Volunteer as Counselor</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
