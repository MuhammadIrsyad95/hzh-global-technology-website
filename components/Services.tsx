import Image from "next/image";
import backend from "@/public/assets/photos/service-backend.jpg";
import engineering from "@/public/assets/photos/service-engineering.jpg";
import modernization from "@/public/assets/photos/service-modernization.jpg";
import { TechLogo, type TechId } from "./TechLogo";

const services: { title: string; text: string; image: typeof backend; alt: string; logos: TechId[] }[] = [
  {
    title: ".NET Application Engineering",
    text: "Features and improvements for the C# and ASP.NET applications your business runs on.",
    image: engineering,
    alt: "Overhead view of a developer working across three monitors",
    logos: ["dotnet", "csharp", "aspnet-core"],
  },
  {
    title: "Backend & API Development",
    text: "Dependable APIs, integrations and databases that are built to be maintained.",
    image: backend,
    alt: "Network cabling and status lights in a server rack",
    logos: ["sqlserver", "postgresql", "docker"],
  },
  {
    title: "Application Maintenance & Modernization",
    text: "Fix what breaks today and modernize step by step, without a risky rewrite.",
    image: modernization,
    alt: "Laptop showing source code on a clean white desk",
    logos: ["dotnet", "azuredevops", "react"],
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 lg:py-36">
      <div className="wrap">
        <p className="kicker text-navy-500">What we do</p>
        <h2 id="services-title" className="h2 mt-5 max-w-2xl">
          Software that keeps your business moving.
        </h2>

        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-32">
          {services.map((service, i) => (
            <article key={service.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <div
                className={`frame relative aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-[3/2] ${i % 2 ? "lg:order-last" : ""}`}
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="drift object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <p aria-hidden className="text-sm font-semibold text-navy-500">
                  0{i + 1}
                </p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.03em] lg:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{service.text}</p>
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
