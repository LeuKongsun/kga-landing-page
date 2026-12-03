"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Clock3,
  Layers3,
  Map,
  PanelTop,
  Table2,
  Wrench,
} from "lucide-react";
import { m } from "framer-motion";
import SectionWrapper from "../../SectionWrapper";
import { programs } from "./data";
import { TELEGRAM_URL, contacts } from "../CourseAd/shared";

const iconMap = {
  toolbox: Wrench,
  qgis: Boxes,
  geodigitizer: Map,
  datacreation: Table2,
  geolayout: PanelTop,
};

const ProgramTitle = ({ program, className = "" }) => (
  <span className={className}>
    {program.name.startsWith("KGA ") ? (
      <>
        KGA <span className="text-brand-orange">{program.accent}</span>
        {program.suffix ? (
          <span className="font-700 text-brand-text/55 dark:text-gray-400"> {program.suffix}</span>
        ) : null}
      </>
    ) : (
      <>{program.name}</>
    )}
  </span>
);

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const Arrow = () => (
  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const Check = () => (
  <svg className="mt-1 h-4 w-4 flex-shrink-0 text-brand-orange" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const heroPoints = [
  { Icon: Wrench, title: "ឧបករណ៍សម្រាប់ការងារជាក់ស្តែង" },
  { Icon: Map, title: "Add-in, Plugin និង Web-GIS" },
  { Icon: Layers3, title: "មានឯកសារណែនាំ" },
];

const Eyebrow = ({ children }) => (
  <span className="mb-4 inline-block rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">
    {children}
  </span>
);

const CatalogCard = ({ program, index }) => {
  const soon = program.isComingSoon;
  const Media = program.href ? Link : "div";
  const mediaProps = program.href ? { href: program.href, "aria-label": program.cta } : {};
  const Icon = iconMap[program.icon] ?? Layers3;

  return (
    <m.article
      {...fade}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group flex flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
    >
      <Media {...mediaProps} className="relative block aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue">
        {program.image ? (
          <Image
            src={program.image}
            alt={program.name}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-white/80">
            {soon ? <Clock3 className="h-14 w-14" aria-hidden="true" /> : <Icon className="h-14 w-14" aria-hidden="true" />}
          </div>
        )}
        <span className={`absolute left-3 top-3 inline-flex items-center gap-2 rounded-[5px] px-3 py-1.5 text-xs font-display font-700 text-white shadow-md ${soon ? "bg-brand-blue ring-1 ring-white/30" : "bg-brand-orange"}`}>
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
          {soon ? "នឹងមាននៅពេលអនាគត" : program.badge}
        </span>
        {program.isFree && (
          <span className="absolute right-3 top-3 rounded-[5px] bg-emerald-500 px-3 py-1.5 text-xs font-display font-700 text-white shadow-md">
            ឥតគិតថ្លៃ
          </span>
        )}
      </Media>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[5px] bg-brand-blue/8 p-2 dark:bg-brand-orange/10">
            {program.logo ? (
              <Image src={program.logo} alt="" width={40} height={40} className="h-full w-full object-contain" aria-hidden="true" />
            ) : (
              <Icon className="h-5 w-5 text-brand-orange" aria-hidden="true" />
            )}
          </span>
          <div className="min-w-0">
            <h2 className="text-xl font-display font-900 leading-[1.4] text-brand-text dark:text-white">
              <ProgramTitle program={program} />
            </h2>
            <p className="text-xs font-display font-700 text-brand-orange">{program.platform}</p>
          </div>
        </div>

        <p className="mt-4 text-sm font-display font-700 leading-[1.8] text-brand-text/80 dark:text-gray-300">{program.tagline}</p>
        <p className="mt-2 line-clamp-3 text-sm leading-[1.9] text-brand-text/65 dark:text-gray-400">{program.description}</p>

        <ul className="mt-4 space-y-2 border-t border-brand-blue/8 pt-4 dark:border-white/8">
          {program.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm leading-[1.7] text-brand-text/80 dark:text-gray-300">
              <Check />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-3 pt-6">
          {program.href ? (
            <Link
              href={program.href}
              className="group/btn inline-flex items-center justify-center gap-2 rounded-sm bg-brand-orange px-6 py-3.5 font-display font-700 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all hover:-translate-y-0.5 hover:bg-brand-orange-hover"
            >
              {program.cta}
              <span className="transition-transform group-hover/btn:translate-x-1"><Arrow /></span>
            </Link>
          ) : (
            <span className="inline-flex items-center justify-center gap-2 rounded-sm border border-brand-blue/10 bg-brand-blue/5 px-6 py-3.5 font-display font-700 text-brand-text/70 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
              {program.cta}
              <Clock3 className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
          {program.docsHref && (
            <Link
              href={program.docsHref}
              className="inline-flex items-center justify-center rounded-sm px-6 py-3 text-sm font-display font-700 text-brand-blue ring-2 ring-brand-blue/20 transition-all hover:bg-brand-blue/5 hover:ring-brand-blue/40 dark:text-white dark:ring-white/20 dark:hover:bg-white/10"
            >
              ឯកសារណែនាំឧបករណ៍
            </Link>
          )}
        </div>
      </div>
    </m.article>
  );
};

function ProgramShowcase() {
  return (
    <div>
      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }}
        />
        <div className="custom-screen relative text-center">
          <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Eyebrow>កម្មវិធី</Eyebrow>
            <h1 className="mx-auto max-w-3xl text-3xl font-display font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              កម្មវិធីរបស់ <span className="text-brand-orange">KGA</span> សម្រាប់ការងារ GIS ជាក់ស្តែង
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              កម្មវិធី និងឧបករណ៍ដែលបង្កើតឡើងសម្រាប់អ្នកជំនាញ GIS ដើម្បីបង្កើនល្បឿន ភាពងាយស្រួល និងគុណភាពការងារ។
            </p>
            <ul className="mx-auto mt-10 grid max-w-3xl divide-y divide-white/10 overflow-hidden rounded-[10px] bg-white/[0.07] ring-1 ring-white/15 backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {heroPoints.map(({ Icon, title }) => (
                <li key={title} className="flex items-center justify-center gap-3 px-5 py-4 text-left">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-orange text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.7)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display font-700 leading-[1.5] text-white">{title}</span>
                </li>
              ))}
            </ul>
          </m.div>
        </div>
      </section>

      {/* ───── Program cards ───── */}
      <section className="py-16 md:py-24">
        <div className="custom-screen">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <CatalogCard key={program.id} program={program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── Help choosing ───── */}
      <section className="pb-16 md:pb-24">
        <div className="custom-screen">
          <m.div {...fade} className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
            />
            <div className="relative text-center">
              <h2 className="mx-auto max-w-3xl text-2xl font-display font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">
                មិនទាន់ប្រាកដថាគួរជ្រើសរើសកម្មវិធីមួយណា?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                ទាក់ទងមកយើងតាម Telegram យើងនឹងជួយណែនាំកម្មវិធីដែលត្រូវនឹងការងារ និងកម្រិតរបស់អ្នក។
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 text-base font-display font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                >
                  ទំនាក់ទំនងតាម Telegram
                  <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm">
                {contacts.map((ct) => (
                  <Link key={ct.label} href={ct.href} target={ct.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-white/80 transition-colors hover:text-brand-orange">
                    <span className="text-white/50">{ct.label}:</span> <span className="font-display font-700">{ct.value}</span>
                  </Link>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </section>
    </div>
  );
}

export default function Programs({ preview = false }) {
  if (!preview) return <ProgramShowcase />;

  return (
    <SectionWrapper>
      <div className="custom-screen">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl px-4 text-center"
        >
          <span className="mb-6 inline-block rounded-[5px] border border-brand-orange/20 bg-brand-orange/10 px-4 py-1.5 text-xs font-display font-600 uppercase tracking-wider text-brand-orange">
            កម្មវិធី
          </span>
          <h2 className="mb-4 text-3xl font-display font-800 leading-[1.4] text-brand-text dark:text-white md:text-4xl">
            កម្មវិធីរបស់ KGA
          </h2>
          <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-brand-orange"></div>
          <p className="text-base leading-relaxed text-brand-text/60 dark:text-gray-400 md:text-lg">
            កម្មវិធី និងឧបករណ៍ដែលបង្កើតឡើងសម្រាប់អ្នកជំនាញ GIS ដើម្បីបង្កើនល្បឿន ភាពងាយស្រួល និងគុណភាពការងារ។
          </p>
        </m.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <CatalogCard key={program.id} program={program} index={index} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/program"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-brand-blue/10 bg-white px-6 py-3 text-sm font-display font-700 text-brand-text shadow-sm transition-all hover:border-brand-orange/30 hover:text-brand-orange dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            មើលកម្មវិធីទាំងអស់
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}