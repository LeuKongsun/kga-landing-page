"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Laptop,
  Users,
} from "lucide-react";
import { m } from "framer-motion";
import { useLanguage } from "../../LanguageProvider";
import {
  getLocalizedProjects,
  getProjectCategoryLabel,
  getProjectStatusLabel,
  projects,
} from "../../../project/_data/projects";
import ProjectCover from "./ProjectCover";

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

const ProjectListing = () => {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const localizedProjects = getLocalizedProjects(language);
  const participantTotal = projects.reduce(
    (sum, project) => sum + project.participantCount,
    0
  );
  const platformTotal = new Set(projects.map((project) => project.software)).size;
  const overviewStats = [
    [isEnglish ? "Training Projects" : "គម្រោងបណ្តុះបណ្តាល", projects.length],
    [isEnglish ? "Participants" : "អ្នកចូលរួម", participantTotal],
    [isEnglish ? "GIS Platforms" : "កម្មវិធី GIS", platformTotal],
  ];

  return (
    <main key={language} data-language-switch>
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
              {isEnglish ? "Project" : "គម្រោង"}
            </span>
            <h1 className="mx-auto max-w-3xl font-display text-3xl font-900 leading-[1.5] text-white sm:text-4xl md:text-5xl md:leading-[1.45]">
              {isEnglish ? (
                <>Professional <span className="text-brand-orange">Training</span> Projects</>
              ) : (
                <>គម្រោង<span className="text-brand-orange">បណ្តុះបណ្តាល</span>វិជ្ជាជីវៈ</>
              )}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              {isEnglish
                ? "Explore GIS training delivered by Khmer GRS Academy for government institutions, private companies, and development partners."
                : "ស្វែងយល់ពីការបណ្តុះបណ្តាល GIS ដែល Khmer GRS Academy បានផ្តល់ជូនស្ថាប័នរដ្ឋ ក្រុមហ៊ុនឯកជន និងដៃគូអភិវឌ្ឍន៍។"}
            </p>
            <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 divide-x divide-white/10 overflow-hidden rounded-[10px] bg-white/[0.07] ring-1 ring-white/15 backdrop-blur-sm">
              {overviewStats.map(([label, value]) => (
                <div key={label} className="px-3 py-4 text-center">
                  <dd className="font-display text-2xl font-900 text-brand-orange md:text-3xl">{value}</dd>
                  <dt className="mt-0.5 text-xs font-display font-700 text-white/80 md:text-sm">{label}</dt>
                </div>
              ))}
            </dl>
          </m.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="custom-screen">
          <section
            aria-label={isEnglish ? "Training projects" : "គម្រោងបណ្តុះបណ្តាល"}
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {localizedProjects.map((project, index) => (
                <m.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true, margin: "-40px" }}
                  data-language-switch
                  className="min-w-0"
                >
                  <Link
                    href={`/project/${project.slug}`}
                    aria-label={`${isEnglish ? "View details for" : "មើលព័ត៌មានលម្អិតអំពី"} ${project.title}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[15px] border border-brand-blue/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/5 dark:hover:border-brand-orange/40 dark:hover:shadow-black/20"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-blue/5 dark:bg-white/5">
                      <ProjectCover
                        project={project}
                        imageClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-[5px] border px-3 py-1.5 text-xs font-display font-700 backdrop-blur-md ${
                          categoryStyles[project.category]
                        }`}
                      >
                        {getProjectCategoryLabel(project.category, language)}
                      </span>
                      <span className="absolute right-3 top-3 rounded-[5px] border border-white/40 bg-brand-orange px-3 py-1.5 text-xs font-display font-700 text-white backdrop-blur-md dark:border-white/20">
                        {getProjectStatusLabel(project.status, language)}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-3 text-xs font-display font-700">
                        <span className="inline-flex items-center gap-2 text-brand-orange">
                          <Laptop
                            className="h-4 w-4 flex-none"
                            aria-hidden="true"
                          />
                          <span>{project.software}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-brand-text/50 dark:text-gray-400">
                          <CalendarDays
                            className="h-4 w-4 flex-none"
                            aria-hidden="true"
                          />
                          <span>{project.dateRange}</span>
                        </span>
                      </div>

                      <h2 className="mt-3 line-clamp-2 text-lg font-display font-800 leading-[1.45] text-brand-text transition-colors group-hover:text-brand-orange dark:text-white">
                        {project.title}
                      </h2>

                      <p className="mt-3 line-clamp-2 text-sm font-body leading-relaxed text-brand-text/60 dark:text-gray-400">
                        {project.excerpt}
                      </p>

                      <div className="mt-5 space-y-3 border-t border-brand-blue/8 pt-4 text-sm dark:border-white/8">
                        <div className="flex items-start gap-2.5">
                          <Building2
                            className="mt-0.5 h-4 w-4 flex-none text-brand-text/40 dark:text-gray-500"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-body text-brand-text/40 dark:text-gray-500">
                              {isEnglish ? "Client" : "អតិថិជន"}
                            </p>
                            <p className="line-clamp-2 font-display font-600 leading-snug text-brand-text/75 dark:text-gray-300">
                              {project.partnerOrClient}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex items-center gap-2">
                            <Users
                              className="h-4 w-4 flex-none text-brand-text/40 dark:text-gray-500"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-body text-brand-text/40 dark:text-gray-500">
                                {isEnglish ? "Participants" : "អ្នកចូលរួម"}
                              </p>
                              <p className="font-display font-700 text-brand-text/80 dark:text-gray-300">
                                {project.participantCount}
                              </p>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-body text-brand-text/40 dark:text-gray-500">
                              {isEnglish ? "Delivery" : "ទម្រង់"}
                            </p>
                            <p className="font-display font-700 text-brand-text/80 dark:text-gray-300">
                              {project.deliveryModeLabel}
                            </p>
                          </div>
                        </div>
                      </div>

                      <span className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm bg-brand-orange px-4 py-3 text-sm font-display font-700 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all group-hover:bg-brand-orange-hover">
                        {isEnglish ? "Details" : "មើលព័ត៌មានលម្អិត"}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </m.article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="custom-screen">
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[15px] bg-gradient-to-br from-brand-blue-deeper via-brand-blue-dark to-brand-blue p-6 sm:p-10 md:p-14"
          >
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
            <div className="relative text-center">
              <h2 className="mx-auto max-w-3xl font-display text-2xl font-900 leading-[1.5] text-white sm:text-3xl md:text-4xl md:leading-[1.45]">
                {isEnglish ? "Need GIS training for your organization?" : "ត្រូវការការបណ្តុះបណ្តាល GIS សម្រាប់អង្គការរបស់អ្នក?"}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                {isEnglish
                  ? "Tell us your goals and your team's level, and we will design a training program that fits."
                  : "ប្រាប់យើងអំពីគោលដៅ និងកម្រិតរបស់ក្រុមការងារ យើងនឹងរៀបចំកម្មវិធីបណ្តុះបណ្តាលដែលសមស្រប។"}
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-sm bg-brand-orange px-9 py-4 text-base font-display font-800 text-white shadow-[0_6px_14px_-6px_rgba(255,100,52,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-orange-hover"
                >
                  {isEnglish ? "Contact Us" : "ទាក់ទងមកយើង"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </m.div>
        </div>
      </section>
    </main>
  );
};

export default ProjectListing;
