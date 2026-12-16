import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { allArchiveProjects } from "@/data/archive";
import { caseStudies } from "@/data/case-studies";
import { publishedArticles } from "@/data/articles";
import { serviceSlugs } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = [
    "",
    "/hub",
    "/identity",
    "/builds",
    "/builds/products",
    "/builds/projects",
    "/builds/personal",
    "/builds/projects/cs50-ai",
    "/works/cs50-ai",
    "/works/context-engineering-labs",
    "/works",
    "/works/products",
    "/works/projects",
    "/works/personal-builds",
    "/work",
    "/case-studies",
    "/articles",
    "/intelligence",
    "/credentials",
    "/proof",
    "/about",
    "/services",
    "/work-with-me",
    "/opportunities",
    "/opportunities/career",
    "/opportunities/freelance",
    "/opportunities/collaborate",
    "/opportunities/partnerships",
    "/how-i-work",
    "/testimonials",
    "/contact",
    "/privacy",
    "/terms",
    "/links",
    "/cv",
    "/resume",
  ];
  const builds = allArchiveProjects.map((p) => `/work/${p.id}`);
  const studies = caseStudies.map((p) => `/case-studies/${p.id}`);
  const articles = publishedArticles.map((a) => `/articles/${a.id}`);
  const services = serviceSlugs.map((s) => `/services/${s}`);

  const urls = new Set([...main, ...builds, ...studies, ...articles, ...services]);

  return [...urls].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency:
      path === "" || path === "/work" || path === "/case-studies"
        ? "weekly"
        : "monthly",
    priority: path === "" ? 1 : path.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
