"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import SectionWrapper from "../../SectionWrapper";

const BASE = "/maps-gallery";

const CATEGORIES = [
  { id: "all", label: "ទាំងអស់" },
  { id: "terrain", label: "រូបសណ្ឋានដី" },
  { id: "thematic", label: "ផែនទីប្រធានបទ" },
  { id: "stylized", label: "បែបសិល្បៈ" },
];

// w/h are the pixel size of each -full.webp (used to avoid layout shift).
const MAPS = [
  { id: "koh-kong-terrain", category: "terrain", title: "ផែនទីរូបសណ្ឋានខេត្តកោះកុង", alt: "Koh Kong Terrain Map", w: 2400, h: 1800 },
  { id: "western-topo", category: "terrain", title: "ផែនទីភូមិសាស្ត្រភាគខាងលិចនៃកម្ពុជា", alt: "Topography of Western Cambodia", w: 2400, h: 1800 },
  { id: "cambodia-relief", category: "terrain", title: "ផែនទីរូបសណ្ឋានកម្ពុជា", alt: "Cambodia Relief Map", w: 1212, h: 859 },
  { id: "vealveng-relief", category: "terrain", title: "ផែនទីរូបសណ្ឋានស្រុកវាលវែង", alt: "Veal Veng District Relief Map", w: 2400, h: 1697 },
  { id: "teukchhou-relief", category: "terrain", title: "ផែនទីរូបសណ្ឋានស្រុកទឹកឈូ", alt: "Teuk Chhou District Relief Map", w: 2400, h: 1698 },
  { id: "landcover-2023", category: "thematic", title: "ផែនទីគម្របដីកម្ពុជា ឆ្នាំ ២០២៣", alt: "Cambodia Land Cover 2023", w: 2400, h: 1697 },
  { id: "pp-population", category: "thematic", title: "ផែនទីប្រជាជនរាជធានីភ្នំពេញ", alt: "Phnom Penh Population Map", w: 2400, h: 1697 },
  { id: "choropleth", category: "thematic", title: "ផែនទី Choropleth កម្ពុជា", alt: "Cambodia Choropleth Map", w: 2400, h: 1697 },
  { id: "rainfall", category: "thematic", title: "ការបែងចែកទឹកភ្លៀង អាងទន្លេព្រែកត្នោត", alt: "Prek Thnot Basin Rainfall Distribution", w: 2400, h: 1697 },
  { id: "hydrology", category: "thematic", title: "ផែនទីបណ្តាញទឹកកម្ពុជា", alt: "Cambodia Water Network Map", w: 2400, h: 1698 },
  { id: "kampong-thom", category: "thematic", title: "ផែនទីខេត្តកំពង់ធំ", alt: "Kampong Thom Province Map", w: 2400, h: 1697 },
  { id: "soil", category: "thematic", title: "ផែនទីដីអាងទន្លេព្រែកត្នោត", alt: "Prek Thnot Basin Soil Map", w: 2400, h: 1697 },
  { id: "landuse-plan", category: "thematic", title: "ផែនទីផែនការប្រើប្រាស់ដី", alt: "Land Use Planning Map", w: 2400, h: 1698 },
  { id: "vintage", category: "stylized", title: "ផែនទីកម្ពុជាបែបបុរាណ", alt: "Vintage Cambodia Map", w: 2400, h: 1697 },
  { id: "cross-stitch", category: "stylized", title: "ផែនទីកម្ពុជាបែប Cross Stitch", alt: "Cambodia in Cross-Stitch Style", w: 2400, h: 1697 },
  { id: "city-posters", category: "stylized", title: "ប៉ូស្ទ័រផែនទីទីក្រុងភ្នំពេញ", alt: "Phnom Penh City Map Posters", w: 2400, h: 1008 },
];

const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label;

function Lightbox({ items, index, onClose, onNav }) {
  const item = items[index];
  const [zoom, setZoom] = useState(false);

  useEffect(() => setZoom(false), [index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onNav(1);
      else if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onNav]);

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="truncate font-display font-700 text-base md:text-lg">{item.title}</p>
          <p className="text-xs text-white/60 font-body">
            {categoryLabel(item.category)} · {index + 1} / {items.length}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="shrink-0 rounded-full bg-white/10 p-2 hover:bg-white/20 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
        <div className={`h-full w-full ${zoom ? "overflow-auto" : "flex items-center justify-center overflow-hidden"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/${item.id}-full.webp`}
            alt={item.alt}
            width={item.w}
            height={item.h}
            onClick={() => setZoom((z) => !z)}
            className={
              zoom
                ? "max-w-none cursor-zoom-out"
                : "max-h-full max-w-full cursor-zoom-in object-contain"
            }
            style={zoom ? { width: Math.min(item.w, 2400), height: "auto" } : undefined}
          />
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onNav(-1)}
              aria-label="Previous map"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => onNav(1)}
              aria-label="Next map"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
    </m.div>
  );
}

const MapGallery = () => {
  const [category, setCategory] = useState("all");
  const [activeId, setActiveId] = useState(MAPS[0].id);
  const [lightbox, setLightbox] = useState(null); // index into `items` or null

  const items = category === "all" ? MAPS : MAPS.filter((x) => x.category === category);
  const active = items.find((x) => x.id === activeId) || items[0];

  const selectCategory = (id) => {
    setCategory(id);
    const first = (id === "all" ? MAPS : MAPS.filter((x) => x.category === id))[0];
    setActiveId(first.id);
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const navLightbox = useCallback(
    (dir) => setLightbox((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  return (
    <SectionWrapper>
      <div className="custom-screen">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 max-w-3xl mx-auto px-4"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-display font-600 tracking-wider uppercase rounded-[5px] bg-brand-orange/10 text-brand-orange border border-brand-orange/20">
            ផែនទីរបស់យើង
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-800 leading-[1.4] mb-4 text-brand-text dark:text-white">
            វិចិត្រសាលផែនទី
          </h2>
          <div className="w-16 h-1.5 bg-brand-orange mx-auto rounded-full mb-6"></div>
          <p className="text-base md:text-lg text-brand-text/60 dark:text-gray-400 leading-relaxed font-body">
            ផែនទីដែលយើងបានបង្កើត ពីផែនទីរូបសណ្ឋាន ផែនទីប្រធានបទ រហូតដល់ផែនទីបែបសិល្បៈ។
          </p>
        </m.div>

        {/* Category chips */}
        <div className="mb-6 flex flex-wrap justify-center gap-2 px-4" role="tablist" aria-label="Map categories">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={category === c.id}
              onClick={() => selectCategory(c.id)}
              className={`rounded-full border px-4 py-1.5 text-sm font-display font-600 transition-all ${
                category === c.id
                  ? "border-brand-orange bg-brand-orange text-white shadow-md shadow-brand-orange/20"
                  : "border-brand-blue/20 text-brand-text/70 hover:border-brand-orange/40 hover:text-brand-orange dark:border-white/10 dark:text-gray-300"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px] px-4">
          {/* Featured map */}
          <div className="group relative overflow-hidden rounded-[15px] border border-brand-blue/10 bg-[#0b1929] shadow-lg dark:border-white/10 aspect-[4/3] sm:aspect-[16/10]">
            <AnimatePresence mode="wait">
              <m.button
                key={active.id}
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setLightbox(items.findIndex((x) => x.id === active.id))}
                aria-label={`${active.alt} – View full size`}
                className="absolute inset-0 cursor-zoom-in"
              >
                <Image
                  src={`${BASE}/${active.id}-thumb.webp`}
                  alt={active.alt}
                  fill
                  sizes="(min-width: 1024px) 800px, 100vw"
                  priority={false}
                  className="object-contain p-2"
                />
              </m.button>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12">
              <div className="min-w-0 text-white">
                <p className="text-xs font-display font-600 uppercase tracking-wider text-brand-orange">
                  {categoryLabel(active.category)}
                </p>
                <h3 className="truncate text-lg md:text-xl font-display font-700">{active.title}</h3>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-display font-600 text-white backdrop-blur-md sm:inline-flex">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                មើលរូបភាពពេញ
              </span>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:max-h-[480px] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0 lg:pr-1 [scrollbar-width:thin]">
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => setActiveId(it.id)}
                aria-label={it.alt}
                aria-current={it.id === active.id}
                className={`relative aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-[10px] border-2 bg-[#0b1929] transition-all lg:w-full ${
                  it.id === active.id
                    ? "border-brand-orange shadow-md shadow-brand-orange/20"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={`${BASE}/${it.id}-thumb.webp`}
                  alt=""
                  fill
                  sizes="240px"
                  loading="lazy"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/openkga"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange text-white text-sm font-display font-600 rounded-sm hover:bg-brand-orange/90 shadow-md shadow-brand-orange/20 hover:shadow-lg hover:shadow-brand-orange/30 transition-all"
          >
            មើលទិន្នន័យ GIS បើកចំហ
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox items={items} index={lightbox} onClose={closeLightbox} onNav={navLightbox} />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

export default MapGallery;
