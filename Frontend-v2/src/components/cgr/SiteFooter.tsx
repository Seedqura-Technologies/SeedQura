import { SiteLink } from "@/components/cgr/SiteLink";
import { cgrPage, type SiteLink as SiteLinkData } from "@/content/cgr-page";

type FooterColumn = { title: string; links: readonly SiteLinkData[] };

export function SiteFooter() {
  const { copyright, address, note } = cgrPage.footer;
  const columns: readonly FooterColumn[] = cgrPage.footer.columns;

  return (
    <footer className="border-t border-white/10 bg-black pb-12 pt-20 md:pt-24">
      <div className="page-shell-wide">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-[0.8125rem] font-medium text-white">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <SiteLink
                      link={link}
                      className="text-left text-[0.8125rem] text-white/45 transition-colors hover:text-white/80"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-end md:justify-between">
          <address className="space-y-1.5 not-italic">
            <p className="text-[0.7rem] tracking-[0.04em] text-white/28">
              {copyright}
            </p>
            <p className="text-[0.68rem] tracking-[0.02em] text-white/18">
              {address}
            </p>
            <p className="pt-2 text-[0.58rem] tracking-[0.1em] text-white/22">
              DPIIT Recognised · MSME Registered · LLPIN ADA-3267
            </p>
          </address>
          <a
            href="#top"
            className="text-[0.8rem] text-white/40 transition-colors hover:text-white/70"
          >
            Back to top
          </a>
        </div>

        <p className="mt-8 max-w-[36rem] text-[0.68rem] leading-relaxed text-white/18">
          {note}
        </p>
      </div>
    </footer>
  );
}
