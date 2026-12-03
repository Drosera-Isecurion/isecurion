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
  buttons: [
    InsightCTAPrimaryButton,
    ...InsightCTASecondaryButton[],
  ];
}

const primaryButtonClassName =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#3263B1] via-[#29559D] to-[#1C3D70] px-5 py-3 text-base font-medium text-white shadow-[0_6px_20px_rgba(45,100,180,0.25)] transition-all duration-200 hover:brightness-110";

export default function InsightCTA({
  heading,
  paragraph,
  buttons,
}: InsightCTAProps) {
  const [primaryButton, ...secondaryButtons] = buttons;

  return (
    <section className="w-full bg-[#000000] px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="max-w-[700px] text-[28px] font-semibold leading-[1.3] text-white sm:text-[38px]">
          {heading}
        </h2>
        <p className="mt-4 max-w-[1040px] text-[15px] leading-[1.6] text-[#D1D1D1] sm:text-[16px]">
          {paragraph}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={primaryButton.href}
            className={primaryButtonClassName}
          >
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
