import Link from "next/link";
import type { ReactNode } from "react";
import { ContactTrigger } from "@/components/cgr/ContactDialog";
import type { SiteLink as SiteLinkData } from "@/content/cgr-page";

/** Renders any `SiteLink` from content: route, external URL, or Get in touch. */
export function SiteLink({
  link,
  className,
  children,
}: {
  link: SiteLinkData;
  className?: string;
  children?: ReactNode;
}) {
  const content = children ?? link.label;

  if ("contact" in link) {
    return (
      <ContactTrigger topic={link.contact} className={className}>
        {content}
      </ContactTrigger>
    );
  }

  if (/^https?:\/\//.test(link.href)) {
    return (
      <a
        href={link.href}
        className={className}
        {...(link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
}
