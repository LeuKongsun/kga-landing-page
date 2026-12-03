import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import facebook from "../../../../public/icons/facebook.svg";
import tiktok from "../../../../public/icons/tiktok.svg";
import youtube from "../../../../public/icons/youtube.svg";
import telegram from "../../../../public/icons/telegram.svg";
import linkedIn from "../../../../public/icons/linkedin.svg";

const socialInfo = [
  {
    icon: facebook,
    href: "https://www.facebook.com/khmergisacademy",
    label: "Facebook",
  },
  {
    icon: youtube,
    href: "https://www.youtube.com/@Khmergisacademy",
    label: "YouTube",
  },
  {
    icon: tiktok,
    href: "https://www.tiktok.com/@khmergrsacademy",
    label: "TikTok",
  },
  {
    icon: telegram,
    href: "https://t.me/khmergisacademychannel",
    label: "Telegram",
  },
  {
    icon: linkedIn,
    href: "https://linkedin.com/company/khmer-grs-academy",
    label: "LinkedIn",
  },
];

const coursesLinks = [
  { label: "All Courses", href: "/courses" },
  { label: "Course Announcement", href: "/course-announcement" },
  { label: "Programs", href: "/program" },
  { label: "Projects", href: "/project" },
  { label: "About Us", href: "/about" },
];

const productLinks = [
  { label: "KGA Toolbox", href: "https://toolbox.khmergrs.com", external: true },
  { label: "ArcGIS Pro Docs", href: "/docs/arcgis" },
  { label: "QGIS Plugin Docs", href: "/docs/qgis" },
  { label: "Blog", href: "/blog" },
  { label: "OpenKGA", href: "/openkga" },
  { label: "Our Students", href: "/our-student" },
  { label: "Contact", href: "/contact" },
];

const communityLinks = [
  {
    label: "Facebook Page",
    href: "https://www.facebook.com/khmergisacademy",
    icon: facebook,
  },
  {
    label: "YouTube Channel",
    href: "https://www.youtube.com/@Khmergisacademy",
    icon: youtube,
  },
  {
    label: "Telegram Channel",
    href: "https://t.me/khmergisacademychannel",
    icon: telegram,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/khmer-grs-academy",
    icon: linkedIn,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@khmergrsacademy",
    icon: tiktok,
  },
];

const columnHeading = "mb-5 font-display text-sm font-800 uppercase tracking-wider text-white";
const columnLink = "font-body text-sm text-white/60 transition-colors hover:text-brand-orange";

const Footer = () => (
  <footer className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue-deeper dark:from-[#060E1A] dark:via-[#0B1929] dark:to-[#060E1A]">
    <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-orange/15 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.05]"
      style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }}
    />
    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-brand-orange via-brand-orange/60 to-transparent" />

    <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-5">
        {/* ───── Brand Column ───── */}
        <div className="md:col-span-2">
          <span className="mb-4 block font-display text-xl font-900 tracking-tight text-white">
            Khmer <span className="text-brand-orange">GRS</span> Academy
          </span>
          <div className="mb-5 h-1 w-12 rounded-full bg-brand-orange" />
          <p className="mb-6 max-w-sm font-body text-sm leading-[1.9] text-white/65">
            វេទិកាសិក្សា GIS លំដាប់វិជ្ជាជីវៈជាភាសាខ្មែរ — ពីមូលដ្ឋានគ្រឹះរហូតដល់កម្រិតជឿនលឿន ដើម្បីផ្តល់សមត្ថភាពដល់អ្នកវិភាគទិន្នន័យលំហ។
          </p>

          <ul className="mb-6 space-y-2.5 font-body text-sm text-white/70">
            <li>
              <a href="tel:+85581373833" className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-orange">
                <Phone className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                081 37 38 33
              </a>
            </li>
            <li>
              <a href="mailto:academy@khmergrs.com" className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-orange">
                <Mail className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                academy@khmergrs.com
              </a>
            </li>
          </ul>

          {/* Social media icons */}
          <div className="flex items-center gap-2.5">
            {socialInfo.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="group flex h-10 w-10 items-center justify-center rounded-[5px] border border-white/15 bg-white/10 transition-all hover:-translate-y-0.5 hover:border-brand-orange hover:bg-brand-orange"
              >
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={16}
                  height={16}
                  className="invert opacity-70 transition-opacity group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* ───── Courses Column ───── */}
        <div>
          <h4 className={columnHeading}>Courses</h4>
          <ul className="flex flex-col gap-3">
            {coursesLinks.map((link, idx) => (
              <li key={idx}>
                <Link href={link.href} className={columnLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ───── Product Column ───── */}
        <div>
          <h4 className={columnHeading}>Product</h4>
          <ul className="flex flex-col gap-3">
            {productLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  href={link.href}
                  {...(link.external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className={columnLink}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ───── Community Column ───── */}
        <div>
          <h4 className={columnHeading}>Community</h4>
          <ul className="flex flex-col gap-3">
            {communityLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${columnLink} flex items-center gap-2`}
                >
                  <Image src={link.icon} alt="" width={14} height={14} className="invert opacity-60" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ───── Bottom bar ───── */}
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row">
        <p className="font-mono text-xs text-white/55">
          © 2026 Khmer GRS Academy. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="font-body text-xs text-white/55 transition-colors hover:text-brand-orange">
            Privacy Policy
          </Link>
          <span className="text-white/20">|</span>
          <Link href="/terms" className="font-body text-xs text-white/55 transition-colors hover:text-brand-orange">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
