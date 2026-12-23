import Image from "next/image";
import type { CSSProperties } from "react";
import backend from "@/public/assets/photos/service-backend.jpg";
import engineering from "@/public/assets/photos/service-engineering.jpg";
import modernization from "@/public/assets/photos/service-modernization.jpg";
import { TechLogo, type TechId } from "./TechLogo";

const services: {
  title: string;
  text: string;
  focus: string[];
  image: typeof backend;
  alt: string;
  logos: TechId[];
}[] = [
  {
    title: ".NET Application Engineering",
    text: "New features and enterprise applications in C# and ASP.NET Core, built around how your business works.",
    focus: ["C# and Microsoft .NET", "ASP.NET Core and ASP.NET Core MVC", "Enterprise application development"],
    image: engineering,
    alt: "Overhead view of a developer working across three monitors",
    logos: ["dotnet", "csharp", "aspnet-core"],
  },
  {
    title: "Backend, API & Database Engineering",
    text: "Dependable .NET services, integrations and SQL Server databases that are built to be maintained.",
    focus: ["Backend and API engineering", "SQL Server development", "Database engineering and tuning"],
    image: backend,
    alt: "Network cabling and status lights in a server rack",
    logos: ["csharp", "aspnet-core", "sqlserver"],
  },
  {
    title: ".NET Modernization & Maintenance",
    text: "Fix what breaks today and move legacy .NET applications forward step by step, without a risky rewrite.",
    focus: ["Legacy .NET modernization", "Application maintenance", "Enhancement of existing systems"],
    image: modernization,
    alt: "Laptop showing source code on a clean white desk",
    logos: ["dotnet", "sqlserver", "azuredevops"],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 lg:py-36">
      <div className="wrap">
        <p data-reveal className="kicker text-navy-500">What we do</p>
        <h2 data-reveal id="services-title" className="h2 mt-5 max-w-3xl">
          .NET engineering for the software your business runs on.
        </h2>

        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-32">
          {services.map((service, i) => (
            <article key={service.title} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <div
                data-reveal
                className={`frame relative aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-[3/2] ${i % 2 ? "lg:order-last" : ""}`}
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="drift object-cover transition-[scale] duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div data-reveal className="lg:col-span-5" style={{ "--reveal-delay": "0.12s" } as CSSProperties}>
                <p aria-hidden className="text-sm font-semibold text-navy-500">
                  0{i + 1}
                </p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.03em] lg:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{service.text}</p>
                <ul className="mt-7 space-y-2.5">
                  {service.focus.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-semibold">
                      <span aria-hidden className="h-px w-4 bg-navy-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ul aria-label="Technologies" className="mt-8 flex gap-6 border-t border-line pt-6">
                  {service.logos.map((logo) => (
                    <li key={logo}>
                      <TechLogo id={logo} className="size-9" />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
