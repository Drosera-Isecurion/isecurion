import type { ReactNode } from "react";
import InsightJsonLd from "../../../components/seo/InsightJsonLd";
import { insightMetadata } from "../../../lib/seo/insightMetadata";

const SLUG = "soc2-compliance-vapt-ai-driven-companies";

export const metadata = insightMetadata(SLUG);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <InsightJsonLd slug={SLUG} />
      {children}
    </>
  );
}
