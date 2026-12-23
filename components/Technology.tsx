import Image from "next/image";
import type { CSSProperties } from "react";
import office from "@/public/assets/photos/office-corridor.jpg";
import mark from "@/public/brand/mark.png";
import { tech, TechLogo, type TechId } from "./TechLogo";

const core: TechId[] = ["dotnet", "csharp", "aspnet-core", "sqlserver"];
const others = (Object.keys(tech) as TechId[]).filter((id) => !core.includes(id));

export function Technology() {
  return (
    <section id="technology" aria-labelledby="technology-title" className="bg-mist py-24 lg:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="frame relative min-h-72 overflow-hidden lg:col-span-5">
          <Image
            src={office}
            alt="Glass-walled corridor in a modern office"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="drift object-cover"
          />
        </div>

        <div className="lg:col-span-7">
          <p data-reveal className="kicker text-navy-500">Technology</p>
          <h2 data-reveal id="technology-title" className="h2 mt-5">
            Built on Microsoft .NET.
          </h2>
          <h3 data-reveal className="mt-10 text-sm font-semibold text-navy-800">
            Our core: the Microsoft .NET stack
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {core.map((id, i) => (
              <li
                key={id}
                data-reveal
                style={{ "--reveal-delay": `${i * 0.08}s` } as CSSProperties}
                className="group flex aspect-square flex-col items-center justify-center gap-4 rounded-2xl border border-line border-t-2 border-t-navy-800 bg-white p-3 shadow-[0_18px_40px_-28px_rgb(0_34_76/0.5)]"
              >
                <TechLogo
                  id={id}
                  alt=""
                  className="size-14 transition-transform duration-300 group-hover:-translate-y-1 sm:size-16"
                />
                <span className="text-center text-sm font-bold">{tech[id]}</span>
              </li>
            ))}
          </ul>

          <h3 data-reveal className="mt-10 text-sm font-semibold text-muted">
            Also in our toolkit
          </h3>
          <ul data-reveal className="mt-4 grid grid-cols-4 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {others.map((id) => (
              <li key={id} className="group flex flex-col items-center justify-center gap-2 bg-white px-1 py-4">
                <TechLogo id={id} alt="" className="size-8 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span className="text-center text-[11px] font-semibold sm:text-xs">{tech[id]}</span>
              </li>
            ))}
            <li aria-hidden className="flex items-center justify-center bg-navy-800 p-3">
              <Image src={mark} alt="" sizes="100px" className="w-full max-w-16" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
