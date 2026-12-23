import Image from "next/image";

export const tech = {
  dotnet: ".NET",
  csharp: "C#",
  "aspnet-core": "ASP.NET Core",
  react: "React",
  nextjs: "Next.js",
  typescript: "TypeScript",
  sqlserver: "SQL Server",
  postgresql: "PostgreSQL",
  azuredevops: "Azure DevOps",
  docker: "Docker",
  python: "Python",
};

export type TechId = keyof typeof tech;

/** Official logo artwork (see CREDITS.md). Pass alt="" when the name is printed beside it. */
export function TechLogo({ id, className, alt = tech[id] }: { id: TechId; className?: string; alt?: string }) {
  return <Image src={`/assets/tech/${id}.svg`} alt={alt} width={64} height={64} className={`object-contain ${className ?? ""}`} />;
}
