import Link from "next/link";
import { Header } from "@/components/header";
import { Hero1 } from "@/components/hero1";
import { Welder } from "@/components/welder";
import { Benefits } from "@/components/benefits";
import { ManufacturingDivisions } from "@/components/manufacturing-divisions";
import { AboutPreview } from "@/components/about-preview";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Power Electrode Ltd | Welding Electrodes in Ghana",
  description:
    "Power Electrode Ltd manufactures and supplies dependable welding electrodes for fabricators, contractors and industries across Ghana.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero1 />
      <Welder />
      <Benefits />
      <ManufacturingDivisions />
      <AboutPreview />
      <section
        id="careers"
        aria-labelledby="jobs-title"
        className="scroll-mt-24 border-y border-slate-200 bg-[#f3f7fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#17375e]">
              <span aria-hidden="true" className="h-0.5 w-8 bg-orange-500" />
              Jobs
            </p>
            <h2 id="jobs-title" className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Join Power Electrode Ltd
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Find out where we post openings and how to apply to join our team in Ghana.
            </p>
          </div>
          <Link
            href="/jobs"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-[#17375e] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            View Jobs <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
