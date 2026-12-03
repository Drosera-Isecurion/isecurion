import type { Metadata } from "next";
import { buildMetadata } from "./buildMetadata";
import { getInsight } from "./insights";
import { absoluteUrl, siteConfig } from "./site.config";

/** export const metadata = insightMetadata("<folder name>") */
export function insightMetadata(slug: string): Metadata {
  const i = getInsight(slug);
  const path = `/insights/${slug}`;
  const canonical = absoluteUrl(path);

  const md = buildMetadata({
    title: i.title,
    absoluteTitle: i.absoluteTitle,
    description: i.description,
    path,
    keywords: i.keywords,
    ogTitle: i.ogTitle ?? (i.absoluteTitle ? i.title : `${i.title} | ${siteConfig.name}`),
    ogDescription: i.ogDescription,
    twitterTitle: i.twitterTitle,
    twitterDescription: i.twitterDescription,
    image: i.image,
    ogType: "article",
  });

  const other: Record<string, string> = {};
  if (i.language) other.language = i.language;
  if (i.geoRegion) other["geo.region"] = i.geoRegion;
  if (i.geoPlacename) other["geo.placename"] = i.geoPlacename;

  return {
    ...md,
    ...(i.author ? { authors: [{ name: i.author }] } : {}),
    other,
    ...(i.hreflang
      ? { alternates: { ...md.alternates, languages: Object.fromEntries(i.hreflang.map((l) => [l, canonical])) } }
      : {}),
    openGraph: {
      ...md.openGraph,
      type: "article",
      ...(i.ogLocale ? { locale: i.ogLocale } : {}),
      ...(i.ogSiteName ? { siteName: i.ogSiteName } : {}),
      ...(i.publishedTime ? { publishedTime: i.publishedTime } : {}),
      ...(i.modifiedTime ? { modifiedTime: i.modifiedTime } : {}),
      authors: ["ISECURION"],
      ...(i.section ? { section: i.section } : {}),
      ...(i.tags ? { tags: i.tags } : {}),
    } as Metadata["openGraph"],
  };
}
