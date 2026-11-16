import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80dvh] flex-col justify-center pt-32">
      <h1 className="text-head md:text-[clamp(3rem,6vw,5.5rem)]">This page has moved out</h1>
      <p className="mt-6 max-w-[40ch] text-lead">The address you followed does not exist any more. Our hostels are still exactly where they were.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/hostels" className="btn btn-accent">
          Find a hostel
        </Link>
        <Link href="/" className="btn btn-quiet">
          Back to home
        </Link>
      </div>
    </section>
  );
}
