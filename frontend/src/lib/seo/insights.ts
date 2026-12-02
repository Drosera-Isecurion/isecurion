export type InsightEntry = {
  /** WITHOUT the " | ISECURION" ending (it is added automatically), unless absoluteTitle is true */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  keywords: string[];
  /** Full text, as it should appear in og:title */
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  image?: { url: string; alt?: string; width?: number; height?: number };
  ogLocale?: string;
  ogSiteName?: string;
  author?: string;
  language?: string;
  geoRegion?: string;
  geoPlacename?: string;
  /** e.g. ["en-in"] - every one points to the page itself */
  hreflang?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
};

/**
 * One block per insights article.
 * The KEY must be the folder name: src/app/insights/<slug>  ->  /insights/<slug>
 */
export const insights: Record<string, InsightEntry> = {
  "mcp-server-penetration-testing-india": {
    title: "MCP Server Penetration Testing in India",
    description:
      "MCP server penetration testing in India: key risks, how tests work, CERT-In and DPDP context, global standards and a CREST-accredited approach from ISECURION.",
    keywords: [
      "MCP server penetration testing India",
      "MCP pentest India",
      "MCP server pentesting",
      "MCP security testing India",
      "MCP security assessment India",
      "Model Context Protocol security",
      "Model Context Protocol penetration testing",
      "MCP server vulnerabilities",
      "MCP security audit India",
      "MCP tool poisoning",
      "MCP prompt injection",
      "MCP OAuth security",
      "MCP token passthrough",
      "MCP confused deputy",
      "MCP server hardening",
      "OWASP MCP Top 10",
      "AI agent security testing India",
      "agentic AI security India",
      "LLM penetration testing India",
      "AI red teaming India",
      "AI-assisted penetration testing",
      "CREST accredited penetration testing India",
      "CREST accredited pentest company",
      "CERT-In empanelled penetration testing",
      "MCP security Bengaluru",
      "MCP security Mumbai",
      "MCP security Delhi NCR",
      "MCP security Hyderabad",
      "MCP security Pune",
      "MCP security Chennai",
      "AI security fintech India",
      "AI security BFSI India",
      "DPDP Act AI security",
      "CERT-In 6 hour reporting AI",
      "RBI FREE-AI framework",
      "SEBI CSCRF AI security",
      "IRDAI cyber security AI",
      "global capability centre AI security",
      "SaaS MCP server security",
      "NIST AI RMF MCP",
      "ISO 42001 MCP security",
      "OWASP Top 10 for LLM",
      "OWASP agentic applications Top 10",
      "MCP security USA",
      "MCP security UK",
      "MCP security Singapore",
      "MCP security UAE",
      "secure MCP deployment",
      "AI agent tool authorization",
      "ISECURION MCP pentest",
      "ISECURION",
    ],
    ogTitle: "MCP Server Penetration Testing in India | ISECURION",
    ogLocale: "en_IN",
    ogSiteName: "ISECURION - CERT-In Empanelled Cybersecurity Firm",
    author: "ISECURION Technology & Consulting Pvt. Ltd.",
    language: "en",
    geoRegion: "IN",
    geoPlacename: "India",
    hreflang: ["en-in"],
    publishedTime: "2026-11-17T00:00:00+05:30",
    modifiedTime: "2026-11-17T00:00:00+05:30",
    section: "Cybersecurity Insights",
    tags: [
      "MCP Security",
      "Model Context Protocol",
      "Penetration Testing",
      "AI Agent Security",
      "India",
      "CERT-In",
      "DPDP",
    ],
  },
  "penetration-testing-vapt-services-usa": {
    title: "Penetration Testing USA | CREST-Accredited Company | VAPT Services",
    description:
      "Penetration testing services for US companies from ISECURION, a CREST-accredited company for penetration testing. Human-led, AI-assisted web, API, mobile, cloud and infrastructure testing that produces audit-ready evidence for SOC 2, HIPAA, PCI DSS, GLBA Safeguards, NYDFS Part 500 and enterprise customer reviews.",
    keywords: [
      "penetration testing USA",
      "penetration testing services United States",
      "CREST accredited penetration testing USA",
      "CREST accredited company United States",
      "VAPT services USA",
      "vulnerability assessment and penetration testing USA",
      "pen testing company USA",
      "pen test services for SaaS",
      "web application penetration testing USA",
      "API penetration testing USA",
      "mobile app penetration testing USA",
      "cloud penetration testing AWS Azure GCP",
      "network penetration testing USA",
      "internal penetration testing",
      "external penetration testing",
      "red team assessment USA",
      "social engineering testing USA",
      "AI penetration testing",
      "AI assisted penetration testing",
      "LLM application security testing",
      "MCP server security testing",
      "OWASP LLM Top 10 testing",
      "SOC 2 penetration testing",
      "SOC 2 pen test report",
      "HIPAA penetration testing",
      "HIPAA Security Rule penetration test",
      "PCI DSS penetration testing requirement 11.4",
      "GLBA Safeguards Rule penetration testing",
      "FTC Safeguards Rule annual penetration test",
      "NYDFS Part 500 penetration testing",
      "23 NYCRR 500 pen test",
      "SEC cybersecurity disclosure testing",
      "CIRCIA incident reporting preparation",
      "FedRAMP readiness penetration testing",
      "CMMC penetration testing support",
      "penetration testing for fintech",
      "penetration testing for healthcare",
      "penetration testing for SaaS startups",
      "penetration testing for banks and credit unions",
      "penetration testing for ecommerce",
      "penetration testing report for auditors",
      "penetration test retest",
      "white label penetration testing USA",
      "penetration testing for MSPs and MSSPs",
      "penetration testing New York",
      "penetration testing San Francisco",
      "penetration testing Austin",
      "penetration testing Boston",
      "penetration testing Chicago",
      "penetration testing Seattle",
      "penetration testing Washington DC",
      "how much does a penetration test cost in the US",
      "ISECURION USA",
      "ISECURION penetration testing",
      "CERT-In empanelled penetration testing",
      "ISO 27001 certified penetration testing company",
    ],
    ogTitle: "Penetration Testing USA | CREST-Accredited Company - ISECURION",
    ogLocale: "en_US",
    ogSiteName: "ISECURION - CERT-In Empanelled Cybersecurity Firm",
    author: "ISECURION Technology & Consulting Pvt. Ltd.",
    language: "en-US",
    geoRegion: "US",
    geoPlacename: "United States",
    hreflang: ["en-us"],
    publishedTime: "2026-11-11T00:00:00+05:30",
    section: "Cybersecurity Insights",
    tags: [
      "Penetration Testing",
      "CREST Accredited",
      "United States",
      "SOC 2",
      "HIPAA",
      "PCI DSS",
      "GLBA",
      "NYDFS",
    ],
  },
  "penetration-testing-vapt-services-gcc": {
    title: "Penetration Testing GCC | VAPT Services",
    description:
      "Penetration testing and vulnerability assessment services across the GCC region. ISECURION delivers human-led, AI-assisted security testing for web applications, APIs, mobile applications, cloud infrastructure and networks, helping organizations strengthen security and meet regulatory requirements.",
    keywords: [
      "penetration testing GCC",
      "penetration testing services GCC",
      "VAPT services GCC",
      "vulnerability assessment GCC",
      "penetration testing UAE",
      "penetration testing Saudi Arabia",
      "penetration testing Qatar",
      "penetration testing Bahrain",
      "penetration testing Kuwait",
      "penetration testing Oman",
      "CREST accredited penetration testing",
      "web application penetration testing GCC",
      "API penetration testing GCC",
      "mobile application penetration testing GCC",
      "cloud penetration testing GCC",
      "network penetration testing GCC",
      "red team assessment GCC",
      "cybersecurity assessment GCC",
      "ISECURION penetration testing",
      "ISECURION",
    ],
    ogTitle: "Penetration Testing GCC | VAPT Services - ISECURION",
    ogLocale: "en",
    ogSiteName: "ISECURION - CERT-In Empanelled Cybersecurity Firm",
    author: "ISECURION Technology & Consulting Pvt. Ltd.",
    language: "en",
    geoRegion: "GCC",
    geoPlacename: "Gulf Cooperation Council",
    hreflang: ["en"],
    section: "Cybersecurity Insights",
    tags: [
      "Penetration Testing",
      "VAPT",
      "GCC",
      "UAE",
      "Saudi Arabia",
      "Cybersecurity",
    ],
  },
};

export function getInsight(slug: string): InsightEntry {
  const i = insights[slug];
  if (!i)
    throw new Error(
      `Unknown insight slug "${slug}". Add it to lib/seo/insights.ts`,
    );
  return i;
}
