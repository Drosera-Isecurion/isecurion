import type { ReactNode } from "react";
import InsightJsonLd from "../../../components/seo/InsightJsonLd";
import { insightMetadata } from "../../../lib/seo/insightMetadata";

const SLUG = "red-team-assessment-services-2025";

export const metadata = insightMetadata(SLUG);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <InsightJsonLd slug={SLUG} />
      {children}
    </>
  );
}
