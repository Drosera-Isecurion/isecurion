import type { ReactNode } from "react";
import InsightJsonLd from "../../../components/seo/InsightJsonLd";
import { insightMetadata } from "../../../lib/seo/insightMetadata";

const SLUG = "cybersecurity-vapt-services-saudi-arabia";

export const metadata = insightMetadata(SLUG);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <InsightJsonLd slug={SLUG} />
      {children}
    </>
  );
}
