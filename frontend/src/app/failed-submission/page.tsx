import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Submission Failed | ISECURION",
  robots: { index: false, follow: false },
};

export default async function FormFailedPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  // only allow on-site paths, so the link can't point to another website
  const retry = from && from.startsWith("/") && !from.startsWith("//") ? from : "/";

  return (
    <main className="grid min-h-[70vh] place-items-center bg-[#070D1A] px-4 py-16 text-white">
      <div className="max-w-xl text-center">
        <div className="text-5xl">⚠️</div>
        <h1 className="mt-4 text-3xl font-semibold">Something went wrong</h1>
        <p className="mt-3 text-[16px] leading-[1.8] text-[#C1CBDA]">
          We couldn&apos;t submit your form. Please try again, or email us at{" "}
          <a href="mailto:info@isecurion.com" className="text-[#6FA0F0] underline">
            info@isecurion.com
          </a>
          .
        </p>
        <Link
          href={retry}
          className="mt-8 inline-flex h-12 items-center justify-center rounded-md border border-[#4D78C4] bg-gradient-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-8 text-[15px] font-semibold text-white transition hover:brightness-110"
        >
          Try again
        </Link>
      </div>
    </main>
  );
}