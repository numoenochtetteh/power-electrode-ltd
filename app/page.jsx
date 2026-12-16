import Link from "next/link";
import { ArrowRight, ArrowUpRight, Factory, Package, MessageCircle } from "lucide-react";
import { Header } from "@/components/header";
import { Hero1 } from "@/components/hero1";
import { Footer } from "@/components/footer";
import { products } from "@/components/grades";
import { jobs } from "./jobs/roles";

export const metadata = {
  title: "Power Electrode Ltd | Welding Electrodes in Ghana",
  description:
    "Power Electrode Ltd manufactures and supplies dependable welding electrodes for fabricators, contractors and industries across Ghana.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="pe-home">
      <Header />
      <Hero1 />
      <section id="range" className="pe-wrap pe-section">
        <div className="pe-section-head">
          <div><p className="pe-label">Product range</p><h2>Find your electrode.</h2></div>
          <Link className="pe-link" href="/products#compare">Compare specifications <ArrowRight size={18} /></Link>
        </div>
        <div className="pe-cards">
          {products.map((product, i) => (
            <Link key={product.grade} href={"/products#" + product.id} className="pe-grade">
              <img loading="lazy" src={product.image} alt="" />
              <div className="pe-grade-caption">
                <span>{product.thickness.replace("mm", " mm")} &nbsp; / &nbsp; {product.label}</span>
                <h3>{product.grade} <ArrowUpRight /></h3>
                <p>{["Sheet metal, finishing and light repairs", "Everyday fabrication, frames and machinery", "Heavy fabrication and structural steel"][i]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="pe-works">
        <div className="pe-wrap pe-section pe-columns">
          <img loading="lazy" className="pe-plant" src="/images/process-electrode-coating.webp" alt="Electrodes moving through a coating machine" />
          <div>
            <p className="pe-label">Manufacturing</p>
            <h2>Inside our factory.</h2>
            <p className="pe-copy">At our facility in North Dawhenya, we prepare the steel core, apply the coating and inspect the finished electrodes before packing.</p>
            <ul>
              <li><Factory /> Local production in Greater Accra</li>
              <li><Package /> 5 kg and 20 kg packs</li>
              <li><MessageCircle /> Help choosing a grade for your project</li>
            </ul>
            <Link className="pe-link" href="/manufacturing">See how we make electrodes <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
      <section className="pe-wrap pe-section pe-columns" id="careers">
        <div>
          <p className="pe-label">Jobs</p>
          <h2>Join our team.</h2>
          <Link className="pe-link" href="/jobs">View all jobs <ArrowRight size={18} /></Link>
        </div>
        <div className="pe-openings">
          {jobs.map(job => <Link key={job.slug} href={"/jobs/" + job.slug}>
            <span><small>{job.team}</small>{job.title}</span><ArrowUpRight />
          </Link>)}
        </div>
      </section>
      <Footer />
    </main>
  );
}
