import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Linkedin } from "lucide-react";
import { linkedInPosts } from "@/components/company-links";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { jobs } from "../roles";
import Share from "./share";

export function generateStaticParams() {
  return jobs.map(({ slug }) => ({ slug }));
}

async function getRole(params) {
  const { slug } = await params;
  const job = jobs.find(item => item.slug === slug);
  if (!job) notFound();
  return job;
}

export async function generateMetadata({ params }) {
  const job = await getRole(params);
  return {
    title: job.title,
    description: job.summary,
    alternates: { canonical: `https://www.powerelectrodeltd.com/jobs/${job.slug}` },
  };
}

export default async function Job({ params }) {
  const job = await getRole(params);
  return (
    <main className="bg-[#f7f7f4] text-[#102a4a]">
      <Header solid />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-24 sm:px-8 lg:pt-32">
        <Link className="inline-flex items-center gap-2 text-sm hover:underline" href="/jobs"><ArrowLeft size={16} /> All jobs</Link>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900"><span className="size-2 rounded-full bg-emerald-600" />Open for applications</span>
            <h1 className="mt-5 text-[clamp(1.85rem,4.8vw,4rem)] font-bold leading-tight">{job.title}</h1>
            <p className="mt-3 text-lg text-slate-600">Power Electrode Ltd</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={linkedInPosts} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#102a4a] px-6 text-sm font-semibold text-white hover:bg-[#214976]">Open LinkedIn posts <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
            <Share />
          </div>
        </div>
        <dl className="my-9 grid gap-2 rounded-2xl border border-black/10 bg-white p-2 shadow-sm sm:grid-cols-3">
          {[["Team",job.team],["Company location","Greater Accra, Ghana"],["Industry","Welding electrode manufacturing"]].map(([label,value]) => (
            <div key={label} className="rounded-xl bg-[#f7f7f4] p-4 sm:p-5">
              <dt className="text-sm text-slate-600">{label}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid items-start gap-6 lg:grid-cols-[1.9fr_1fr]">
          <article className="rounded-3xl border border-black/10 bg-white p-6 sm:p-10">
            <h2 className="text-xl font-bold text-orange-700">The role</h2>
            <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{job.summary}</p>
            <h2 className="mt-9 border-t border-slate-200 pt-8 text-2xl font-bold">What you’ll do</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-slate-700 marker:text-orange-500">
              {job.duties.map(duty => <li key={duty}>{duty}</li>)}
            </ul>
            <h2 className="mt-9 text-2xl font-bold">What to highlight</h2>
            <div className="my-4 flex flex-wrap gap-2">
              {job.skills.map(skill => <span className="rounded-full bg-slate-100 px-3 py-1 text-sm" key={skill}>{skill}</span>)}
            </div>
            <p className="leading-7 text-slate-700">{job.experience}</p>
          </article>
          <aside className="space-y-5">
            <section id="apply" className="scroll-mt-28 rounded-3xl bg-[#102a4a] p-6 text-white sm:p-8">
              <Linkedin className="mb-6 text-orange-400" />
              <h2 className="text-2xl font-bold">Apply for this role</h2>
              <p className="my-5 leading-7 text-slate-200">Look for the <strong className="text-white">{job.title}</strong> announcement on our LinkedIn page. Follow the instructions in that post to send your application.</p>
              <a href={linkedInPosts} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#102a4a] hover:bg-orange-100">
                Open LinkedIn posts <ArrowUpRight size={17} /><span className="sr-only">(opens in a new tab)</span>
              </a>
            </section>
            <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
              <h2 className="text-sm font-medium text-slate-600">Other open positions</h2>
              {jobs.filter(item => item.slug !== job.slug).map(item => (
                <Link key={item.slug} href={`/jobs/${item.slug}`} className="mt-3 flex items-center justify-between gap-3 text-lg font-bold hover:underline">{item.title}<ArrowRight className="shrink-0 text-orange-600" size={20} /></Link>
              ))}
            </section>
          </aside>
        </div>
      </div>
      <Footer showQuote={false} />
    </main>
  );
}
