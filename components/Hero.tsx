import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import office from "@/Images/hero.jpeg";
import { mailto } from "@/lib/site";
import styles from "./Hero.module.css";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

const stack = ["C#", ".NET", "ASP.NET Core", "SQL Server"];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`${styles.hero} on-navy relative overflow-hidden text-white lg:flex lg:min-h-[max(36rem,calc(100svh-4.5rem))] lg:items-center`}
    >
      <div aria-hidden className={styles.texture} />
      <div aria-hidden className={styles.horizon} />

      <div className="wrap grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10 lg:py-8 xl:gap-12">
        <div className="relative z-10">
          <p className={`${styles.lift} flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#a9ceff] sm:text-xs sm:tracking-[0.16em] lg:tracking-[0.1em] xl:tracking-[0.16em]`}>
            <span aria-hidden className="hidden h-px w-10 bg-[#7db8ff]/60 sm:block lg:hidden xl:block" />
            Microsoft .NET Software Engineering
          </p>
          <h1
            id="hero-title"
            className={`${styles.lift} mt-5 text-[length:clamp(2.25rem,10.5vw,3.25rem)] leading-[1.06] tracking-[-0.045em] sm:text-[4rem] lg:text-[length:min(2.6rem,6.2svh)] xl:text-[length:min(3.5rem,7.2svh)]`}
            style={delay(0.08)}
          >
            <span className="block font-extralight text-navy-100">Engineering</span>{" "}
            <span className="block font-extralight text-navy-100">Powerful Software</span>{" "}
            <span className="block pb-1 text-[1.22em] font-semibold leading-[1.1]">
              with <span className={styles.accent}>.NET.</span>
            </span>
          </h1>
          <p className={`${styles.lift} mt-5 max-w-md text-base leading-relaxed text-navy-100 sm:text-lg lg:text-base xl:text-lg`} style={delay(0.16)}>
            We build, modernize, and maintain reliable enterprise applications using C#, ASP.NET Core, and Microsoft
            technologies.
          </p>
          <div className={`${styles.lift} mt-7 flex flex-col gap-3 sm:flex-row`} style={delay(0.24)}>
            <a href={mailto} className="btn btn-light whitespace-nowrap lg:px-5 xl:px-7">
              Discuss a Project <ArrowRight aria-hidden className="size-4" />
            </a>
            <a href="#services" className="btn btn-ghost whitespace-nowrap lg:px-5 xl:px-7">
              Explore Services
            </a>
          </div>
          <ul
            aria-label="Core technologies"
            className={`${styles.lift} mt-6 flex max-w-md flex-wrap items-center gap-y-1 border-t border-white/15 pt-4 text-[13px] font-semibold text-white sm:text-base`}
            style={delay(0.32)}
          >
            {stack.map((name, i) => (
              <li key={name} className="whitespace-nowrap">
                {i > 0 && <span aria-hidden className="mx-2 text-[#7db8ff] sm:mx-3">·</span>}
                {name}
              </li>
            ))}
          </ul>
        </div>

        {/* The photograph blends into the background. */}
        <div className={styles.scene}>
          <div className={`${styles.blend} relative -mx-5 aspect-square overflow-hidden sm:-mx-8 sm:aspect-[4/3] lg:absolute lg:inset-0 lg:m-0 lg:aspect-auto`}>
            <Image
              src={office}
              alt="HZH Global Technology wall sign above two monitors showing .NET and C# development in a navy office"
              fill
              preload
              fetchPriority="high"
              // No blur placeholder: it would show as a soft rectangle before the mask reads as part of the page.
              sizes="(min-width: 1024px) 82vw, 150vw"
              className={`${styles.image} object-cover object-[92%_50%]`}
            />
            <div aria-hidden className={styles.tint} />
            <div aria-hidden className={styles.sweep} />
          </div>
        </div>
      </div>
    </section>
  );
}
