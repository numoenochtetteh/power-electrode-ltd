import { FileText, Search, Send } from "lucide-react";
import { linkedInPosts } from "@/components/company-links";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PageHero } from "@/components/page-hero";

export const metadata = {
  title: "Jobs",
  description: "Find job announcements from Power Electrode Ltd in Ghana and learn how to apply through our LinkedIn posts.",
  alternates: { canonical: "https://www.powerelectrodeltd.com/jobs" },
};

const steps = [
  {
    icon: Search,
    title: "Find a role",
    text: "Browse our LinkedIn posts for job announcements. If you don’t see a suitable opening, follow our page for updates.",
  },
  {
    icon: FileText,
    title: "Check the requirements",
    text: "Read the job description, check the qualifications and prepare the documents listed in the post.",
  },
  {
    icon: Send,
    title: "Send your application",
    text: "Use the application method listed in the vacancy post and submit your documents before the stated deadline.",
  },
];

export default function JobsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <PageHero
        image="/images/frame3.webp"
        imageAlt="Welding operations at Power Electrode Ltd"
        imagePosition="58% center"
        eyebrow="Join our team"
        title="Jobs at Power Electrode Ltd"
        description="Interested in working with our manufacturing team in Ghana? We share job openings and application details on our LinkedIn page."
        actions={[
          { label: "View Jobs on LinkedIn", href: linkedInPosts },
          { label: "How to Apply", href: "#apply", variant: "secondary" },
        ]}
      />
      <section id="apply" aria-labelledby="apply-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 pt-4 sm:px-8 lg:pb-24 lg:pt-8">
        <h2 id="apply-title" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          How to Apply
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl border border-slate-200 bg-[#f7f8fa] p-6 lg:p-8">
              <Icon aria-hidden="true" className="mb-5 h-7 w-7 text-orange-600" />
              <h3 className="text-xl font-bold text-[#17375e]">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Footer />
    </main>
  );
}
