import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center gap-6">
      <p className="eyebrow text-navy-500">404</p>
      <h1 className="h2">This page does not exist.</h1>
      <Link href="/" className="btn btn-primary">
        Back to home
      </Link>
    </main>
  );
}
