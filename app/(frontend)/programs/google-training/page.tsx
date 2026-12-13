"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import HeroFoliage from "@/components/hero-foliage"
import {
  Code,
  Laptop,
  CheckCircle2,
  Calendar,
  Users,
  Award,
  ArrowRight,
  Heart,
  Clock,
  Briefcase,
  ChevronRight,
  Quote
} from "lucide-react"
import BotanicalGraphic from "@/components/botanical-graphic"

export default function GoogleTrainingPage() {
  const [activeTab, setActiveTab] = useState("marketing")

  const courses = [
    {
      id: "marketing",
      title: "Digital Marketing & Growth",
      badge: "Track 01",
      duration: "12 Weeks",
      level: "Beginner to Intermediate",
      description: "Master search engine optimization, content strategy, paid campaign management, and digital analytics to help businesses grow online.",
      topics: ["SEO & SEM Foundations", "Social Media Marketing", "Content Creation & Copywriting", "Campaign Budgeting & ROI Analysis"],
      outcome: "Google Digital Marketing Certification + Internship Placement Opportunity",
      color: "#f47e28"
    },
    {
      id: "analytics",
      title: "Data Analytics & Insights",
      badge: "Track 02",
      duration: "14 Weeks",
      level: "Intermediate",
      description: "Transform raw data into strategic business insights using spreadsheets, SQL, Google Looker Studio, and Python fundamentals.",
      topics: ["Spreadsheet & Google Sheets Mastery", "Database Querying with SQL", "Data Visualization & Dashboards", "Statistical Decision Making"],
      outcome: "Certified Google Data Analyst Credential + Portfolio Projects",
      color: "#f6ce40"
    },
    {
      id: "coding",
      title: "Web Development & Frontend",
      badge: "Track 03",
      duration: "16 Weeks",
      level: "Beginner to Advanced",
      description: "Build interactive, responsive websites and web applications utilizing modern HTML5, CSS3, JavaScript, and modern frameworks.",
      topics: ["Responsive Web Architecture", "Modern JavaScript (ES6+)", "Git & Collaborative Version Control", "API Integration & Deployment"],
      outcome: "Full Frontend Portfolio + Guaranteed Tech Internship Matching",
      color: "#4CB9D1"
    },
    {
      id: "it-support",
      title: "IT Support & Cloud Basics",
      badge: "Track 04",
      duration: "10 Weeks",
      level: "Beginner",
      description: "Learn computer hardware troubleshooting, network configuration, security fundamentals, and Google Workspace cloud administration.",
      topics: ["Hardware Assembly & Diagnostics", "TCP/IP & Network Protocols", "System Security & Backup", "Customer Service & Helpdesk Systems"],
      outcome: "Google IT Support Professional Certificate",
      color: "#4BAE44"
    }
  ]

  const activeCourse = courses.find((c) => c.id === activeTab) || courses[0]

  return (
    <div className="home-page min-h-screen">
      {/* ─── 1. HERO SECTION (Farm Africa Forest Green #00521a) ─── */}
      <section className="relative overflow-hidden bg-[#12291b] px-6 pb-24 pt-36 text-[#f7f2e7] sm:px-8 sm:pb-32">
        <HeroFoliage />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="max-w-3xl space-y-6">
            <p className="home-label mb-4 inline-flex items-center gap-2 text-[#c7ed9f]">
              <Award className="w-4 h-4 text-[#f6ce40]" />
              <span>Google Strategic Alliance • Rivers State Hub</span>
            </p>

            <h1 className="max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,4.2rem)] font-medium leading-[1.08] tracking-tight text-white">
              Google Digital Skills <br />
              <span className="text-[#f6ce40]">for Africa Partnership</span>
            </h1>

            <p className="text-[#f7f2e7]/85 text-lg sm:text-xl leading-relaxed">
              Equipping underserved youth in Port Harcourt and the Niger Delta with industry-certified digital competence, software engineering skills, and direct pathways to remote internships and tech careers.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="#tracks" className="home-button home-button-flame">Explore Training Tracks</Link>
              <Link href="/contact" className="home-button home-button-light-outline">Apply for Next Cohort</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. PARTNERSHIP IMPACT METRICS ─── */}
      <section className="w-full bg-[#12291b] text-[#f7f2e7] py-12 border-y border-white/10">
        <div className="home-shell">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-[#f6ce40] block">
                3,000+
              </span>
              <span className="text-xs sm:text-sm uppercase tracking-wider text-[#f7f2e7]/70 font-semibold mt-1 block">
                Students Certified
              </span>
            </div>
            <div>
              <span className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-[#c7ed9f] block">
                80%
              </span>
              <span className="text-xs sm:text-sm uppercase tracking-wider text-[#f7f2e7]/70 font-semibold mt-1 block">
                Internship Placement
              </span>
            </div>
            <div>
              <span className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-[#f47e28] block">
                100%
              </span>
              <span className="text-xs sm:text-sm uppercase tracking-wider text-[#f7f2e7]/70 font-semibold mt-1 block">
                Tuition-Free for Youth
              </span>
            </div>
            <div>
              <span className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-[#4CB9D1] block">
                48
              </span>
              <span className="text-xs sm:text-sm uppercase tracking-wider text-[#f7f2e7]/70 font-semibold mt-1 block">
                Communities Reached
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. ABOUT THE PROGRAM & METHODOLOGY ─── */}
      <section className="w-full py-20 lg:py-28 bg-[#faf7f0] relative">
        <div className="home-shell">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#00521a]/10 text-[#00521a] text-xs font-bold uppercase tracking-widest">
                Real Skills, Real Careers
              </span>

              <h2 className="home-heading text-[#173421]">
                Closing the digital divide <br />
                <span className="text-[#f47e28]">through hands-on mastery</span>
              </h2>

              <p className="text-[#173421]/85 text-base sm:text-lg leading-relaxed">
                In today’s global digital economy, access to computing hardware and structured mentorship makes the difference between marginalization and economic self-determination.
              </p>

              <p className="text-[#173421]/85 text-base sm:text-lg leading-relaxed">
                Through our partnership with Google, students receive certified curricula, daily access to CBF’s high-speed computer labs in Port Harcourt, personalized mentoring from seasoned software engineers, and guaranteed transition support into real work environments.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  "Official Google Certifications",
                  "Free Access to High-Speed Labs",
                  "1-on-1 Senior Developer Mentorship",
                  "CV & Technical Interview Prep",
                  "Internship Placement Pipeline",
                  "Lifetime Alumni Network",
                ].map((perk, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm font-bold text-[#00521a]">
                    <CheckCircle2 className="w-4 h-4 text-[#4BAE44] shrink-0" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] border-4 border-white">
                <Image
                  src="/images/programs/google-training.png"
                  alt="Participants at a Google digital skills programme"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 4. TRAINING TRACKS (Interactive Tabbed Showcase) ─── */}
      <section id="tracks" className="w-full py-20 lg:py-28 bg-[#f7f2e7] relative overflow-hidden">
        <BotanicalGraphic
          variant="leaves"
          color="#00521a"
          opacity={0.06}
          className="bottom-0 right-0 w-[500px] h-[500px]"
        />

        <div className="home-shell relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#00521a] text-[#c7ed9f] text-xs font-bold uppercase tracking-widest">
              Curriculum Tracks
            </span>
            <h2 className="home-heading text-[#173421]">
              Choose Your Specialization
            </h2>
            <p className="text-[#173421]/80 text-base sm:text-lg">
              Each track combines theoretical fundamentals with portfolio projects and industry certification.
            </p>
          </div>

          {/* Track Selection Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {courses.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveTab(c.id)}
                className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === c.id
                    ? "bg-[#00521a] text-[#f7f2e7] shadow-lg scale-105"
                    : "bg-white text-[#173421] hover:bg-[#c7ed9f]/40 border border-[#00521a]/10"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          {/* Active Course Detail Card */}
          <div className="rounded-3xl bg-white p-8 sm:p-12 shadow-xl border border-[#00521a]/10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white" style={{ backgroundColor: activeCourse.color }}>
                  {activeCourse.badge}
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-[#173421]/60 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activeCourse.duration}
                </span>
                <span className="text-xs uppercase tracking-wider font-bold text-[#173421]/60 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {activeCourse.level}
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#173421]">
                {activeCourse.title}
              </h3>

              <p className="text-[#173421]/80 text-base sm:text-lg leading-relaxed">
                {activeCourse.description}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#00521a]">
                  Core Curriculum Modules:
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {activeCourse.topics.map((topic, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-[#173421]/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#f47e28]" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#c7ed9f]/30 border border-[#00521a]/15 text-[#00521a] text-sm font-bold flex items-center gap-2">
                <Award className="w-5 h-5 shrink-0" />
                <span>Certification: {activeCourse.outcome}</span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#faf7f0] p-8 rounded-2xl border border-[#00521a]/10 text-center space-y-5">
              <h4 className="font-serif font-bold text-xl text-[#173421]">
                Next Cohort Application
              </h4>
              <p className="text-xs text-[#173421]/70">
                Tuition is 100% covered by Caywood Brown Foundation scholarships for qualified youth aged 16–30.
              </p>
              <Link href="/contact" className="home-button home-button-flame">Apply For This Track</Link>
              <p className="text-[11px] text-[#173421]/50">
                Limited seats available per cohort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. ALUMNI TRANSFORMATION STORY ─── */}
      <section className="w-full py-20 lg:py-28 bg-[#faf7f0] relative">
        <div className="container max-w-5xl mx-auto px-4 sm:px-8">
          <div className="rounded-3xl bg-[#12291b] text-[#f7f2e7] p-8 sm:p-14 shadow-2xl relative overflow-hidden grid md:grid-cols-12 gap-8 items-center">
            <BotanicalGraphic
              variant="topography"
              color="#c7ed9f"
              opacity={0.08}
              className="top-0 right-0 w-96 h-96"
            />

            <div className="md:col-span-12 space-y-4 relative z-10">
              <Quote className="w-10 h-10 text-[#f6ce40] opacity-60" />
              <p className="font-serif text-lg sm:text-2xl leading-relaxed text-[#f7f2e7]">
                "Before joining the Google Digital Skills cohort at Caywood Brown, I had never written a single line of code. Today, I work as an accredited frontend developer and earn an independent income supporting my family."
              </p>
              <div>
                <h5 className="font-serif font-bold text-lg text-[#f6ce40]">
                  Blessing Okon
                </h5>
                <p className="text-xs uppercase tracking-wider text-[#c7ed9f]">
                  2023 Cohort Graduate • Now Frontend Associate
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. PRE-FOOTER CTA BAND ─── */}
      <div className="relative w-full bg-[#c7ed9f] text-[#173421] py-16 px-4 sm:px-8 border-t border-[#00521a]/15 overflow-hidden">
        <div className="container max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left space-y-2">
            <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#00521a]">
              Sponsor a Student's Tech Journey
            </h3>
            <p className="text-sm sm:text-base text-[#173421]/80 max-w-lg">
              Your support pays for computers, internet connectivity, and mentor stipends for young people in Rivers State.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
            <Link href="/donate#single" className="home-button"><Heart className="w-4 h-4 fill-white" />
                <span>Make a single donation</span></Link>
            <Link href="/donate#monthly" className="home-button home-button-flame"><Heart className="w-4 h-4 fill-white" />
                <span>Make a monthly donation</span></Link>
          </div>
        </div>
      </div>
    </div>
  )
}
