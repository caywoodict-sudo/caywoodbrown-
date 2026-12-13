import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react"
import { formatNigerianPhone, getSiteSettings } from "@/lib/cms"

export default async function Footer() {
  const settings = await getSiteSettings()
  const phone = formatNigerianPhone(settings.officialPhone)
  const socialLinks = [
    { href: settings.social.facebook, label: "Facebook", Icon: Facebook },
    { href: settings.social.instagram, label: "Instagram", Icon: Instagram },
    { href: settings.social.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: settings.social.twitter, label: "X (Twitter)", Icon: Twitter },
    { href: settings.social.youtube, label: "YouTube", Icon: Youtube },
  ].filter((link): link is typeof link & { href: string } => Boolean(link.href))

  return (
    <footer className="site-footer">
      <div className="home-shell footer-main">
        <div className="footer-brand">
          <Link
            href="/"
            aria-label="Caywood Brown Foundation home"
            className="inline-flex items-center justify-center rounded-xl bg-[#faf7f0] p-2 shadow-sm transition-opacity hover:opacity-95"
          >
            <Image src="/images/caywood-logo.png" alt="Caywood Brown Foundation" width={110} height={70} className="h-14 w-auto object-contain" />
          </Link>
          <p>Opening doors for young people.<br />Strengthening our communities.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          <Link href="/about">Our story</Link>
          <Link href="/about/founders-message">Founder's message</Link>
          <Link href="/programs">What we do</Link>
          <Link href="/events">Events &amp; outreaches</Link>
          <Link href="/faq">Your questions</Link>
        </nav>
        <nav aria-label="Get involved">
          <h2>Get involved</h2>
          <Link href="/donate">Make a donation</Link>
          <Link href="/volunteer">Become a volunteer</Link>
          <Link href="/partner">Partner with us</Link>
          <Link href="/contact">Contact the team</Link>
        </nav>
        <div className="footer-contact">
          <h2>Let’s stay connected</h2>
          <div className="space-y-3 mb-4 text-sm text-[#faf7f0e6] leading-relaxed">
            <div>
              <span className="block font-semibold text-[#c7ed9f] text-xs uppercase tracking-wider">Port Harcourt (HQ)</span>
              {settings.portHarcourtAddress}
            </div>
            <div>
              <span className="block font-semibold text-[#c7ed9f] text-xs uppercase tracking-wider">Abuja (National Office)</span>
              {settings.abujaAddress}
            </div>
          </div>
          <div className="space-y-1.5">
            <a href={`tel:${phone.tel}`} className="block text-sm text-[#faf7f0dd] hover:text-[#c7ed9f] transition-colors">
              {phone.display}
            </a>
            <a className="footer-email inline-flex items-center gap-1.5 text-sm text-[#faf7f0dd] hover:text-[#c7ed9f] transition-colors" href={`mailto:${settings.officialEmail}`}>
              {settings.officialEmail} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
      <div className="home-shell footer-bottom text-[#faf7f0cc]">
        {socialLinks.length > 0 && (
          <div className="mb-6 flex items-center gap-5 text-[#faf7f0e6]">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="hover:text-[#c7ed9f] transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
        )}
        <p>© {new Date().getFullYear()} {settings.foundationName}. All rights reserved.</p>
        <p>Established 2006 · {settings.cacRegistration}</p>
      </div>
    </footer>
  )
}
