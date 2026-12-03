"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Database,
  GraduationCap,
  Handshake,
  Layers3,
  Lightbulb,
  Target,
  Users,
} from "lucide-react";
import SectionWrapper from "../../SectionWrapper";
import { useLanguage } from "../../LanguageProvider";
import kgaLogo from "../../../../public/icons/kga-logo.svg";

const copy = {
  en: {
    eyebrow: "About Khmer GRS Academy",
    title: "Cambodia's geospatial education and technology hub",
    lead: "Khmer GRS Academy is dedicated to Geographic Information Systems, Remote Sensing, and geospatial technologies. Founded in 2020, KGA makes professional geospatial education accessible through the Khmer language while maintaining international standards.",
    intro: "Today, KGA brings together education, software development, open data, research, and professional consulting to support students, government agencies, private companies, NGOs, and GIS professionals across Cambodia.",
    logoAlt: "Khmer GRS Academy logo",
    ctaCourses: "Explore Courses",
    ctaOpen: "OpenKGA Resources",
    ctaProject: "Recent Projects",
    ctaContact: "Contact KGA",
    stats: [
      ["2020", "Founded"],
      ["GIS", "Core expertise"],
      ["Khmer", "Learning language"],
    ],
    missionEyebrow: "Our Mission",
    missionTitle: "Transform knowledge into practical workplace skills.",
    mission: "We believe geospatial technology should not be limited to specialists. Our mission is to empower Cambodian professionals with practical GIS knowledge, industry-standard workflows, and modern technologies that solve real-world problems.",
    missionPoints: [
      "Practical GIS knowledge for real workplace needs",
      "Khmer-language access with international standards",
      "Courses, tools, tutorials, and resources built for applied skill",
    ],
    whatTitle: "What We Do",
    whatLead: "KGA has grown beyond a traditional training center into a complete geospatial ecosystem.",
    pillars: [
      ["Professional GIS Education", "Project-based training with real datasets and workflows used in government, engineering, environmental management, utilities, agriculture, land administration, and urban planning."],
      ["GIS Software Development", "Productivity tools for ArcGIS Pro, workflow automation, cadastral mapping, topology validation, data quality assurance, conversion, and data management."],
      ["Open Geospatial Resources", "Through OpenKGA, we publish datasets, tutorials, technical articles, documentation, workflow guides, and GIS best practices for Cambodia's growing GIS community."],
      ["GIS Consulting & Services", "We help organizations with GIS databases, spatial data collection, cleaning, quality control, automation, cartography, spatial analysis, remote sensing, and customized solutions."],
    ],
    trainingTitle: "Training Areas",
    trainingLead: "Our courses build practical competence step by step, from beginner foundations to professional workflows.",
    training: ["ArcGIS Pro", "ArcGIS", "QGIS", "Remote Sensing", "Google Earth Engine", "Spatial Analysis", "Python & ArcPy Automation", "Cartography and Map Production", "GIS Database Design", "Enterprise GIS Workflows"],
    philosophyEyebrow: "Our Teaching Philosophy",
    philosophyTitle: "Learning GIS should mirror real GIS practice.",
    philosophy: "Rather than teaching isolated software functions, we teach complete workflows that students can confidently apply in their careers.",
    philosophyPoints: ["Industry-standard workflows", "Hands-on laboratory exercises", "Real-world case studies", "Professional data management", "Automation and productivity", "Critical thinking and problem solving", "Continuous curriculum improvement"],
    innovationTitle: "Continuous Innovation",
    innovation: "The geospatial industry evolves rapidly, and so do we. KGA invests in new GIS software, educational content, online learning, emerging geospatial technologies, AI in GIS workflows, and Cambodia's digital transformation.",
    communityTitle: "Building Cambodia's Geospatial Community",
    community: "Our vision extends beyond classrooms. We aim to build a strong community where GIS professionals, students, researchers, developers, and organizations learn from one another, share knowledge, and collaborate on Cambodia's geographic challenges.",
    visionEyebrow: "Our Vision",
    visionTitle: "To become Cambodia's leading geospatial education and technology platform.",
    vision: "We empower individuals and organizations through professional GIS training, innovative software solutions, and accessible geospatial knowledge.",
    visionAction: "Start a Conversation",
  },
  km: {
    eyebrow: "អំពី Khmer GRS Academy",
    title: "មជ្ឈមណ្ឌលអប់រំ និងបច្ចេកវិទ្យាភូមិសាស្ត្រឌីជីថលនៅកម្ពុជា",
    lead: "Khmer GRS Academy ផ្តោតលើប្រព័ន្ធព័ត៌មានភូមិសាស្ត្រ GIS, Remote Sensing និងបច្ចេកវិទ្យាភូមិសាស្ត្រឌីជីថល។ បង្កើតឡើងក្នុងឆ្នាំ 2020 KGA ធ្វើឱ្យការអប់រំភូមិសាស្ត្រវិជ្ជាជីវៈអាចចូលដំណើរការបានតាមរយៈភាសាខ្មែរ និងរក្សាស្តង់ដារអន្តរជាតិ។",
    intro: "សព្វថ្ងៃនេះ KGA រួមបញ្ចូលការអប់រំ ការអភិវឌ្ឍកម្មវិធី ទិន្នន័យបើកចំហ ការស្រាវជ្រាវ និងសេវាកម្មប្រឹក្សាវិជ្ជាជីវៈ ដើម្បីគាំទ្រសិស្ស ស្ថាប័នរដ្ឋ ក្រុមហ៊ុនឯកជន អង្គការ និងអ្នកជំនាញ GIS នៅកម្ពុជា។",
    logoAlt: "ឡូហ្គោ Khmer GRS Academy",
    ctaCourses: "មើលវគ្គសិក្សា",
    ctaOpen: "ធនធាន OpenKGA",
    ctaProject: "គម្រោងថ្មីៗ",
    ctaContact: "ទាក់ទង KGA",
    stats: [
      ["2020", "ឆ្នាំបង្កើត"],
      ["GIS", "ជំនាញស្នូល"],
      ["ខ្មែរ", "ភាសាសិក្សា"],
    ],
    missionEyebrow: "បេសកកម្មរបស់យើង",
    missionTitle: "បម្លែងចំណេះដឹងទៅជាជំនាញអនុវត្តក្នុងការងារ។",
    mission: "យើងជឿថាបច្ចេកវិទ្យាភូមិសាស្ត្រឌីជីថលមិនគួរត្រូវបានកំណត់សម្រាប់តែអ្នកជំនាញនោះទេ។ បេសកកម្មរបស់យើងគឺផ្តល់អំណាចដល់អ្នកជំនាញកម្ពុជាជាមួយចំណេះដឹង GIS អនុវត្ត លំហូរការងារតាមស្តង់ដារឧស្សាហកម្ម និងបច្ចេកវិទ្យាទំនើបសម្រាប់ដោះស្រាយបញ្ហាពិត។",
    missionPoints: [
      "ចំណេះដឹង GIS អនុវត្តសម្រាប់តម្រូវការការងារពិត",
      "ការសិក្សាជាភាសាខ្មែរ ជាមួយស្តង់ដារអន្តរជាតិ",
      "វគ្គសិក្សា ឧបករណ៍ មេរៀន និងធនធានសម្រាប់ជំនាញអនុវត្ត",
    ],
    whatTitle: "អ្វីដែលយើងធ្វើ",
    whatLead: "KGA បានក្លាយជាប្រព័ន្ធអេកូស៊ីស្ទែមភូមិសាស្ត្រឌីជីថលមួយ ដែលលើសពីមជ្ឈមណ្ឌលបណ្តុះបណ្តាលធម្មតា។",
    pillars: [
      ["ការអប់រំ GIS វិជ្ជាជីវៈ", "ការបណ្តុះបណ្តាលផ្អែកលើគម្រោងអនុវត្ត ដោយប្រើទិន្នន័យពិត និងលំហូរការងារដែលប្រើក្នុងវិស័យរដ្ឋ វិស្វកម្ម បរិស្ថាន កសិកម្ម រដ្ឋបាលដីធ្លី និងផែនការទីក្រុង។"],
      ["ការអភិវឌ្ឍកម្មវិធី GIS", "ឧបករណ៍បង្កើនផលិតភាពសម្រាប់ ArcGIS Pro ការធ្វើស្វ័យប្រវត្តិកម្ម ការងារផែនទីកាដាស្ត្រ ការត្រួតពិនិត្យ topology ការធានាគុណភាពទិន្នន័យ និងការគ្រប់គ្រងទិន្នន័យ។"],
      ["ធនធានភូមិសាស្ត្របើកចំហ", "តាមរយៈ OpenKGA យើងផ្សព្វផ្សាយទិន្នន័យ មេរៀន អត្ថបទបច្ចេកទេស ឯកសារ មគ្គុទ្ទេសក៍លំហូរការងារ និងការអនុវត្តល្អៗសម្រាប់សហគមន៍ GIS នៅកម្ពុជា។"],
      ["សេវាកម្មប្រឹក្សា និងវិជ្ជាជីវៈ GIS", "យើងជួយអង្គការនានាជាមួយមូលដ្ឋានទិន្នន័យ GIS ការប្រមូលទិន្នន័យលំហ ការសម្អាត និងត្រួតពិនិត្យគុណភាព ការធ្វើស្វ័យប្រវត្តិកម្ម ផលិតផែនទី វិភាគលំហ និង Remote Sensing។"],
    ],
    trainingTitle: "ផ្នែកបណ្តុះបណ្តាល",
    trainingLead: "វគ្គសិក្សារបស់យើងបង្កើតសមត្ថភាពអនុវត្តជាដំណាក់កាល ចាប់ពីមូលដ្ឋានដល់លំហូរការងារវិជ្ជាជីវៈ។",
    training: ["ArcGIS Pro", "ArcGIS", "QGIS", "Remote Sensing", "Google Earth Engine", "Spatial Analysis", "Python & ArcPy Automation", "Cartography and Map Production", "GIS Database Design", "Enterprise GIS Workflows"],
    philosophyEyebrow: "ទស្សនៈបង្រៀនរបស់យើង",
    philosophyTitle: "ការរៀន GIS គួរតែស្រដៀងនឹងការអនុវត្ត GIS ក្នុងការងារពិត។",
    philosophy: "យើងមិនបង្រៀនតែមុខងារកម្មវិធីដាច់ដោយឡែកនោះទេ។ យើងបង្រៀនលំហូរការងារពេញលេញ ដែលសិស្សអាចយកទៅប្រើក្នុងអាជីពដោយមានទំនុកចិត្ត។",
    philosophyPoints: ["លំហូរការងារតាមស្តង់ដារឧស្សាហកម្ម", "លំហាត់អនុវត្តផ្ទាល់", "ករណីសិក្សាពិតប្រាកដ", "ការគ្រប់គ្រងទិន្នន័យវិជ្ជាជីវៈ", "ស្វ័យប្រវត្តិកម្ម និងផលិតភាព", "ការគិតវិភាគ និងដោះស្រាយបញ្ហា", "ការកែលម្អកម្មវិធីសិក្សាបន្តបន្ទាប់"],
    innovationTitle: "នវានុវត្តន៍បន្តបន្ទាប់",
    innovation: "ឧស្សាហកម្មភូមិសាស្ត្រឌីជីថលផ្លាស់ប្តូរយ៉ាងលឿន ហើយយើងក៏បន្តអភិវឌ្ឍដូចគ្នា។ KGA វិនិយោគលើកម្មវិធី GIS ថ្មីៗ មាតិកាអប់រំ ការសិក្សាអនឡាញ បច្ចេកវិទ្យាថ្មីៗ AI ក្នុងលំហូរការងារ GIS និងការផ្លាស់ប្តូរឌីជីថលនៅកម្ពុជា។",
    communityTitle: "កសាងសហគមន៍ភូមិសាស្ត្រឌីជីថលនៅកម្ពុជា",
    community: "ចក្ខុវិស័យរបស់យើងលើសពីថ្នាក់រៀន។ យើងចង់កសាងសហគមន៍ដែលអ្នកជំនាញ GIS សិស្ស អ្នកស្រាវជ្រាវ អ្នកអភិវឌ្ឍ និងអង្គការនានាអាចរៀនពីគ្នា ចែករំលែកចំណេះដឹង និងសហការដោះស្រាយបញ្ហាភូមិសាស្ត្ររបស់កម្ពុជា។",
    visionEyebrow: "ចក្ខុវិស័យរបស់យើង",
    visionTitle: "ក្លាយជាវេទិកាអប់រំ និងបច្ចេកវិទ្យាភូមិសាស្ត្រឌីជីថលឈានមុខគេនៅកម្ពុជា។",
    vision: "យើងផ្តល់អំណាចដល់បុគ្គល និងអង្គការតាមរយៈការបណ្តុះបណ្តាល GIS វិជ្ជាជីវៈ ដំណោះស្រាយកម្មវិធីនវានុវត្តន៍ និងចំណេះដឹងភូមិសាស្ត្រដែលងាយចូលដំណើរការ។",
    visionAction: "ចាប់ផ្តើមពិភាក្សា",
  },
};

const pillarIcons = [GraduationCap, BrainCircuit, Database, Handshake];
const storyIcons = [Lightbulb, Users];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

function FadeIn({ children, className = "", delay = 0 }) {
  return (
    <m.div {...fade} transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </m.div>
  );
}

function SectionHeader({ eyebrow, title, lead, align = "center" }) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-xl"}>
      {eyebrow ? (
        <span className="mb-4 inline-block rounded-[5px] border border-brand-orange/20 bg-brand-orange/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-brand-orange">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-2xl font-800 leading-[1.5] text-brand-text dark:text-white md:text-4xl">{title}</h2>
      <div className={`mt-4 h-1.5 w-16 rounded-full bg-brand-orange ${center ? "mx-auto" : ""}`} />
      {lead ? <p className="mt-5 text-base leading-[1.9] text-brand-text/65 dark:text-gray-400 md:text-lg">{lead}</p> : null}
    </div>
  );
}

const Glow = ({ grid = 48 }) => (
  <>
    <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
    <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
    <div
      className="absolute inset-0 opacity-[0.07]"
      style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: `${grid}px ${grid}px` }}
    />
  </>
);

const primaryBtn =
  "group inline-flex items-center justify-center gap-2 rounded-sm bg-brand-orange px-8 py-3.5 font-display font-700 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all hover:-translate-y-0.5 hover:bg-brand-orange-hover";
const ghostLight =
  "inline-flex items-center justify-center gap-2 rounded-sm px-8 py-3.5 font-display font-700 text-white ring-2 ring-white/30 transition-all hover:bg-white/10 hover:ring-white/60";

export default function About() {
  const { language } = useLanguage();
  const text = copy[language === "en" ? "en" : "km"];

  return (
    <div data-language-switch className="overflow-hidden">
      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue pb-16 pt-28 md:pb-24 md:pt-36">
        <Glow />
        <div className="custom-screen relative text-center">
          <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[15px] bg-white p-3 shadow-2xl">
              <Image src={kgaLogo} alt={text.logoAlt} className="h-full w-full object-contain" priority />
            </div>
            <span className="mb-4 inline-block rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">
              {text.eyebrow}
            </span>
            <h1 className="mx-auto max-w-4xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              {text.title}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-[1.9] text-white/80 md:text-lg">{text.lead}</p>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-[1.9] text-white/65 md:text-base">{text.intro}</p>

            <ul className="mx-auto mt-10 grid max-w-3xl divide-y divide-white/10 overflow-hidden rounded-[10px] bg-white/[0.07] ring-1 ring-white/15 backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {text.stats.map(([value, label]) => (
                <li key={label} className="px-5 py-4">
                  <p className="font-display text-2xl font-900 text-brand-orange">{value}</p>
                  <p className="mt-0.5 text-sm font-display font-700 text-white/80">{label}</p>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/courses" className={primaryBtn}>
                {text.ctaCourses}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/project" className={ghostLight}>{text.ctaProject}</Link>
              <Link href="/openkga" className={ghostLight}>{text.ctaOpen}</Link>
            </div>
          </m.div>
        </div>
      </section>

      {/* ───── Mission ───── */}
      <SectionWrapper>
        <div className="custom-screen">
          <FadeIn><SectionHeader eyebrow={text.missionEyebrow} title={text.missionTitle} lead={text.mission} /></FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {text.missionPoints.map((point, index) => (
              <FadeIn key={point} delay={index * 0.08}>
                <div className="tool-card relative h-full overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-white/5">
                  <span className="absolute -right-2 -top-4 select-none font-display text-7xl font-900 text-brand-orange/10">{String(index + 1).padStart(2, "0")}</span>
                  <CheckCircle2 className="relative mb-4 h-6 w-6 text-brand-orange" />
                  <p className="relative text-sm font-display font-700 leading-[1.9] text-brand-text/85 dark:text-gray-200">{point}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ───── What we do ───── */}
      <section className="bg-brand-blue/[0.04] py-16 dark:bg-white/[0.02] md:py-24">
        <div className="custom-screen">
          <FadeIn><SectionHeader title={text.whatTitle} lead={text.whatLead} /></FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {text.pillars.map(([title, body], index) => {
              const Icon = pillarIcons[index];
              return (
                <FadeIn key={title} delay={(index % 2) * 0.08}>
                  <article className="group relative h-full overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-7 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5">
                    <div className="absolute left-0 top-0 h-1.5 w-full bg-brand-orange" />
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[5px] bg-brand-blue text-white"><Icon className="h-6 w-6" /></span>
                    <h3 className="mt-5 font-display text-xl font-800 leading-[1.6] text-brand-text dark:text-white">{title}</h3>
                    <p className="mt-3 text-sm leading-[1.9] text-brand-text/70 dark:text-gray-300">{body}</p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── Training areas ───── */}
      <SectionWrapper>
        <div className="custom-screen grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <FadeIn><SectionHeader align="left" title={text.trainingTitle} lead={text.trainingLead} /></FadeIn>
          <div className="grid gap-3 sm:grid-cols-2">
            {text.training.map((area, index) => (
              <FadeIn key={area} delay={index * 0.03}>
                <div className="flex min-h-14 items-center gap-3 rounded-[10px] border border-brand-blue/10 bg-white px-4 py-3 shadow-sm dark:border-white/10 dark:bg-white/5">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[5px] bg-brand-orange/10 text-brand-orange"><Layers3 className="h-5 w-5" /></span>
                  <span className="text-sm font-display font-700 text-brand-text dark:text-white">{area}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ───── Teaching philosophy ───── */}
      <section className="bg-brand-blue/[0.04] py-16 dark:bg-white/[0.02] md:py-24">
        <div className="custom-screen">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
              <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
              <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
                <div>
                  <span className="mb-4 inline-block rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">{text.philosophyEyebrow}</span>
                  <h2 className="font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">{text.philosophyTitle}</h2>
                  <p className="mt-5 text-base leading-[1.9] text-white/75 md:text-lg">{text.philosophy}</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {text.philosophyPoints.map((point) => (
                    <li key={point} className="flex items-center gap-3 rounded-[10px] bg-white/[0.07] px-4 py-3 ring-1 ring-white/15 backdrop-blur-sm">
                      <Target className="h-5 w-5 flex-none text-brand-orange" />
                      <span className="text-sm font-display font-600 leading-[1.7] text-white/90">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ───── Innovation & community ───── */}
      <SectionWrapper>
        <div className="custom-screen grid gap-6 md:grid-cols-2">
          {[[text.innovationTitle, text.innovation], [text.communityTitle, text.community]].map(([title, body], index) => {
            const Icon = storyIcons[index];
            return (
              <FadeIn key={title} delay={index * 0.1}>
                <article className="h-full rounded-[15px] border border-brand-blue/10 bg-white p-7 shadow-lg dark:border-white/10 dark:bg-white/5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-[5px] bg-brand-orange/10 text-brand-orange"><Icon className="h-6 w-6" /></span>
                  <h2 className="mt-5 font-display text-2xl font-900 leading-[1.5] text-brand-text dark:text-white">{title}</h2>
                  <p className="mt-4 text-sm leading-[1.9] text-brand-text/70 dark:text-gray-300">{body}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ───── Vision ───── */}
      <section className="pb-16 md:pb-24">
        <div className="custom-screen">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
              <Glow grid={40} />
              <div className="relative text-center">
                <span className="mb-4 inline-block rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">{text.visionEyebrow}</span>
                <h2 className="mx-auto max-w-4xl font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-5xl md:leading-[1.45]">{text.visionTitle}</h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.9] text-white/75 md:text-lg">{text.vision}</p>
                <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <Link href="/contact" className={primaryBtn}>
                    {text.visionAction}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/courses" className={ghostLight}>
                    <BookOpen className="h-4 w-4" />{text.ctaCourses}
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
