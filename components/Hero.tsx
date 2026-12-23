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

      <div className="wrap grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-10 lg:py-9 xl:gap-12">
        <div className="relative z-10">
          <p className={`${styles.lift} flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.1em] text-navy-300 sm:text-xs sm:tracking-[0.18em] lg:tracking-[0.1em] xl:tracking-[0.18em]`}>
            <span aria-hidden className="hidden h-px w-10 bg-[#7db8ff]/60 sm:block lg:hidden xl:block" />
            <span>
              Software Engineering <span aria-hidden className="mx-1.5 text-navy-500">|</span> Microsoft .NET
            </span>
          </p>
          <h1
            id="hero-title"
            className={`${styles.lift} mt-6 text-[length:clamp(2.4rem,11.5vw,3.25rem)] leading-[1.04] tracking-[-0.045em] sm:text-[4rem] lg:text-5xl xl:text-[4.1rem]`}
            style={delay(0.08)}
          >
            <span className="block font-extralight text-navy-100">Engineering</span>{" "}
            <span className="block font-extralight text-navy-100">Reliable</span>{" "}
            <span className={`${styles.accent} block pb-1 font-semibold`}>.NET&nbsp;Solutions.</span>
          </h1>
          <p className={`${styles.lift} mt-6 max-w-md text-base leading-relaxed text-navy-100 sm:text-lg`} style={delay(0.16)}>
            Specialized in C#, ASP.NET Core, backend engineering and enterprise application development.
          </p>
          <div className={`${styles.lift} mt-8 flex flex-col gap-3 sm:flex-row`} style={delay(0.24)}>
            <a href={mailto} className="btn btn-light whitespace-nowrap lg:px-5 xl:px-7">
              Discuss a Project <ArrowRight aria-hidden className="size-4" />
            </a>
            <a href="#work" className="btn btn-ghost whitespace-nowrap lg:px-5 xl:px-7">
              Explore Our Work
            </a>
          </div>
          <ul
            aria-label="Core technologies"
            className={`${styles.lift} mt-7 flex flex-wrap items-center gap-y-1 text-xs font-medium tracking-[0.04em] sm:text-[13px] text-navy-300`}
            style={delay(0.32)}
          >
            {stack.map((name, i) => (
              <li key={name} className="whitespace-nowrap">
                {i > 0 && <span aria-hidden className="mx-2 text-[#7db8ff]/70 sm:mx-2.5">·</span>}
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
