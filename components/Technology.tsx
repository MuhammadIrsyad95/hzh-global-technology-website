import Image from "next/image";
import office from "@/public/assets/photos/office-corridor.jpg";
import mark from "@/public/brand/mark.png";
import { tech, TechLogo, type TechId } from "./TechLogo";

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
          <p className="kicker text-navy-500">Technology</p>
          <h2 id="technology-title" className="h2 mt-5">
            Built on proven technology.
          </h2>
          <ul className="frame mt-12 grid grid-cols-3 gap-px overflow-hidden border border-line bg-line sm:grid-cols-4">
            {(Object.keys(tech) as TechId[]).map((id) => (
              <li key={id} className="group flex aspect-square flex-col items-center justify-center gap-4 bg-white p-2">
                <TechLogo
                  id={id}
                  alt=""
                  className="size-10 transition-transform duration-300 group-hover:-translate-y-1 sm:size-14"
                />
                <span className="text-center text-xs font-semibold sm:text-sm">{tech[id]}</span>
              </li>
            ))}
            <li aria-hidden className="flex aspect-square items-center justify-center bg-navy-800 p-5">
              <Image src={mark} alt="" sizes="160px" className="w-full max-w-28" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
