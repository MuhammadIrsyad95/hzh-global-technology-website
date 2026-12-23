import Image from "next/image";
import type { CSSProperties } from "react";
import data from "@/public/assets/photos/work-data.jpg";
import events from "@/public/assets/photos/work-events.jpg";
import map from "@/public/assets/photos/work-map.jpg";
import property from "@/public/assets/photos/work-property.jpg";

// Previous employer projects. Photography is illustrative, not a picture of the software.
const projects = [
  {
    name: "Sales Data Warehouse",
    text: "Sales reporting and data management for distributor operations.",
    context: "PT Kalventis Sinergi Farma",
    image: data,
    span: "lg:col-span-7",
  },
  {
    name: "OnePointEvent",
    text: "Event management with QR registration and Zoom integration.",
    context: "PT Kalventis Sinergi Farma",
    image: events,
    span: "lg:col-span-5",
  },
  {
    name: "Property Agent Platform",
    text: "Property-agent workflows with GeoJSON and mapping features.",
    context: "Data Prime Sdn. Bhd., Malaysia",
    image: property,
    span: "lg:col-span-5",
  },
  {
    name: "InfoHub Platform",
    text: "Information and GIS platform with spatial data workflows.",
    context: "Enterprise GIS platform",
    image: map,
    span: "lg:col-span-7",
  },
];

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 lg:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-reveal className="kicker text-navy-500">Selected work</p>
            <h2 data-reveal id="work-title" className="h2 mt-5">
              Experience with real systems.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Contributions made in previous professional roles, not HZH client projects. Photography is illustrative.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 lg:grid-cols-12">
          {projects.map((project, i) => (
            <li
              key={project.name}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 0.12}s` } as CSSProperties}
              className={`frame group relative h-[26rem] overflow-hidden bg-navy-900 lg:h-[32rem] ${project.span}`}
            >
              <Image
                src={project.image}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 from-10% via-navy-950/70 via-40% to-transparent to-75%" />
              <div aria-hidden className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#7db8ff] transition-transform duration-500 group-hover:scale-x-100" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-300">{project.context}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">{project.name}</h3>
                <p className="mt-2 max-w-md text-navy-100">{project.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
