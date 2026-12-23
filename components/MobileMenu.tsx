"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { mailto, nav } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div className="-ml-6 lg:hidden">
      <button
        ref={button}
        type="button"
        className="-mr-2 grid size-11 place-items-center text-navy-800"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto border-t border-line bg-white"
        >
          <nav aria-label="Mobile" className="wrap flex flex-col pb-10 pt-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-line py-4 text-2xl font-medium tracking-tight"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={mailto} className="btn btn-primary mt-8" onClick={() => setOpen(false)}>
              Discuss a Project
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
