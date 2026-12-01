"use client";

import Link from "next/link";
import { useLanguage } from "../../LanguageProvider";
import { t, UI } from "../../../docs/arcgis/_data/ui";
import { groups, getToolsInGroup } from "../../../docs/arcgis/_data/arcgisDocs";

// Tools shown as a collapsible submenu under a parent tool (parent slug -> child slugs).
const SUBMENUS = {
  "edit-in-excel": ["apply-excel-edits", "excel-editor-settings"],
};
const SUBMENU_CHILDREN = new Set(Object.values(SUBMENUS).flat());

/**
 * Group / tool navigation, shared by the index and the detail pages.
 *
 * - mode "anchors" (index): jumps to each group section on the same page.
 * - mode "links" (detail): every group expands to its tools.
 *
 * Built on native <details>/<summary> so keyboard and screen-reader disclosure
 * behaviour comes for free and no open/closed state has to be tracked. With 11
 * groups and up to 24 tools in one of them, only the active group starts open —
 * expanding all of them would put 118 links in a sticky column.
 */
const DocsSidebar = ({ mode = "anchors", activeSlug = null, activeGroupId = null }) => {
  const { language } = useLanguage();
  const isAnchors = mode === "anchors";

  return (
    <nav
      aria-label={t(UI.docsTitle, language)}
      className="hidden lg:block lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto"
    >
      <Link
        href="/docs/arcgis"
        className="mb-3 inline-flex items-center rounded-lg px-2 py-1 text-sm font-display font-700 text-brand-text transition-colors hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/60 dark:text-white"
      >
        {t(UI.allTools, language)}
      </Link>

      <ul className="space-y-1">
        {groups.map((group) => {
          const toolsInGroup = getToolsInGroup(group.id);
          const isActiveGroup = group.id === activeGroupId;

          return (
            <li key={group.id}>
              {isAnchors ? (
                <a
                  href={`#group-${group.id}`}
                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-brand-text/70 transition-colors hover:bg-brand-blue/5 hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/60 dark:text-gray-300 dark:hover:bg-white/5"
                >
                  <span lang="en">{group.name}</span>
                  <span className="text-xs text-brand-text/45 dark:text-gray-500">
                    {toolsInGroup.length}
                  </span>
                </a>
              ) : (
                <details open={isActiveGroup} className="group/details">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm font-display font-600 text-brand-text/80 transition-colors hover:bg-brand-blue/5 hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/60 dark:text-gray-200 dark:hover:bg-white/5">
                    <span lang="en">{group.name}</span>
                    <span className="text-xs text-brand-text/45 dark:text-gray-500">
                      {toolsInGroup.length}
                    </span>
                  </summary>
                  <ul className="mt-1 space-y-0.5 border-l border-brand-blue/10 pl-3 dark:border-white/10">
                    {toolsInGroup
                      .filter((tool) => !SUBMENU_CHILDREN.has(tool.slug))
                      .map((tool) => {
                        const linkClass = (isActive) =>
                          `block rounded-lg px-2 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/60 ${
                            isActive
                              ? "bg-brand-orange/10 font-display font-700 text-brand-orange"
                              : "text-brand-text/65 hover:bg-brand-blue/5 hover:text-brand-orange dark:text-gray-400 dark:hover:bg-white/5"
                          }`;
                        const renderLink = (t2) => (
                          <Link
                            href={`/docs/arcgis/${t2.slug}`}
                            aria-current={t2.slug === activeSlug ? "page" : undefined}
                            className={linkClass(t2.slug === activeSlug)}
                          >
                            <span lang="en">{t2.name}</span>
                          </Link>
                        );
                        const childSlugs = SUBMENUS[tool.slug];
                        if (!childSlugs) {
                          return <li key={tool.slug}>{renderLink(tool)}</li>;
                        }
                        const children = childSlugs
                          .map((slug) => toolsInGroup.find((x) => x.slug === slug))
                          .filter(Boolean);
                        const open =
                          tool.slug === activeSlug || children.some((c) => c.slug === activeSlug);
                        return (
                          <li key={tool.slug}>
                            <details open={open}>
                              <summary className="flex cursor-pointer list-none items-center justify-between gap-1">
                                <span className="flex-1">{renderLink(tool)}</span>
                                <span aria-hidden="true" className="px-2 text-xs text-brand-text/45 dark:text-gray-500">▾</span>
                              </summary>
                              <ul className="mt-0.5 space-y-0.5 border-l border-brand-blue/10 pl-3 ml-2 dark:border-white/10">
                                {children.map((c) => (
                                  <li key={c.slug}>{renderLink(c)}</li>
                                ))}
                              </ul>
                            </details>
                          </li>
                        );
                      })}
                  </ul>
                </details>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default DocsSidebar;
