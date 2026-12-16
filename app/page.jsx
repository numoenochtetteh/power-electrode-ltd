import { ArrowUpRight, Linkedin } from "lucide-react";
import { linkedInPosts } from "@/components/company-links";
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
        aria-labelledby="careers-title"
        className="scroll-mt-24 border-y border-slate-200 bg-[#f3f7fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#17375e]">
              <span aria-hidden="true" className="h-0.5 w-8 bg-orange-500" />
              Careers
            </p>
            <h2 id="careers-title" className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Join Power Electrode Ltd
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              We announce job openings on LinkedIn. Follow our page for new
              roles, then open the vacancy that interests you and follow the
              application instructions in the post.
            </p>
          </div>
          <a
            href={linkedInPosts}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-[#17375e] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            <Linkedin size={18} aria-hidden="true" />
            View Jobs on LinkedIn
            <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
