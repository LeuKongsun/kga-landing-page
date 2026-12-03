'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionWrapper from "../../SectionWrapper";
import sowathWilly from '../../../../public/students/sowath_willy.jpg'
import sabOur from '../../../../public/students/sab_our.jpg'
import yunSaknika from '../../../../public/students/yun_saknika.jpg'
import sreyJokjey from '../../../../public/students/srey_jokjey.jpg'
import chhay from '../../../../public/students/chhay.jpeg'
import veayo from '../../../../public/students/veayo.jpeg'
import { m } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Quote } from "lucide-react"

const Testimonials = ({ standalone = false }) => {
  const testimonials = [
    {
      avatar: chhay,
      name: "ឆេង ហុងឆាយ",
      title: "និស្សិត | ITC, ហាត់ការ ODC",
      quote: "ខ្ញុំធ្លាប់ជាសិស្សអាហារូបករណ៏នៅ KGA ជំនាន់ទី១ ខ្ញុំពិតជារំភេីបមែនទែនដែលបានជាប់អាហារូបករណ៏ជំនាន់ទី១នៅ KGA។ ក្រោយមកខ្ញុំក៏ក្លាយជំនួយការគ្រូបង្រៀននៅទីនេះ ដោយខ្ញុំធ្លាប់ជាសិស្សឆ្នើម។ ខ្ញុំក៏បាននឹងកំពុងបង្រៀនថ្នាក់អាហារូបករណ៍ទៅកាន់សិស្សជំនាន់ក្រោយៗផងដែរ។ ខ្ញុំរីករាយជាមួយការសិក្សានៅទីនេះ ហើយខ្ញុំពិតជាត្រេកអរជាមួយនឹងឱកាសដែលខ្ញុំទទួលបាន។ Shout out to all KGA Team.",
    },
    {
      avatar: sowathWilly,
      name: "សុវត្ថិ វាលី",
      title: "និស្សិត | TSI",
      quote: "ក្រោយបញ្ចប់ការសិក្សារបស់ខ្ញុំក្នុងវគ្គសិក្សាការផលិតផែនទី ខ្ញុំបានយល់ដឹងច្រើនអំពីការប្រើប្រាស់ឧបករណ៍(tools)ផ្សេងៗនិង command ជាច្រើនដើម្បីបង្កើតផែនទីដ៏ល្អ និងត្រឹមត្រូវ។ ខ្ញុំទទួលបានជំនាញសំខាន់ៗក្នុងការប្រើប្រាស់ Arcmap និង ArcGIS Pro ដូចជា ចំណេះដឹងទិន្នន័យផែនទី បង្កើតនិងកែសម្រួលផែនទី វិភាគទិន្នន័យភូមិសាស្រ្ត ជាដើម។ ខ្ញុំបានសង្កេតឃើញថាក្រោយពីខ្ញុំបានបញ្ចប់វគ្គសិក្សាពី khmer GRS Academy បានធ្វើអោយខ្ញុំទទួលបានចំណះដឹងច្បាស់ៗ ដើម្បីជាប្រយោជន៍ក្នុងការសិក្សា និងការងារនាពេលអនាគត។",
    },
    {
      avatar: sabOur,
      name: "សាប អួ",
      title: "និស្សិត | RUPP",
      quote: "ខ្ញុំពិតមានសំណាងដែលទទួលបានឱកាសចូលរៀននៅសាលា Khmer GIS Academy។ ការបង្រៀនរបស់លោកគ្រូល្អ ច្បាស់ៗ ងាយយល់ ទោះបីជាអ្នកចាប់ផ្តើមថ្មីក៏អាចរៀនបាន និងឆាប់ចាប់បានផងដែរ។ ការបង្រៀនរបស់លោកគ្រូពិតជាល្អ មានកិច្ចការផ្ទះ និងលំហាត់ជាច្រើនដែលដាក់អោយធ្វើ។ មានទិន្នន័យល្អៗ ជាពិសេសចំពោះអ្នកដែលធ្វើការងារខាងវិស័យដីឡូតិ៍ វិស័យយោធា វិស័យរដ្ឋបាល វិស័យអចនទ្រព្យជាដើម។ ក្រោយពេលដែលខ្ញុំបានបញ្ចប់ការសិក្សា ខ្ញុំក៏បានចូលធ្វើការងារស្ម័គ្រចិត្តផ្នែក GIS ហើយក៏ឃើញថាអ្វីដែលខ្ញុំបានរៀននៅ KGA គឺត្រឹមត្រូវច្រើនជាមួយនឹងការងារជាក់ស្តែង។",
    },
    {
      avatar: yunSaknika,
      name: "យន់ សក្តិនិកា",
      title: "និស្សិត | TSI",
      quote: "ខ្ញុំបានសិក្សាកម្មវិធីArcGis Pro រយៈពេល៧សប្ដាហ៍ ដែលនេះជាជំនាញថ្មីមួយសម្រាប់រូបខ្ញុំក្នុងការសិក្សាលើផែនទី និងទិន្នន័យភូមិសាស្រ្ត។ ហើយបន្ទាប់ពីបញ្ចប់ការសិក្សាលើកម្មវិធី ArcGis Pro នេះរួច ខ្ញុំបានទទួលនូវចំណេះដឹង និងប្រយោជន៍ជាច្រើន។ ArcGIS Pro បំផុសឱ្យខ្ញុំចង់ចេះ ចង់ដឹងបន្ថែមអំពីការវិភាគទិន្នន័យ និងការបង្កើតផែនទី ឬក៏ការសិក្សាបន្ថែមអំពី GIS ទូទៅ។ វាកម្មវិធីដ៏ខ្លាំងមួយដែលអាចជួយខ្ញុំក្នុងការវិភាគទិន្នន័យភូមិសាស្រ្តល្អ និងមានប្រយោជន៍ដូចជាការតាមដានបរិស្ថាន ឬការរៀបចំផែនទីសង្គម។ កម្មវិធីនេះបានបំផុសស្មារតីរបស់ខ្ញុំក្នុងការអភិវឌ្ឍន៍ជំនាញឱ្យកាន់តែខ្ពស់បន្ថែមទៀត។",
    },
    {
      avatar: sreyJokjey,
      name: "ស្រី ជោគជ័យ",
      title: "និស្សិត | RUPP",
      quote: "បន្ទាប់ពីខ្ញុំបានបញ្ចប់ ArcMap និង QGIS ជាមួយនឹងសាលា Khmer GRS  Academy ខ្ញុំអាចយកវាមកធ្វើផែនទីផ្សេងៗទៅតាមតម្រូវការបាន។ នេះក៏ដោយសារតែការបង្រៀនរបស់លោកគ្រូនៅ Khmer GRS  Academy បានបង្រៀនដោយយកចិត្តទុកដាក់ ពន្យល់ក្បោះក្បាយច្បាស់ល្អទៅលើ Tool និងមុខងារនីមួយៗនៅក្នុងកម្មវីធី ហើយក៏មានមេរៀនគ្រប់គាន់ក្នុងការបង្រៀនផងដែរ។ ក្នុងឱកាសនេះខ្ញុំបាទសូមអរគុណលោកគ្រូដែលបានបង្ហាត់បង្រៀនដល់រូបខ្ញុំ និងនិស្សិតផ្សេងៗទៀត។ សូមជួនពរលោកគ្រូនៅក្នុងសាលា Khmer GRS  Academy ទាំងអស់ជួបតែសេចក្តីសុខសេចក្តីចម្រើន។",
    },
    {
      avatar: veayo,
      name: "សោន វាយោ",
      title: "និស្សិត | RUPP",
      quote: "ក្នុងនាមខ្ញុំជាកូនសិស្សដែលធ្លាប់បានសិក្សារៀនសូត្រនៅក្នុងសាលា Khmer GRS Academy ខ្ញុំពិតជាពេញចិត្តខ្លាំងណាស់សម្រាប់កាផ្ដល់ឱកាសឲ្យសិស្សានុសិស្សបានសិក្សាអំពីជំនាញ GIS ដែលជាជំនាញមួយដែលពេញនិយមនៅក្នុងវិស័យឌីជីថល។ នៅក្នុងកាបង្រៀនរបស់លោកគ្រូគឺពិតជាល្អក្នុងការពន្យល់មេរៀនយ៉ាងក្បោះក្បាយដល់សិស្សានុសិស្ស និងបានយកចិត្តទុកដាក់ដល់សិស្សានុសិស្សគ្រាប់ៗគ្នា មិនតែប៉ុណ្ណោះលោគ្រូក៏បានលើកទឹកចិត្តឲ្យកូនសិស្សប្រឹងសិក្សារៀនសូ្រត។ ជាចុងក្រោយខ្ញុំសូមអរគុណដល់លោកគ្រូ  សូមឲ្យលោកគ្រូជួបតែសំណាងល្អនៅក្នុងជីវិត។",
    },
  ];


  const cardsPerPage = 3;
  const pageCount = Math.ceil(testimonials.length / cardsPerPage);
  const [activePage, setActivePage] = useState(0);
  const visibleTestimonials = testimonials.slice(
    activePage * cardsPerPage,
    activePage * cardsPerPage + cardsPerPage
  );

  const showPrevious = () => {
    setActivePage((currentPage) => (currentPage === 0 ? pageCount - 1 : currentPage - 1));
  };

  const showNext = () => {
    setActivePage((currentPage) => (currentPage === pageCount - 1 ? 0 : currentPage + 1));
  };
  if (standalone) {
    return (
      <div id="testimonials">
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }}
          />
          <div className="custom-screen relative text-center">
            <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="mb-4 inline-block rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">
                សិស្សរបស់យើង
              </span>
              <h1 className="mx-auto max-w-3xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
                <span className="text-brand-orange">មតិ</span>សិស្សរបស់យើង
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                យើងតែងតែយកចិត្តទុកដាក់ទៅលើការបញ្ចេញមតិ និងការរិះគន់ស្ថាបនា ដើម្បីស្វែងរកភាពរីកចម្រើនទៅមុខ
              </p>
              <dl className="mx-auto mt-10 inline-flex divide-x divide-white/15 rounded-[15px] border border-white/15 bg-white/10 px-2 py-4 backdrop-blur-md">
                <div className="px-6 sm:px-10">
                  <dd className="font-display text-2xl font-900 text-brand-orange md:text-3xl">{testimonials.length}</dd>
                  <dt className="mt-1 text-xs text-white/70 md:text-sm">មតិសិស្ស</dt>
                </div>
                <div className="px-6 sm:px-10">
                  <dd className="font-display text-2xl font-900 text-brand-orange md:text-3xl">ArcGIS · QGIS</dd>
                  <dt className="mt-1 text-xs text-white/70 md:text-sm">កម្មវិធីដែលបានរៀន</dt>
                </div>
              </dl>
            </m.div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="custom-screen">
            <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item, idx) => (
                <m.li
                  key={item.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
                  className="group relative flex flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-6 pt-7 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
                >
                  <div className="absolute left-0 top-0 h-1.5 w-full bg-brand-orange" />
                  <Quote className="absolute right-6 top-8 h-8 w-8 text-brand-orange/20" aria-hidden="true" />
                  <figure className="relative z-10 flex flex-1 flex-col">
                    <div className="mb-5 flex items-center gap-x-4">
                      <Image
                        src={item.avatar}
                        className="h-14 w-14 rounded-full border-2 border-brand-orange/40 object-cover"
                        alt={item.name}
                      />
                      <div>
                        <span className="block font-display text-lg font-800 text-brand-text dark:text-white">{item.name}</span>
                        <span className="mt-0.5 block text-xs font-display font-700 text-brand-orange">{item.title}</span>
                      </div>
                    </div>
                    <blockquote>
                      <p className="text-sm italic leading-[1.9] text-brand-text/70 dark:text-gray-300">&quot;{item.quote}&quot;</p>
                    </blockquote>
                  </figure>
                </m.li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pb-16 md:pb-24">
          <div className="custom-screen">
            <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
              <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
              <div className="relative text-center">
                <h2 className="mx-auto max-w-3xl font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">
                  ចង់ក្លាយជាសិស្សបន្ទាប់របស់យើងទេ?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                  ចូលរួមវគ្គសិក្សា GIS របស់យើង ហើយចាប់ផ្តើមជំនាញថ្មីរបស់អ្នកថ្ងៃនេះ។
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/courses"
                    className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 font-display text-base font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                  >
                    មើលវគ្គសិក្សា
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 rounded-sm border border-white/30 bg-white/10 px-9 py-4 font-display text-base font-800 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    ទាក់ទងយើងខ្ញុំ
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <SectionWrapper id="testimonials">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 relative pb-4">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 blur-[100px] -z-10 rounded-full hidden lg:block"></div>
        <div className="max-w-2xl sm:text-center md:mx-auto mb-16">
          <m.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-800 leading-[1.4] text-brand-text dark:text-white"
          >
            មតិសិស្សរបស់យើង
          </m.h2>
          <p className="text-lg text-brand-text/60 dark:text-gray-400 font-body max-w-xl mx-auto leading-relaxed">
            យើងតែងតែយកចិត្តទុកដាក់ទៅលើការបញ្ចេញមតិ និងការរិះគន់ស្ថាបនា ដើម្បីស្វែងរកភាពរីកចម្រើនទៅមុខ
          </p>
        </div>
        <div className="mt-12">
          <div className="relative">
            <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visibleTestimonials.map((item, idx) => (
                <m.div 
                  key={`${activePage}-${idx}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-[15px] border border-brand-blue/10 bg-white shadow-lg transition-all duration-300 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5 p-6 relative overflow-hidden group"
                >
                  <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-blue/10 dark:text-white/5" />
                  <figure className="relative z-10">
                    <div className="flex items-center gap-x-4 mb-6">
                      <div className="relative">
                          <Image
                              src={item.avatar}
                              className="w-14 h-14 object-cover rounded-full relative z-10 border border-brand-blue/10 dark:border-white/10"
                              alt={item.name}
                          />
                      </div>
                      <div>
                        <span className="block text-lg font-display font-700 text-brand-text dark:text-white">
                          {item.name}
                        </span>
                        <span className="block text-xs font-mono text-brand-orange mt-0.5">
                          {item.title}
                        </span>
                      </div>
                    </div>
                    <blockquote>
                      <p className="text-sm text-brand-text/60 dark:text-gray-400 leading-relaxed italic font-body">&quot;{item.quote}&quot;</p>
                    </blockquote>
                  </figure>
                </m.div>
              ))}
            </ul>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Show previous student testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-blue/15 bg-white text-brand-text shadow-sm transition-all hover:border-brand-orange/40 hover:text-brand-orange dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: pageCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePage(idx)}
                    aria-label={`Show student testimonial group ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      activePage === idx
                        ? "w-7 bg-brand-blue dark:bg-white"
                        : "w-2.5 bg-brand-blue/25 hover:bg-brand-orange/50 dark:bg-white/25"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Show next student testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-blue/15 bg-white text-brand-text shadow-sm transition-all hover:border-brand-orange/40 hover:text-brand-orange dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;
