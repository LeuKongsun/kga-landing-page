'use client'
import argis from "../../../../public/logos/arcgis.png";
import arcgisPro from "../../../../public/logos/arcgis-pro-single.png";
import qgis from "../../../../public/logos/qgis.png";
import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { TELEGRAM_URL } from "../CourseAd/shared";

const courses = [
  {
    icon: argis,
    title: "ArcGIS",
    desc: "នៅក្នុងវគ្គសិក្សានេះ អ្នកនឹងរៀនពីរបៀបបង្កើតផែនទី វិភាគទិន្នន័យ និងស្វ័យប្រវត្តិកម្មលំហូរការងារដោយប្រើ ArcGIS ។ មិនថាអ្នកជាសិស្សថ្មី ឬធ្លាប់មានបទពិសោធន៍ខ្លះៗ វគ្គសិក្សានេះផ្តល់ឱ្យអ្នកនូវជំនាញដែលអ្នកត្រូវការដើម្បីទទួលបានជោគជ័យក្នុងវិស័យភូមិសាស្រ្តមួយនេះ។",
    alt: "argis",
    href: "/course-announcement",
  },
  {
    icon: qgis,
    title: "QGIS",
    desc: "គឺជាកម្មវិធី GIS ឥតគិតថ្លៃ និងបើកចំហទៅកាន់អ្នកប្រើប្រាស់។ នៅក្នុងវគ្គសិក្សានេះ អ្នកនឹងរៀនពីរបៀបប្រើប្រាស់ QGIS ដើម្បីបង្កើតផែនទី វិភាគទិន្នន័យ និងធ្វើការវិភាគលើលំហ។ វគ្គសិក្សានេះអាចរៀនបានទាំងអ្នកមិនចេះសោះ និងអ្នកដែលមានបទពិសោធន៍ខ្លះៗរួចហើយ។",
    alt: "qgis",
    href: "/course-announcement/qgis-basic",
  },
  {
    icon: arcgisPro,
    title: "ArcGIS Pro",
    desc: "ArcGIS Pro គឺជាកម្មវិធី GIS ចុងក្រោយ និងទំនើបបំផុតរបស់ Esri ។ នៅក្នុងវគ្គសិក្សានេះ អ្នកនឹងរៀនពីរបៀបប្រើប្រាស់ ArcGIS Pro ដើម្បីបង្កើត និងវិភាគផែនទី 2D និង 3D ធ្វើការវិភាគលើលំហ និងចែករំលែកការងាររបស់អ្នកជាមួយអ្នកដទៃ។",
    alt: "arcgisPro",
    href: "/course-announcement/arcgis-pro-basic",
  },
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

const Arrow = () => (
  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const primaryBtn =
  "group inline-flex items-center justify-center gap-2 rounded-sm bg-brand-orange px-8 py-3.5 font-display font-700 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover";

const Eyebrow = ({ children, light }) => (
  <span className={`mb-4 inline-block rounded-[5px] border px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider ${light ? "border-white/20 bg-white/10 text-white" : "border-brand-orange/20 bg-brand-orange/10 text-brand-orange"}`}>
    {children}
  </span>
);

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

const Courses = ({ standalone = false }) => (
  <div id="courses">
    {standalone && (
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue pb-16 pt-28 md:pb-24 md:pt-36">
        <Glow />
        <div className="custom-screen relative text-center">
          <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Eyebrow light>វគ្គសិក្សា</Eyebrow>
            <h1 className="mx-auto max-w-3xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              មុខវិជ្ជាដែលយើង<span className="text-brand-orange">បង្រៀន</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              រៀនកម្មវិធី GIS ពីមូលដ្ឋានគ្រឹះ រហូតដល់ការវិភាគកម្រិតខ្ពស់ ជាមួយក្រុមគ្រូ Khmer GRS Academy។
            </p>
            <div className="mt-9 flex justify-center">
              <Link href="/course-announcement" className={primaryBtn}>
                ចុចមើលវគ្គសិក្សារបស់យើង
                <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>
              </Link>
            </div>
          </m.div>
        </div>
      </section>
    )}

    <section className="py-16 md:py-24">
      <div className="custom-screen">
        {!standalone && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-2xl font-800 leading-[1.5] text-brand-text dark:text-white md:text-4xl">មុខវិជ្ជាដែលយើងបង្រៀន</h2>
            <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-brand-orange" />
          </div>
        )}

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((item, idx) => (
            <m.li
              key={item.title}
              {...fade}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-7 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
            >
              <div className="absolute left-0 top-0 h-1.5 w-full bg-brand-orange" />
              <span className="absolute -right-2 -top-4 select-none font-display text-7xl font-900 text-brand-orange/10">{String(idx + 1).padStart(2, "0")}</span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-[5px] bg-brand-blue/8 p-3 dark:bg-brand-orange/10">
                <Image src={item.icon} alt={item.alt} className="h-full w-full object-contain" />
              </span>
              <h3 className="relative mt-5 font-display text-xl font-900 leading-[1.5] text-brand-text dark:text-white">{item.title}</h3>
              <p className="relative mt-3 text-sm leading-[1.9] text-brand-text/70 dark:text-gray-300">{item.desc}</p>
              {standalone && (
                <Link
                  href={item.href}
                  className="relative mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-display font-700 text-brand-orange"
                >
                  មើលព័ត៌មានលម្អិត
                  <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>
                </Link>
              )}
            </m.li>
          ))}
        </ul>

        {!standalone && (
          <m.div {...fade} transition={{ duration: 0.6, delay: 0.3 }} className="mt-12 flex justify-center">
            <Link href="/course-announcement" className={primaryBtn}>
              <span>ចុចមើលវគ្គសិក្សារបស់យើង</span>
              <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>
            </Link>
          </m.div>
        )}
      </div>
    </section>

    {standalone && (
      <section className="pb-16 md:pb-24">
        <div className="custom-screen">
          <m.div {...fade} className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
            <Glow grid={40} />
            <div className="relative text-center">
              <h2 className="mx-auto max-w-3xl font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">
                ត្រៀមខ្លួនចាប់ផ្តើមរៀន GIS ហើយឬនៅ?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                មើលព័ត៌មានលម្អិតនៃវគ្គសិក្សានីមួយៗ ឬទាក់ទងយើងតាម Telegram ដើម្បីចុះឈ្មោះ។
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link href="/course-announcement" className={primaryBtn}>
                  មើលវគ្គសិក្សាទាំងអស់
                  <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>
                </Link>
                <Link href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-sm px-8 py-3.5 font-display font-700 text-white ring-2 ring-white/30 transition-all hover:bg-white/10 hover:ring-white/60">
                  ចុះឈ្មោះតាម Telegram
                </Link>
              </div>
            </div>
          </m.div>
        </div>
      </section>
    )}
  </div>
);

export default Courses;
