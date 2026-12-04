import type { ReactNode } from "react";
import InsightJsonLd from "../../../components/seo/InsightJsonLd";
import { insightMetadata } from "../../../lib/seo/insightMetadata";

const SLUG = "dpdp-compliance-latest-updates-2026";

export const metadata = insightMetadata(SLUG);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <InsightJsonLd slug={SLUG} />
      {children}
    </>
  );
}
