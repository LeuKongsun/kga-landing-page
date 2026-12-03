"use client";
import Link from "next/link";
import Image from "next/image";
import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import BlogShareButton from "./BlogShareButton";
import BlogStats from "./BlogStats";
import { useLanguage } from "../../LanguageProvider";
import { CATEGORIES, getLocalizedCategoryLabel, getLocalizedPost, getRelatedPosts } from "../../../blog/_data/posts";

const categoryStyles = {
  red: "bg-red-500/15 text-red-500 border-red-500/30",
  blue: "bg-brand-blue/15 text-brand-blue dark:text-blue-300 border-brand-blue/30 dark:border-blue-300/30",
  purple: "bg-purple-500/15 text-purple-500 dark:text-purple-300 border-purple-500/30",
  green: "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30",
  orange: "bg-brand-orange/15 text-brand-orange border-brand-orange/30",
};

const formatDate = (iso, month = "short") => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric" });
};

const BlogPost = ({ post: sourcePost }) => {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const post = getLocalizedPost(sourcePost, language);
  const showFullCoverImage = post.coverDisplay === "contain";
  const cat = CATEGORIES.find((c) => c.slug === post.category) || CATEGORIES[0];
  const related = getRelatedPosts(sourcePost.slug, sourcePost.category, 3).map((item) =>
    getLocalizedPost(item, language)
  );
  const getCategoryLabel = (slug) => getLocalizedCategoryLabel(slug, language);

  return (
    <main key={language} data-language-switch>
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
              href="/blog"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-display font-600 text-white/70 transition-colors hover:text-brand-orange"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Blog
            </Link>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-[5px] border border-brand-orange/30 bg-brand-orange/15 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-brand-orange">
                {getCategoryLabel(cat.slug)}
              </span>
              <span className="rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">
                {post.youtubeId ? "Video" : "Article"}
              </span>
            </div>
            <h1 className="max-w-4xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/70 font-body">
              <span>{post.author.name}</span>
              <span aria-hidden="true">•</span>
              <time>{formatDate(post.publishedAt)}</time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
          </m.div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="custom-screen">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
            <m.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="min-w-0"
              data-language-switch
            >
              <div
                className={`relative rounded-[15px] overflow-hidden mb-8 bg-brand-blue/5 dark:bg-white/5 border border-brand-blue/10 dark:border-white/10 shadow-lg ${
                  showFullCoverImage ? "aspect-square" : "aspect-[16/9]"
                }`}
                style={showFullCoverImage ? { aspectRatio: "1 / 1" } : undefined}
              >
                {post.youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${post.youtubeId}`}
                    title={post.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                ) : post.coverImage ? (
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className={showFullCoverImage ? "object-contain" : "object-cover"}
                    priority
                  />
                ) : null}
              </div>

              <p className="text-base md:text-lg text-brand-text/80 dark:text-gray-200 leading-[1.9] font-body mb-8">
                {post.excerpt}
              </p>

              <div className="space-y-5 mb-10">
                {post.content.map((block, i) => {
                  if (block.type === "heading") {
                    return (
                      <h2
                        key={i}
                        className="text-xl md:text-2xl font-display font-800 text-brand-text dark:text-white mt-8 mb-2 leading-[1.5] border-l-4 border-brand-orange pl-3"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === "heading3") {
                    return (
                      <h3
                        key={i}
                        className="text-lg md:text-xl font-display font-700 text-brand-text dark:text-white mt-5 mb-1 leading-[1.5]"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.type === "paragraph") {
                    return (
                      <p
                        key={i}
                        className="text-base text-brand-text/70 dark:text-gray-300 leading-relaxed font-body"
                      >
                        {block.text}
                      </p>
                    );
                  }
                  if (block.type === "code") {
                    return (
                      <pre
                        key={i}
                        className="overflow-x-auto rounded-[15px] border border-brand-blue/10 bg-brand-blue/5 px-4 py-3 text-sm text-brand-text/75 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                      >
                        <code>{block.text}</code>
                      </pre>
                    );
                  }
                  if (block.type === "list") {
                    return (
                      <ul
                        key={i}
                        className="list-disc space-y-2 pl-6 text-base text-brand-text/70 dark:text-gray-300 leading-relaxed font-body"
                      >
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.type === "table") {
                    return (
                      <div
                        key={i}
                        className="my-8 overflow-x-auto rounded-[15px] border border-brand-blue/10 shadow-md dark:border-white/10"
                      >
                        <table className="min-w-full divide-y divide-brand-blue/10 text-left text-sm font-body dark:divide-white/10">
                          <thead className="bg-brand-blue/5 dark:bg-white/5">
                            <tr>
                              {block.headers.map((header) => (
                                <th
                                  key={header}
                                  scope="col"
                                  className="px-4 py-3 font-display font-700 text-brand-text dark:text-white"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-brand-blue/8 dark:divide-white/8">
                            {block.rows.map((row, rowIndex) => (
                              <tr key={rowIndex}>
                                {row.map((cell, cellIndex) => (
                                  <td
                                    key={`${rowIndex}-${cellIndex}`}
                                    className="px-4 py-3 text-brand-text/70 dark:text-gray-300"
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                  if (block.type === "image") {
                    return (
                      <figure key={i} className="my-8">
                        <div className="relative aspect-[16/9] rounded-[15px] overflow-hidden border border-brand-blue/10 dark:border-white/10 shadow-md bg-brand-blue/5 dark:bg-white/5">
                          <Image src={block.src} alt={block.caption || ""} fill className="object-cover" />
                        </div>
                        {block.caption && (
                          <figcaption className="text-center text-sm text-brand-text/50 dark:text-gray-500 mt-3 font-body italic">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }
                  if (block.type === "quote") {
                    return (
                      <blockquote
                        key={i}
                        className="rounded-r-[15px] border-l-4 border-brand-orange bg-brand-orange/5 pl-5 pr-4 py-3 italic text-base md:text-lg text-brand-text/70 dark:text-gray-400 font-body"
                      >
                        {block.text}
                      </blockquote>
                    );
                  }
                  return null;
                })}
              </div>

              {post.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-6 border-t border-brand-blue/8 dark:border-white/8">
                  {post.tags.map((tag) => (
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

            <m.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:sticky lg:top-32 lg:self-start space-y-4"
            >
              <div className="relative overflow-hidden bg-white dark:bg-white/5 rounded-[15px] border border-brand-blue/10 dark:border-white/10 shadow-lg p-6">
                <BlogShareButton
                  slug={post.slug}
                  title={post.title}
                  showLabel
                  buttonLabel="Share Article"
                  className="w-full border-transparent bg-brand-orange px-4 py-3 text-sm font-display font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] hover:border-transparent hover:bg-brand-orange-hover hover:text-white dark:border-transparent dark:text-white dark:hover:border-transparent dark:hover:text-white mb-5"
                />

                <BlogStats slug={post.slug} views={post.views} shares={post.shares} className="mb-5" />

                <h4 className="text-xs font-display font-600 uppercase tracking-wider text-brand-text/40 dark:text-gray-500 mb-3">
                  Article info
                </h4>
                <dl className="space-y-3 text-sm font-body">
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Type</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {post.youtubeId ? "Video" : "Article"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Category</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {getCategoryLabel(cat.slug)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Published</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {formatDate(post.publishedAt, "long")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Read time</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {post.readTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">Author</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {post.author.name}
                    </dd>
                  </div>
                </dl>
              </div>
            </m.aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-brand-blue/10 dark:border-white/10">
              <h3 className="text-2xl font-display font-800 text-brand-text dark:text-white mb-6">
                {isEnglish ? "Related Articles" : "អត្ថបទពាក់ព័ន្ធ"}
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((rp) => {
                  const rcat = CATEGORIES.find((c) => c.slug === rp.category) || CATEGORIES[0];
                  return (
                    <Link
                      key={rp.slug}
                      href={`/blog/${rp.slug}`}
                      data-language-switch
                              className="group flex flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-brand-blue/5 dark:bg-white/5">
                        {rp.coverImage && (
                          <Image
                            src={rp.coverImage}
                            alt={rp.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        <span
                          className={`absolute top-3 left-3 text-xs font-display font-600 px-2.5 py-1 rounded-[5px] border backdrop-blur-md ${categoryStyles[rcat.color]}`}
                        >
                          {getCategoryLabel(rcat.slug)}
                        </span>
                      </div>
                      <div className="p-5">
                        <h4 className="text-base font-display font-800 text-brand-text dark:text-white leading-snug group-hover:text-brand-orange transition-colors line-clamp-2 mb-3">
                          {rp.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-brand-text/50 dark:text-gray-500 font-body mb-3">
                          <time>{formatDate(rp.publishedAt)}</time>
                          <span>•</span>
                          <span>{rp.readTime}</span>
                        </div>
                        <BlogStats slug={rp.slug} views={rp.views} shares={rp.shares} compact />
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
                {isEnglish ? "Want to learn GIS hands-on?" : "ចង់រៀន GIS បែបអនុវត្តជាក់ស្តែងទេ?"}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                {isEnglish
                  ? "Talk to us about our courses and training programs."
                  : "ទាក់ទងមកយើងខ្ញុំអំពីវគ្គសិក្សា និងកម្មវិធីបណ្តុះបណ្តាលរបស់យើង។"}
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 font-display text-base font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  {isEnglish ? "Contact Us" : "ទាក់ទងយើងខ្ញុំ"}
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

export default BlogPost;
