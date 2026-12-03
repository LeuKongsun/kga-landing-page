"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../../LanguageProvider";
import { t, UI } from "../../../docs/arcgis/_data/ui";

const crumbLink =
  "rounded px-1 transition-colors hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/60";

/**
 * The trail runs Programs > KGA Toolbox > Documentation, matching the path the
 * add-in's product page uses to get here — /kga-toolbox links to /docs/arcgis
 * in two places, so the product page is a real step in the journey.
 */
const DocsBreadcrumb = ({ group, tool, onDark = false }) => {
  const { language } = useLanguage();

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-1 text-sm ${onDark ? "text-white/70" : "text-brand-text/60 dark:text-gray-400"}`}>
        <li>
          <Link href="/program" className={crumbLink}>
            {t({ km: "កម្មវិធី", en: "Programs" }, language)}
          </Link>
        </li>
        <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
        <li>
          <Link href="/kga-toolbox" className={crumbLink}>
            KGA Toolbox
          </Link>
        </li>
        <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
        {group || tool ? (
          <li>
            <Link href="/docs/arcgis" className={crumbLink}>
              {t(UI.docsShort, language)}
            </Link>
          </li>
        ) : (
          <li aria-current="page" className={`px-1 font-display font-600 ${onDark ? "text-white" : "text-brand-text dark:text-white"}`}>
            {t(UI.docsShort, language)}
          </li>
        )}
        {group && (
          <>
            <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
            <li>
              <Link href={`/docs/arcgis#group-${group.id}`} className={crumbLink}>
                <span lang="en">{group.name}</span>
              </Link>
            </li>
          </>
        )}
        {tool && (
          <>
            <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
            <li aria-current="page" className={`px-1 font-display font-600 ${onDark ? "text-white" : "text-brand-text dark:text-white"}`}>
              <span lang="en">{tool.name}</span>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
};

export default DocsBreadcrumb;
