"use client";

import { useRouter, usePathname } from "next/navigation";

export function useFormRedirect() {
  const router = useRouter();
  const pathname = usePathname();

  return {
    success: () => router.push("/thank-you"),
    failure: () =>
      router.push(`/failed-submission?from=${encodeURIComponent(pathname)}`),
  };
}