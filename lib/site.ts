/** Single source of truth for business identity and contact details. */
export const site = {
  name: "HZH Global Technology",
  legalName: "Muhammad Irsyad (trading as HZH Global Technology)",
  founder: "Muhammad Irsyad",
  location: "Jakarta, Indonesia (UTC+7)",
  // Taken from the public portfolio. Change here to update every link on the site.
  email: "irsyadmuhammad339@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-irsyad-204821173/",
  title: "HZH Global Technology | .NET Engineering & Application Maintenance",
  description:
    "Independent software engineering support for businesses. Specializing in .NET application maintenance, backend engineering, API development, and database optimization.",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const inquiryBody = `Hi Muhammad,

About our company and application:

The engineering support we need:

Preferred start date:

Thanks,`;

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry")}&body=${encodeURIComponent(inquiryBody)}`;

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#technology", label: "Technology" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];
