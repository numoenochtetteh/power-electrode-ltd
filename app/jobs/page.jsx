import Link from "next/link";
import { ArrowUpRight, ChevronRight, Linkedin, MapPin, Plus } from "lucide-react";
import { linkedInPosts } from "@/components/company-links";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import WorkAreas from "./work-areas";

export const metadata = {
  title: "Jobs",
  description: "Explore work at Power Electrode Ltd in Ghana, find job announcements on LinkedIn and learn how to apply.",
  alternates: { canonical: "https://www.powerelectrodeltd.com/jobs" },
};

const guide = [
  ["Where can I find current openings?", "Open our LinkedIn posts and look for a vacancy announcement. Check the closing date before you apply. The work areas above describe what we do and may not have an opening today."],
  ["What should I prepare?", "Read the requirements in the announcement. If it asks for a CV, highlight experience relevant to the role and include the certificates or other documents requested."],
  ["How do I submit my application?", "Use the link or contact details in the vacancy announcement. Include the job title and any reference number requested, then submit before the deadline."],
  ["How can I hear about future jobs?", "Follow Power Electrode Ltd on LinkedIn and turn on page notifications to hear about new posts."],
];

function JobsLink() {
  return (
    <a href={linkedInPosts} target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#102a4a] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#214976]">
      <Linkedin size={17} aria-hidden="true" /> View jobs on LinkedIn
      <ArrowUpRight size={17} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function JobsPage() {
  return (
    <main className="bg-[#f7f7f4] text-[#102a4a]">
      <Header solid />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 lg:pb-24 lg:pt-32">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <Link href="/" className="text-slate-600 hover:underline">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Jobs</span>
        </nav>
        <div className="mb-10 mt-9 grid items-end gap-6 lg:mb-14 lg:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-medium">
              <MapPin size={17} className="text-orange-600" aria-hidden="true" /> Greater Accra, Ghana
            </p>
            <h1 className="text-[clamp(2.3rem,5.5vw,4.7rem)] font-bold leading-[1.04] tracking-[-0.055em]">
              Jobs at Power<br />Electrode Ltd<span className="text-orange-500">.</span>
            </h1>
          </div>
          <div>
            <p className="mb-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              From making welding electrodes to getting them to customers across Ghana, explore where your skills fit. We publish vacancies on LinkedIn.
            </p>
            <JobsLink />
          </div>
        </div>
        <WorkAreas />
      </div>
      <section id="apply" className="scroll-mt-20 bg-white">
        <div className="mx-auto grid max-w-7xl items-start gap-9 px-5 py-16 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
          <div>
            <div className="relative mb-7 overflow-hidden rounded-3xl bg-[#102a4a]">
              <img src="/images/frame3.webp" alt="Welding operations" loading="lazy" className="aspect-[2/1] w-full object-cover" />
            </div>
            <h2 className="mb-5 text-4xl font-bold">How to apply</h2>
            <JobsLink />
          </div>
          <div className="border-t border-slate-200">
            {guide.map(([question, answer]) => (
              <details key={question} className="group border-b border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus aria-hidden="true" className="shrink-0 text-orange-600 transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-xl pb-6 leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Footer showQuote={false} />
    </main>
  );
}
