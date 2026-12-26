import type { MetadataRoute } from "next";
import { guides, site } from "./study-data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site + "/" }, ...guides.map(g => ({ url: site + "/study/" + g.slug }))];
}
