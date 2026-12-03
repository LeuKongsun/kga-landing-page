"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "../../LanguageProvider";

const copy = {
  km: {
    eyebrow: "អំពីយើង",
    title: "ស្គាល់ Khmer GRS Academy",
    highlight: "Khmer GRS Academy",
    body: "វេទិកាសិក្សា GIS លំដាប់វិជ្ជាជីវៈជាភាសាខ្មែរ — ពីមូលដ្ឋានគ្រឹះរហូតដល់កម្រិតជឿនលឿន។ មើលវីដេអូខ្លីនេះ ដើម្បីស្គាល់យើងឲ្យកាន់តែច្បាស់។",
    points: ["វគ្គសិក្សា ArcGIS Pro និង QGIS", "បង្រៀនដោយអ្នកជំនាញជាក់ស្តែង", "ឧបករណ៍ និងទិន្នន័យ GIS ឥតគិតថ្លៃ"],
    cta: "មើលវគ្គសិក្សា",
    mute: "បើកសំឡេង",
    unmute: "បិទសំឡេង",
  },
  en: {
    eyebrow: "About us",
    title: "Meet Khmer GRS Academy",
    highlight: "Khmer GRS Academy",
    body: "A professional GIS learning platform in Khmer, from the fundamentals to advanced skills. Watch this short video to get to know us.",
    points: ["ArcGIS Pro and QGIS courses", "Taught by practising GIS professionals", "Free GIS tools and open data"],
    cta: "View courses",
    mute: "Turn sound on",
    unmute: "Turn sound off",
  },
};

const IntroVideo = () => {
  const { language } = useLanguage();
  const t = copy[language] || copy.km;
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  // Play when scrolled into view, pause when it leaves.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const [before, after] = t.title.split(t.highlight);

  return (
    <section className="py-16 md:py-24">
      <div className="custom-screen">
        <m.div
          key={language}
          data-language-switch
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="mb-4 inline-block rounded-[5px] border border-brand-orange/20 bg-brand-orange/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-brand-orange">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-2xl font-800 leading-[1.5] text-brand-text dark:text-white md:text-4xl">
            {before}
            <span className="text-brand-orange">{t.highlight}</span>
            {after}
          </h2>
          <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-brand-orange" />
          <p className="mt-5 text-base leading-[1.9] text-brand-text/70 dark:text-gray-300 md:text-lg">{t.body}</p>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mx-auto mt-10 max-w-5xl"
        >
          <div className="absolute -inset-3 -z-10 rounded-[20px] bg-gradient-to-br from-brand-orange/25 via-transparent to-brand-blue/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[15px] border border-brand-blue/10 bg-brand-blue-deeper shadow-2xl dark:border-white/10">
            <video
              ref={videoRef}
              className="aspect-video w-full object-cover"
              src="/videos/kga-intro.mp4"
              poster="/videos/kga-intro-poster.jpg"
              muted
              loop
              playsInline
              preload="none"
              aria-label={t.title}
            />
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? t.mute : t.unmute}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-[5px] bg-black/60 px-3.5 py-2 text-xs font-display font-700 text-white backdrop-blur-md transition-colors hover:bg-brand-orange"
            >
              {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
              {muted ? t.mute : t.unmute}
            </button>
          </div>
        </m.div>

        <m.div
          key={`points-${language}`}
          data-language-switch
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-10 flex max-w-5xl flex-col items-center gap-8 lg:flex-row lg:justify-between"
        >
          <ul className="grid gap-3 sm:grid-cols-3 lg:gap-8">
            {t.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-brand-text/80 dark:text-gray-300 md:text-base">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-brand-orange" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/courses"
            className="group inline-flex flex-shrink-0 items-center justify-center gap-3 rounded-sm bg-brand-orange px-8 py-3.5 font-display text-base font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
          >
            {t.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </m.div>
      </div>
    </section>
  );
};

export default IntroVideo;
