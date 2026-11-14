import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { isExternalHref } from "@/lib/fellowship";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/** Internal route or external form — external opens in a new tab. */
export function CtaLink({ href, className, children, ...rest }: Props) {
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}
