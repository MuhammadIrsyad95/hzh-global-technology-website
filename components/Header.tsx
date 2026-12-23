import Image from "next/image";
import mark from "@/public/brand/mark.png";
import wordmark from "@/public/brand/wordmark.png";
import { mailto, nav, site } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3" aria-label={`${site.name}, back to top`}>
          <Image src={mark} alt="" sizes="90px" preload className="h-8 w-auto sm:h-9" />
          <Image
            src={wordmark}
            alt={site.name}
            sizes="220px"
            preload
            className="hidden h-[9px] w-auto min-[360px]:block sm:h-[11px]"
          />
        </a>

        <div className="flex items-center gap-8">
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-sm font-medium text-muted transition-colors hover:text-navy-800"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href={mailto} className="btn btn-primary hidden min-h-10 px-5 py-2 sm:inline-flex">
            Discuss a Project
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
