"use client";
import Link from "next/link";
import { m } from "framer-motion";
import { AlertTriangle, ArrowRight, Mail } from "lucide-react";
import { useLanguage } from "../../LanguageProvider";

// PLACEHOLDER CONTENT: the section headings are a typical structure, and every
// body is a stand-in. Replace each `body` with the real policy text (from the
// site owner or their lawyer) before relying on these pages.
const PLACEHOLDER = {
  km: "[អត្ថបទជំនួសបណ្តោះអាសន្ន — សូមជំនួសដោយអត្ថបទពិតរបស់អ្នក។]",
  en: "[Placeholder text — replace with your own wording.]",
};

const pages = {
  privacy: {
    title: { km: "នយោបាយឯកជនភាព", en: "Privacy Policy" },
    lead: {
      km: "ពន្យល់ពីរបៀបដែល Khmer GRS Academy ប្រមូល ប្រើប្រាស់ និងការពារព័ត៌មានរបស់អ្នក។",
      en: "How Khmer GRS Academy collects, uses and protects your information.",
    },
    sections: [
      { km: "ព័ត៌មានដែលយើងប្រមូល", en: "Information we collect" },
      { km: "របៀបដែលយើងប្រើព័ត៌មាន", en: "How we use information" },
      { km: "ខូគី និងការវិភាគ", en: "Cookies and analytics" },
      { km: "ការចែករំលែកជាមួយភាគីទីបី", en: "Sharing with third parties" },
      { km: "ការរក្សាទុក និងសុវត្ថិភាពទិន្នន័យ", en: "Data retention and security" },
      { km: "សិទ្ធិរបស់អ្នក", en: "Your rights" },
      { km: "ការផ្លាស់ប្តូរនយោបាយនេះ", en: "Changes to this policy" },
    ],
  },
  terms: {
    title: { km: "លក្ខខណ្ឌនៃការប្រើប្រាស់", en: "Terms of Service" },
    lead: {
      km: "លក្ខខណ្ឌសម្រាប់ការប្រើប្រាស់គេហទំព័រ វគ្គសិក្សា និងឧបករណ៍របស់ Khmer GRS Academy។",
      en: "The terms for using the Khmer GRS Academy website, courses and tools.",
    },
    sections: [
      { km: "ការទទួលយកលក្ខខណ្ឌ", en: "Acceptance of terms" },
      { km: "វគ្គសិក្សា និងការចុះឈ្មោះ", en: "Courses and enrolment" },
      { km: "ការបង់ប្រាក់ និងការសងប្រាក់វិញ", en: "Payments and refunds" },
      { km: "ឧបករណ៍ និងទិន្នន័យបើកចំហ", en: "Tools and open data" },
      { km: "កម្មសិទ្ធិបញ្ញា", en: "Intellectual property" },
      { km: "ការកំណត់ទំនួលខុសត្រូវ", en: "Limitation of liability" },
      { km: "ការផ្លាស់ប្តូរលក្ខខណ្ឌ", en: "Changes to these terms" },
    ],
  },
};

const ui = {
  km: {
    badge: "ឯកសារច្បាប់",
    updated: "ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ",
    date: "[ថ្ងៃ ខែ ឆ្នាំ]",
    notice: "ទំព័រនេះជាគំរូបណ្តោះអាសន្ន។ អត្ថបទក្នុងផ្នែកនីមួយៗត្រូវជំនួសដោយអត្ថបទពិតមុនពេលប្រើប្រាស់ជាផ្លូវការ។",
    onThisPage: "ក្នុងទំព័រនេះ",
    questions: "មានសំណួរ?",
    questionsBody: "ទាក់ទងមកយើងខ្ញុំបានគ្រប់ពេល។",
    contact: "ទាក់ទងយើងខ្ញុំ",
    other: { privacy: "មើលលក្ខខណ្ឌនៃការប្រើប្រាស់", terms: "មើលនយោបាយឯកជនភាព" },
  },
  en: {
    badge: "Legal",
    updated: "Last updated",
    date: "[DD Month YYYY]",
    notice: "This page is a placeholder. Replace the text in each section with the real wording before relying on it.",
    onThisPage: "On this page",
    questions: "Questions?",
    questionsBody: "Get in touch with us any time.",
    contact: "Contact us",
    other: { privacy: "View Terms of Service", terms: "View Privacy Policy" },
  },
};

const LegalPage = ({ type }) => {
  const { language } = useLanguage();
  const lang = language === "en" ? "en" : "km";
  const page = pages[type];
  const t = ui[lang];
  const otherHref = type === "privacy" ? "/terms" : "/privacy";

  return (
    <main key={lang} data-language-switch>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }}
        />
        <div className="custom-screen relative text-center">
          <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="mb-4 inline-block rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">
              {t.badge}
            </span>
            <h1 className="mx-auto max-w-3xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              {page.title[lang]}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{page.lead[lang]}</p>
            <p className="mt-5 text-sm text-white/60">
              {t.updated}: <span className="font-display font-700 text-brand-orange">{t.date}</span>
            </p>
          </m.div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="custom-screen">
          <div className="mb-10 flex gap-3 rounded-[15px] border border-amber-500/30 bg-amber-500/10 p-4 dark:border-amber-400/30 dark:bg-amber-400/10">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-brand-text/80 dark:text-gray-200">{t.notice}</p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
            <nav aria-label={t.onThisPage} className="lg:sticky lg:top-32 lg:self-start">
              <p className="mb-3 text-xs font-display font-700 uppercase tracking-wider text-brand-text/50 dark:text-gray-500">
                {t.onThisPage}
              </p>
              <ol className="space-y-1">
                {page.sections.map((section, i) => (
                  <li key={i}>
                    <a
                      href={`#section-${i + 1}`}
                      className="flex items-baseline gap-2.5 rounded-[5px] px-3 py-2 text-sm text-brand-text/70 transition-colors hover:bg-brand-orange/10 hover:text-brand-orange dark:text-gray-300"
                    >
                      <span className="font-display font-800 text-brand-orange">{i + 1}</span>
                      {section[lang]}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="min-w-0 space-y-5">
              {page.sections.map((section, i) => (
                <m.section
                  key={i}
                  id={`section-${i + 1}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4 }}
                  className="relative scroll-mt-28 overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-6 pt-7 shadow-lg dark:border-white/10 dark:bg-white/5"
                >
                  <div className="absolute left-0 top-0 h-1.5 w-full bg-brand-orange" />
                  <h2 className="mb-3 flex items-center gap-3 font-display text-xl font-800 leading-[1.5] text-brand-text dark:text-white">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[5px] bg-brand-blue text-sm text-white">
                      {i + 1}
                    </span>
                    {section[lang]}
                  </h2>
                  <p className="text-base leading-[1.9] text-brand-text/60 dark:text-gray-400">{PLACEHOLDER[lang]}</p>
                </m.section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="custom-screen">
          <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
            <div className="relative text-center">
              <h2 className="mx-auto max-w-3xl font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">
                {t.questions}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{t.questionsBody}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 font-display text-base font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  {t.contact}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href={otherHref}
                  className="inline-flex items-center justify-center gap-3 rounded-sm border border-white/30 bg-white/10 px-9 py-4 font-display text-base font-800 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  {t.other[type]}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LegalPage;
