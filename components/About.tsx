import Image from "next/image";
import jakarta from "@/public/assets/photos/about-jakarta.jpg";
import { site } from "@/lib/site";

const facts = [
  ["Experience", "Enterprise software"],
  ["Collaboration", "International, remote"],
  ["Focus", "Microsoft .NET and SQL Server"],
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="on-navy grid bg-navy-900 text-white lg:grid-cols-2">
      <div className="relative min-h-80 overflow-hidden lg:min-h-[44rem]">
        <Image
          src={jakarta}
          alt="Jakarta city center and elevated highways at night, seen from above"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="drift object-cover"
        />
      </div>
      <div data-reveal className="flex flex-col justify-center px-5 py-20 sm:px-12 lg:px-20">
        <p className="kicker text-navy-300">About HZH</p>
        <h2 id="about-title" className="h2 mt-5">
          Hands-on engineering, from Jakarta.
        </h2>
        <p className="mt-7 max-w-lg text-lg leading-relaxed text-navy-100">
          HZH Global Technology is the independent practice of {site.founder}, a software engineer focused on Microsoft
          .NET who works directly with your team, part-time and async-first.
        </p>
        <dl className="mt-12 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
          {facts.map(([term, detail]) => (
            <div key={term}>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-300">{term}</dt>
              <dd className="mt-2 font-semibold">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
