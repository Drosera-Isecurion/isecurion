import Link from "next/link";

interface InsightBreadcrumbProps {
  currentPage: string;
}

export default function InsightBreadcrumb({
  currentPage,
}: InsightBreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-[8px] bg-[#0081F140] px-6 py-[9px] text-sm text-[#A2BFFF]"
    >
      <Link href="/" className="hover:text-white">
        Home
      </Link>
      <span aria-hidden="true" className="text-[#8fa6d1]">
        &gt;
      </span>
      <Link href="/insights" className="hover:text-white">
        Insights
      </Link>
      <span aria-hidden="true" className="text-[#8fa6d1]">
        &gt;
      </span>
      <span aria-current="page" className="text-white">
        {currentPage}
      </span>
    </nav>
  );
}
