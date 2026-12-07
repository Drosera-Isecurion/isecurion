import type { ReactNode } from "react";
import Link from "next/link";

interface InsightCTAPrimaryButton {
  content: ReactNode;
  href: string;
}

interface InsightCTASecondaryButton extends InsightCTAPrimaryButton {
  className: string;
}

interface InsightCTAProps {
  heading: string;
  paragraph: string;
  buttons: [InsightCTAPrimaryButton, ...InsightCTASecondaryButton[]];
}

const primaryButtonClassName =
  "flex w-fit max-w-full cursor-pointer items-center justify-center gap-2 self-start rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-4 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110 sm:w-auto sm:self-auto sm:px-5 sm:py-3 sm:text-base";

export default function InsightCTA({
  heading,
  paragraph,
  buttons,
}: InsightCTAProps) {
  const [primaryButton, ...secondaryButtons] = buttons;

  return (
    <section className="w-full bg-[#000000]">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <h2 className="max-w-[700px] text-[#FFFFFF]">{heading}</h2>
        <p className="mt-4 max-w-[1040px] text-[15px] leading-[1.6] text-[#D1D1D1] sm:text-[16px]">
          {paragraph}
        </p>
        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row max-sm:[&_a]:w-fit max-sm:[&_a]:max-w-full max-sm:[&_a]:px-3 max-sm:[&_a]:py-2 max-sm:[&_a]:text-sm">
          <Link href={primaryButton.href} className={primaryButtonClassName}>
            {primaryButton.content}
          </Link>
          {secondaryButtons.map((button, index) => (
            <Link
              key={`${button.href}-${index}`}
              href={button.href}
              className={button.className}
            >
              {button.content}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
