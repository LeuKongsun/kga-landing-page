"use client";
import Link from "next/link";
import Image from "next/image";
import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle, PlayCircle } from "lucide-react";
import DatasetStats from "./DatasetStats";
import DatasetShareButton from "./DatasetShareButton";
import {
  getDatasetBySlug,
  getRelatedDatasets,
  TOPIC_CATEGORIES,
  LICENSES,
} from "../../../openkga/_data/datasets";

const categoryStyles = {
  red: "bg-red-500/15 text-red-500 border-red-500/30",
  blue: "bg-brand-blue/15 text-brand-blue dark:text-blue-300 border-brand-blue/30 dark:border-blue-300/30",
  purple: "bg-purple-500/15 text-purple-500 dark:text-purple-300 border-purple-500/30",
  green: "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30",
  orange: "bg-brand-orange/15 text-brand-orange border-brand-orange/30",
};

const formatDate = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

const OpenKGADetail = ({ slug }) => {
  const dataset = getDatasetBySlug(slug);

  if (!dataset) {
    return (
      <main className="pt-32 pb-20">
        <section>
          <div className="custom-screen text-center">
            <h1 className="text-3xl font-display font-800 text-brand-text dark:text-white mb-4">
              មិនរកឃើញទិន្នន័យ
            </h1>
            <Link
              href="/openkga"
              className="inline-flex items-center gap-1.5 text-sm font-display font-600 text-brand-orange"
            >
              ← ត្រលប់ទៅ OpenKGA
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const cat = TOPIC_CATEGORIES.find((c) => c.slug === dataset.category) || TOPIC_CATEGORIES[0];
  const license = LICENSES[dataset.license];
  const related = getRelatedDatasets(dataset.slug, dataset.category, 3);

  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }}
        />
        <div className="custom-screen relative">
          <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link
              href="/openkga"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-display font-600 text-white/70 transition-colors hover:text-brand-orange"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              OpenKGA
            </Link>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-[5px] border border-brand-orange/30 bg-brand-orange/15 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-brand-orange">
                {cat.label}
              </span>
              <span className="rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">
                {dataset.fileFormat}
              </span>
            </div>
            <h1 className="max-w-4xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              {dataset.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/70 font-body">
              <span>Updated {formatDate(dataset.lastUpdated)}</span>
              <span aria-hidden="true">•</span>
              <span>{dataset.fileSize}</span>
              <span aria-hidden="true">•</span>
              <span>{dataset.fileFormat}</span>
            </div>
          </m.div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="custom-screen">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
            {/* Main column */}
            <m.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="min-w-0"
            >
              {/* Cover */}
              <div className="relative aspect-[16/9] rounded-[15px] overflow-hidden mb-8 bg-brand-blue/5 dark:bg-white/5 border border-brand-blue/10 dark:border-white/10 shadow-lg">
                {dataset.coverImage && (
                  <Image
                    src={dataset.coverImage}
                    alt={dataset.title}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
              </div>

              <DatasetStats slug={dataset.slug} className="mb-6" />

              <p className="text-base md:text-lg text-brand-text/80 dark:text-gray-200 leading-[1.9] font-body mb-8">
                {dataset.excerpt}
              </p>

              {/* Description blocks */}
              {dataset.description && (
                <div className="space-y-4 mb-10">
                  {dataset.description.map((block, idx) => {
                    if (block.type === "heading") {
                      return (
                        <h2
                          key={idx}
                          className="text-xl md:text-2xl font-display font-800 text-brand-text dark:text-white mt-8 mb-2 border-l-4 border-brand-orange pl-3"
                        >
                          {block.text}
                        </h2>
                      );
                    }
                    if (block.type === "paragraph") {
                      return (
                        <p
                          key={idx}
                          className="text-base text-brand-text/70 dark:text-gray-300 leading-relaxed font-body"
                        >
                          {block.text}
                        </p>
                      );
                    }
                    if (block.type === "link") {
                      return (
                        <Link
                          key={idx}
                          href={block.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-display font-700 text-brand-orange hover:underline"
                        >
                          {block.label}
                          <PlayCircle className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      );
                    }
                    return null;
                  })}
                </div>
              )}

              {/* Tags */}
              {dataset.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-6 border-t border-brand-blue/8 dark:border-white/8">
                  {dataset.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-display font-600 px-3 py-1 rounded-[5px] bg-brand-blue/8 dark:bg-white/5 text-brand-text/60 dark:text-gray-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </m.article>

            {/* Sidebar with download + metadata */}
            <m.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:sticky lg:top-32 lg:self-start space-y-4"
            >
              {/* Download card */}
              <div className="relative overflow-hidden bg-white dark:bg-white/5 rounded-[15px] border border-brand-blue/10 dark:border-white/10 shadow-lg p-6">
                <Link
                  href={dataset.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-brand-orange text-white text-sm font-display font-800 rounded-sm hover:bg-brand-orange-hover shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] hover:-translate-y-0.5 transition-all mb-4"
                >
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v8.586l3.293-3.293a1 1 0 111.414 1.414l-5 5a1 1 0 01-1.414 0l-5-5a1 1 0 011.414-1.414L9 12.586V4a1 1 0 011-1z" clipRule="evenodd" />
                    <path d="M3 17a1 1 0 100 2h14a1 1 0 100-2H3z" />
                  </svg>
                  Download ({dataset.fileSize})
                </Link>


                {dataset.demoUrl && (
                  <Link
                    href={dataset.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm border border-brand-blue/20 dark:border-white/10 text-sm font-display font-700 text-brand-text/80 dark:text-gray-300 hover:border-brand-orange/40 hover:text-brand-orange transition-all"
                  >
                    <PlayCircle className="w-4 h-4" aria-hidden="true" />
                    មើលវីដេអូបង្ហាញ
                  </Link>
                )}

                <DatasetShareButton
                  slug={dataset.slug}
                  title={dataset.title}
                  showLabel
                  buttonLabel="Share this dataset"
                  className="mb-5 h-11 w-full bg-white px-4 py-3 text-sm font-display font-700 dark:bg-white/5"
                />
                <h4 className="text-xs font-display font-600 uppercase tracking-wider text-brand-text/40 dark:text-gray-500 mb-3">
                  ព័ត៌មានទិន្នន័យ
                </h4>
                <dl className="space-y-3 text-sm font-body">
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Format</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {dataset.fileFormat}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">File size</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {dataset.fileSize}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Last updated</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {formatDate(dataset.lastUpdated)}
                    </dd>
                  </div>
                  {dataset.crs && (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">CRS</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {dataset.crs}
                      </dd>
                    </div>
                  )}
                  {dataset.featureCount && (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Features</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {dataset.featureCount.toLocaleString()}
                      </dd>
                    </div>
                  )}
                  {dataset.source && (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Source</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {dataset.source}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">License</dt>
                    <dd>
                      {license?.url ? (
                        <Link
                          href={license.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-orange font-display font-600 hover:underline"
                        >
                          {license.label}
                        </Link>
                      ) : (
                        <span className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                          {license?.label || dataset.license}
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </m.aside>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-brand-blue/10 dark:border-white/10">
              <h3 className="text-2xl font-display font-800 text-brand-text dark:text-white mb-6">
                ទិន្នន័យពាក់ព័ន្ធ
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((d) => {
                  const rcat = TOPIC_CATEGORIES.find((c) => c.slug === d.category) || TOPIC_CATEGORIES[0];
                  return (
                    <Link
                      key={d.slug}
                      href={`/openkga/${d.slug}`}
                      className="group flex flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-brand-blue/5 dark:bg-white/5">
                        {d.coverImage && (
                          <Image
                            src={d.coverImage}
                            alt={d.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        <span
                          className={`absolute top-3 left-3 text-xs font-display font-600 px-2.5 py-1 rounded-[5px] border backdrop-blur-md ${categoryStyles[rcat.color]}`}
                        >
                          {rcat.label}
                        </span>
                      </div>
                      <div className="p-5">
                        <h4 className="text-base font-display font-800 text-brand-text dark:text-white leading-snug group-hover:text-brand-orange transition-colors line-clamp-2">
                          {d.title}
                        </h4>
                        <DatasetStats slug={d.slug} className="mt-3" compact />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="custom-screen">
          <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
            <div className="relative text-center">
              <h2 className="mx-auto max-w-3xl font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">
                ត្រូវការទិន្នន័យ GIS បន្ថែមទេ?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                ប្រាប់យើងខ្ញុំអំពីទិន្នន័យដែលអ្នកត្រូវការ ឬចូលរួមវគ្គសិក្សារបស់យើងដើម្បីរៀនប្រើប្រាស់វា។
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 font-display text-base font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  ទាក់ទងយើងខ្ញុំ
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OpenKGADetail;
