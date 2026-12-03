"use client";
import Link from "next/link";
import { m } from "framer-motion";
import { Phone, Mail, MapPin, Send, ArrowRight } from "lucide-react";
import { TELEGRAM_URL } from "../CourseAd/shared";

const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Khmer+GRS+Academy+Phnom+Penh";

const contactInfo = [
  {
    Icon: Phone,
    title: "លេខទំនាក់ទំនង",
    value: "081 37 38 33",
    href: "tel:+85581373833",
    action: "ហៅឥឡូវនេះ",
  },
  {
    Icon: Send,
    title: "Telegram",
    value: "t.me/khmergrsacademy",
    href: TELEGRAM_URL,
    action: "ផ្ញើសារ",
  },
  {
    Icon: Mail,
    title: "អាស័យដ្ឋានអ៉ីម៉ែល",
    value: "academy@khmergrs.com",
    href: "mailto:academy@khmergrs.com",
    action: "ផ្ញើអ៊ីម៉ែល",
  },
  {
    Icon: MapPin,
    title: "ទីតាំង",
    value: "អាគារលេខ៤៨ ផ្លូវ២៨៩ សង្កាត់បឹងកក់២ ខណ្ឌទួលគោក រាជធានីភ្នំពេញ",
    href: MAP_URL,
    action: "មើលផែនទី",
  },
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

const Eyebrow = ({ children, light }) => (
  <span
    className={`mb-4 inline-block rounded-[5px] border px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider ${
      light ? "border-white/20 bg-white/10 text-white" : "border-brand-orange/20 bg-brand-orange/10 text-brand-orange"
    }`}
  >
    {children}
  </span>
);

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue pb-16 pt-28 md:pb-24 md:pt-36">
    <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
    <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
    <div
      className="absolute inset-0 opacity-[0.07]"
      style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }}
    />
    <div className="custom-screen relative text-center">
      <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Eyebrow light>ទំនាក់ទំនង</Eyebrow>
        <h1 className="mx-auto max-w-3xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
          <span className="text-brand-orange">ទំនាក់ទំនង</span> មកយើងខ្ញុំ
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
          យើងផ្តល់ឲ្យនូវការបង្រៀនដែលយកចិត្តទុកដាក់ ប្រកបដោយគុណភាព និងទំនួលខុសត្រូវ។
        </p>
      </m.div>
    </div>
  </section>
);

const Contact = ({ standalone = false }) => (
  <div id="contact">
    {standalone && <Hero />}

    <section className="py-16 md:py-24">
      <div className="custom-screen">
        {!standalone && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow>ទំនាក់ទំនង</Eyebrow>
            <h2 className="font-display text-2xl font-800 leading-[1.5] text-brand-text dark:text-white md:text-4xl">
              <span className="text-brand-orange">ទំនាក់ទំនង</span> មកយើងខ្ញុំ
            </h2>
            <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-brand-orange" />
            <p className="mt-5 text-base leading-relaxed text-brand-text/60 dark:text-gray-400 md:text-lg">
              យើងផ្តល់ឲ្យនូវការបង្រៀនដែលយកចិត្តទុកដាក់ ប្រកបដោយគុណភាព និងទំនួលខុសត្រូវ។
            </p>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map(({ Icon, title, value, href, action }, i) => (
            <m.a
              key={title}
              {...fade}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
            >
              <div className="absolute left-0 top-0 h-1.5 w-full bg-brand-orange" />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[5px] bg-brand-blue text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-800 leading-[1.6] text-brand-text dark:text-white">{title}</h3>
              <p className="mt-2 break-words text-sm leading-[1.9] text-brand-text/70 dark:text-gray-300">{value}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-display font-700 text-brand-orange">
                {action}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </m.a>
          ))}
        </div>

        <m.div
          {...fade}
          transition={{ duration: 0.5 }}
          className="mt-8 overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-1.5 shadow-lg dark:border-white/10 dark:bg-white/5"
        >
          <iframe
            title="Khmer GRS Academy"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.672460431584!2d104.89702737511448!3d11.575321943950122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310951003092289b%3A0x471125801998e4d7!2sKhmer%20GRS%20Academy!5e0!3m2!1sen!2skh!4v1722774759078!5m2!1sen!2skh"
            className="map-filter h-[360px] w-full rounded-[10px] md:h-[460px]"
            loading="lazy"
            allowFullScreen
          />
        </m.div>
      </div>
    </section>

    <section className="pb-16 md:pb-24">
      <div className="custom-screen">
        <m.div
          {...fade}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14"
        >
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
          />
          <div className="relative text-center">
            <h2 className="mx-auto max-w-3xl font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">
              សាកសួរព័ត៌មានបន្ថែម
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              លោកអ្នកក៏អាចផ្ញើសារមកកាន់យើងខ្ញុំផ្ទាល់តាមរយៈ Telegram ផងដែរ។
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 font-display text-base font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
              >
                <Send className="h-5 w-5" aria-hidden="true" />
                ផ្ញើសារតាម Telegram
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  </div>
);

export default Contact;
