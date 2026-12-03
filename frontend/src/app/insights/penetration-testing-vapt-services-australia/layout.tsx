import type { ReactNode } from "react";
import InsightJsonLd from "../../../components/seo/InsightJsonLd";
import { insightMetadata } from "../../../lib/seo/insightMetadata";

const SLUG = "penetration-testing-vapt-services-australia";

export const metadata = insightMetadata(SLUG);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <InsightJsonLd slug={SLUG} />
      {children}
    </>
  );
}
