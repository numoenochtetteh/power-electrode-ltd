import { jobs } from "./jobs/roles";

export default function sitemap() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.powerelectrodeltd.com";
  const routes = ["", "/about", "/products", "/manufacturing", "/jobs", ...jobs.map(job => `/jobs/${job.slug}`), "/contact"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
