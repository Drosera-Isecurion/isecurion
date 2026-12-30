import type { MetadataRoute } from "next";
import { absoluteUrl } from "../lib/seo/site.config";
import { services } from "../lib/seo/services";
import { insights } from "../lib/seo/insights";

const serviceFolders = [
  "aadhar-audit",
  "ai-augmented-red-team",
  "bse-nse-audit-services",
  "cicra-audit-services",
  "cloud-security-assessment",
  "continuous-breach-attack-simulation",
  "crypto-currency-exchange",
  "devsecops",
  "dpdp-compliance",
  "outsourced-dpo",
  "gdpr",
  "hybrid-soc",
  "industrial-control-systems-security-assessment",
  "inhouse-soc",
  "iot-security-testing",
  "irda-audit",
  "iso-27001",
  "managed-security-services",
  "mobile-application-security",
  "phishing-simulation",
  "rbi-security-audit",
  "red-team-assessment",
  "secure-code-review",
  "smart-contract-security",
  "soc-2-compliance",
  "vulnerability-assessment-penetration-testing",
  "vciso",
  "web-application-security-assessment",
  "dora-compliance",
  "abdm-wasa-testing",
  "ai-mcp-security-services",
  "ai-security-services",
  "automotive-cybersecurity-services",
  "cert-in-upi-compliance-audit",
  "cscrf-audit",
  "cybersecurity-manpower-consulting",
  "data-localization",
  "ddos-testing-service",
  "fiu-ind-crypto-exchange-audit",
  "ildc-audit-services",
  "incident-response",
  "iso-42001-compliance",
  "market-soc-sebi",
  "ransomware-negotiation-services",
  "resource-augmentation",
  "uae-vasp-compliance-advisory",
];

const companyPages = ["/company/about", "/company/contact"];

const redirectPages = ["/thank-you", "/failed-submission"];

// Insight pages = every SEO entry that has a page folder, plus folders that have no SEO entry yet.
// "vciso-sass-ai-startups-in-us" has an SEO entry but no page folder, so it is excluded.
const insightSlugsWithoutSeo = [
  "ai-powered-cyberattacks-on-indian-banks",
  "vciso-saas-ai-startups-usa",
];
const insightSlugsWithoutFolder = ["vciso-sass-ai-startups-in-us"];

const insightPages = Array.from(
  new Set([...Object.keys(insights), ...insightSlugsWithoutSeo]),
)
  .filter((slug) => !insightSlugsWithoutFolder.includes(slug))
  .map((slug) => {
    const i = insights[slug as keyof typeof insights];
    return {
      path: `/insights/${slug}`,
      lastModified: i?.modifiedTime ?? i?.publishedTime,
    };
  });

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/** Live case studies from the same endpoint the case-study page uses. Falls back to the static list. */
async function getLiveCaseStudies(): Promise<
  { path: string; lastModified?: string }[]
> {
  try {
    const res = await fetch(`${API_URL}/api/case-studies/get-all`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return (
      (
        json.data as
          | { slug?: string; updatedAt?: string; createdAt?: string }[]
          | undefined
      )
        ?.filter((cs) => cs.slug)
        .map((cs) => ({
          path: `/case-studies/${cs.slug}`,
          lastModified: cs.updatedAt ?? cs.createdAt,
        })) ?? []
    );
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const servicePaths = serviceFolders.map((folder) => `/services/${folder}`);

  const caseStudyEntries = await getLiveCaseStudies();

  // Combine all paths and remove duplicates globally
  const allPaths = Array.from(
    new Set([
      ...services.map((service) => service.path),
      ...servicePaths,
      ...companyPages,
    ]),
  );

  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...allPaths.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: companyPages.includes(path)
        ? ("yearly" as const)
        : ("monthly" as const),
      priority: companyPages.includes(path) ? 0.6 : 0.8,
    })),
    ...caseStudyEntries.map((cs) => ({
      url: absoluteUrl(cs.path),
      lastModified: cs.lastModified ? new Date(cs.lastModified) : undefined,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl("/insights"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...insightPages.map((insight) => ({
      url: absoluteUrl(insight.path),
      lastModified: insight.lastModified
        ? new Date(insight.lastModified)
        : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...redirectPages.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "yearly" as const,
      priority: 0.1,
    })),
  ];
}
