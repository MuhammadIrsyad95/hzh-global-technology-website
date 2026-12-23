import Image from "next/image";
import mark from "@/public/brand/mark.png";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-300">
      <div className="wrap flex flex-col gap-6 border-t border-white/15 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Image src={mark} alt="HZH logo" sizes="90px" className="h-9 w-auto" />
          <p>
            <span className="block font-semibold text-white">{site.name}</span>
            {site.location}
          </p>
        </div>
        <p className="text-xs sm:text-right">
          {site.legalName}
          <span className="block">
            © {new Date().getFullYear()} {site.name}
          </span>
        </p>
      </div>
    </footer>
  );
}
