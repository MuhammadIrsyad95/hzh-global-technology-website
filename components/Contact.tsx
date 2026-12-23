import { ArrowRight } from "lucide-react";
import Image from "next/image";
import architecture from "@/public/assets/photos/contact-architecture.jpg";
import { mailto, site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-navy relative overflow-hidden bg-navy-950 text-white">
      <Image src={architecture} alt="" fill placeholder="blur" sizes="100vw" className="drift object-cover" />
      <div className="absolute inset-0 bg-navy-950/75" />
      <div data-reveal className="wrap relative flex flex-col items-center py-32 text-center lg:py-48">
        <p className="kicker text-navy-100">Contact</p>
        <h2
          id="contact-title"
          className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-7xl"
        >
          Let&rsquo;s Build Something Reliable.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">
          Tell us about your .NET application and what it needs next.
        </p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href={mailto} className="btn btn-light">
            Email Your Project <ArrowRight aria-hidden className="size-4" />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="mt-10 max-w-full break-all font-semibold">{site.email}</p>
        <CopyEmail email={site.email} />
      </div>
    </section>
  );
}
