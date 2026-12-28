import type { MetadataRoute } from "next";
import { FEATURED } from "@/features/projects/constants/project-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/resume/",
    ...FEATURED.ko.map(({ id }) => `/projects/${id}/`),
  ].map((path) => ({ url: `https://about.zziny.me${path}` }));
}
