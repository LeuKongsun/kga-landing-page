"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { useLanguage } from "../../LanguageProvider";
import {
  getLocalizedProject,
  getProjectBySlug,
  getProjectCategoryLabel,
  getProjectStatusLabel,
  getRelatedProjects,
} from "../../../project/_data/projects";
import ProjectCover from "./ProjectCover";

const statusStyles = {
  current: "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30",
  completed: "bg-brand-blue/15 text-brand-blue dark:text-blue-300 border-brand-blue/30 dark:border-blue-300/30",
};

const categoryStyles = {
  "social-affairs":
    "border-sky-300/50 bg-sky-50/90 text-sky-700 dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-sky-200",
  agriculture:
    "border-green-300/50 bg-green-50/90 text-green-700 dark:border-green-300/25 dark:bg-green-400/15 dark:text-green-200",
  "land-administration":
    "border-violet-300/50 bg-violet-50/90 text-violet-700 dark:border-violet-300/25 dark:bg-violet-400/15 dark:text-violet-200",
  infrastructure:
    "border-amber-300/50 bg-amber-50/90 text-amber-700 dark:border-amber-300/25 dark:bg-amber-400/15 dark:text-amber-200",
  logistics:
    "border-cyan-300/50 bg-cyan-50/90 text-cyan-700 dark:border-cyan-300/25 dark:bg-cyan-400/15 dark:text-cyan-200",
};

const ProjectDetail = ({ slug }) => {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const sourceProject = getProjectBySlug(slug);
  const project = getLocalizedProject(sourceProject, language);

  if (!project) {
    return (
      <main className="pt-32 pb-20">
        <section>
          <div className="custom-screen text-center">
            <h1 className="text-3xl font-display font-800 text-brand-text dark:text-white mb-4">
              {isEnglish ? "Project not found" : "មិនរកឃើញគម្រោង"}
            </h1>
            <Link
              href="/project"
              className="inline-flex items-center gap-1.5 text-sm font-display font-600 text-brand-orange"
            >
              {isEnglish ? "Back to Project" : "ត្រឡប់ទៅគម្រោង"}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const related = getRelatedProjects(project.slug, project.category, 3).map((item) =>
    getLocalizedProject(item, language)
  );
  const summaryItems = [
    project.dateRange,
    project.location,
    `${project.participantCount} ${
      isEnglish ? "participants" : "អ្នកចូលរួម"
    }`,
    project.deliveryModeLabel,
    project.software,
  ].filter(Boolean);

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
              href="/project"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-display font-600 text-white/70 transition-colors hover:text-brand-orange"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {isEnglish ? "Project" : "គម្រោង"}
            </Link>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-[5px] border border-brand-orange/30 bg-brand-orange/15 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-brand-orange">
                {getProjectCategoryLabel(project.category, language)}
              </span>
              <span className="rounded-[5px] border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display font-700 uppercase tracking-wider text-white">
                {getProjectStatusLabel(project.status, language)}
              </span>
            </div>
            <h1 className="max-w-4xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              {project.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/70 font-body">
              {summaryItems.map((item, index) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {index > 0 ? <span aria-hidden="true">•</span> : null}
                  <span>{item}</span>
                </span>
              ))}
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
              <div className="relative aspect-[16/9] rounded-[15px] overflow-hidden mb-8 bg-brand-blue/5 dark:bg-white/5 border border-brand-blue/10 dark:border-white/10 shadow-lg">
                <ProjectCover
                  project={project}
                  priority
                  sizes="(min-width: 1024px) 70vw, 100vw"
                />
                <span
                  className={`absolute top-4 left-4 text-xs font-display font-600 px-3 py-1.5 rounded-sm border backdrop-blur-md ${categoryStyles[project.category]}`}
                >
                  {getProjectCategoryLabel(project.category, language)}
                </span>
                <span
                  className={`absolute top-4 right-4 text-xs font-display font-600 px-3 py-1.5 rounded-md border backdrop-blur-md ${statusStyles[project.status]}`}
                >
                  {getProjectStatusLabel(project.status, language)}
                </span>
              </div>

              <p className="text-base md:text-lg text-brand-text/80 dark:text-gray-200 leading-[1.9] font-body mb-8">
                {project.overview}
              </p>

              <div className="space-y-5 mb-10">
                {project.description.map((block, index) => {
                  if (block.type === "heading") {
                    return (
                      <h2
                        key={index}
                        className="text-xl md:text-2xl font-display font-800 text-brand-text dark:text-white mt-8 mb-2 leading-[1.5] border-l-4 border-brand-orange pl-3"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === "paragraph") {
                    return (
                      <p
                        key={index}
                        className="text-base text-brand-text/70 dark:text-gray-300 leading-relaxed font-body"
                      >
                        {block.text}
                      </p>
                    );
                  }
                  return null;
                })}
              </div>

              {project.objectives?.length > 0 && (
                <div className="mb-10 relative overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white p-6 pt-7 shadow-lg dark:border-white/10 dark:bg-white/5">
                  <div className="absolute left-0 top-0 h-1.5 w-full bg-brand-orange" />
                  <h2 className="text-xl font-display font-800 text-brand-text dark:text-white mb-4">
                    {isEnglish
                      ? "Objectives of the Training"
                      : "គោលបំណងនៃការបណ្តុះបណ្តាល"}
                  </h2>
                  <ul className="space-y-3">
                    {project.objectives.map((objective) => (
                      <li key={objective} className="flex items-start gap-3 text-sm text-brand-text/70 dark:text-gray-300 leading-relaxed">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-orange flex-shrink-0"></span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.modules?.length > 0 && (
                <div className="mb-10">
                  <h2 className="text-xl font-display font-800 text-brand-text dark:text-white mb-4">
                    {isEnglish ? "Training Modules" : "មុខវិជ្ជាបណ្តុះបណ្តាល"}
                  </h2>
                  <ol className="grid gap-3 sm:grid-cols-2">
                    {project.modules.map((moduleName, index) => (
                      <li
                        key={moduleName}
                        className="flex items-start gap-3 rounded-[15px] border border-brand-blue/10 bg-white p-4 shadow-md dark:border-white/10 dark:bg-white/5"
                      >
                        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[5px] bg-brand-blue text-xs font-display font-700 text-white">
                          {index + 1}
                        </span>
                        <span className="text-sm font-display font-600 text-brand-text/80 dark:text-gray-300 leading-relaxed">
                          {moduleName}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {project.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-6 border-t border-brand-blue/8 dark:border-white/8">
                  {project.tags.map((tag) => (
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
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-brand-orange text-white text-sm font-display font-800 rounded-sm hover:bg-brand-orange-hover shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] hover:-translate-y-0.5 transition-all mb-5"
                >
                  {isEnglish ? "Discuss Training" : "ពិភាក្សាគម្រោងបណ្តុះបណ្តាល"}
                </Link>

                <h4 className="text-xs font-display font-600 uppercase tracking-wider text-brand-text/40 dark:text-gray-500 mb-3">
                  {isEnglish ? "Project Information" : "ព័ត៌មានគម្រោង"}
                </h4>
                <dl className="space-y-3 text-sm font-body">
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Status" : "ស្ថានភាព"}</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {getProjectStatusLabel(project.status, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Category" : "ប្រភេទ"}</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {getProjectCategoryLabel(project.category, language)}
                    </dd>
                  </div>
                  {project.dateRange ? (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Period" : "រយៈពេល"}</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {project.dateRange}
                      </dd>
                    </div>
                  ) : null}
                  {project.location ? (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Location" : "ទីតាំង"}</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {project.location}
                      </dd>
                    </div>
                  ) : null}
                  {project.trainer ? (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Trainer" : "គ្រូបណ្តុះបណ្តាល"}</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {project.trainer}
                      </dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Partner / Client" : "ដៃគូ / អតិថិជន"}</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {project.partnerOrClient}
                    </dd>
                  </div>
                  {project.clientRepresentative ? (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Represented By" : "តំណាងដោយ"}</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {project.clientRepresentative}
                      </dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Participants" : "អ្នកចូលរួម"}</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {project.participantCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Delivery" : "ទម្រង់"}</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {project.deliveryModeLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Software" : "កម្មវិធី"}</dt>
                    <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                      {project.software}
                    </dd>
                  </div>
                  {project.fundingAgency ? (
                    <div>
                      <dt className="text-xs text-brand-text/40 dark:text-gray-500 mb-0.5">{isEnglish ? "Funding Agency" : "ស្ថាប័នផ្តល់ថវិកា"}</dt>
                      <dd className="text-brand-text/80 dark:text-gray-300 font-display font-600">
                        {project.fundingAgency}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="relative overflow-hidden bg-white dark:bg-white/5 rounded-[15px] border border-brand-blue/10 dark:border-white/10 shadow-lg p-6">
                <h4 className="text-xs font-display font-600 uppercase tracking-wider text-brand-text/40 dark:text-gray-500 mb-3">
                  {isEnglish ? "Training Topics" : "ប្រធានបទបណ្តុះបណ្តាល"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.trainingTopics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs font-display font-600 px-3 py-1 rounded-[5px] bg-brand-orange/10 text-brand-orange"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </m.aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-brand-blue/10 pt-12 dark:border-white/10">
              <h3 className="mb-6 font-display text-2xl font-800 text-brand-text dark:text-white">
                {isEnglish ? "Related Projects" : "គម្រោងពាក់ព័ន្ធ"}
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/project/${item.slug}`}
                    data-language-switch
                    className="group flex flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-blue/5 dark:bg-white/5">
                      <ProjectCover
                        project={item}
                        imageClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-3 left-3 text-xs font-display font-600 px-2.5 py-1 rounded-[5px] border backdrop-blur-md ${categoryStyles[item.category]}`}
                      >
                        {getProjectCategoryLabel(item.category, language)}
                      </span>
                    </div>
                    <div className="p-5">
                      <h4 className="mb-2 line-clamp-2 font-display text-base font-800 leading-snug text-brand-text transition-colors group-hover:text-brand-orange dark:text-white">
                        {item.title}
                      </h4>
                      <p className="font-body text-xs text-brand-text/60 dark:text-gray-400">
                        {item.software} • {item.participantCount} {isEnglish ? "participants" : "អ្នកចូលរួម"}
                      </p>
                    </div>
                  </Link>
                ))}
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
                {isEnglish ? "Need GIS training for your team?" : "ត្រូវការវគ្គបណ្តុះបណ្តាល GIS សម្រាប់ក្រុមការងាររបស់អ្នក?"}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                {isEnglish
                  ? "Tell us about your organization and we will design a training program that fits."
                  : "ប្រាប់យើងអំពីស្ថាប័នរបស់អ្នក ហើយយើងនឹងរៀបចំកម្មវិធីបណ្តុះបណ្តាលដែលសមស្រប។"}
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 font-display text-base font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  {isEnglish ? "Discuss Training" : "ពិភាក្សាគម្រោងបណ្តុះបណ្តាល"}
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

export default ProjectDetail;
