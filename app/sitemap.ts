import type { MetadataRoute } from "next";
import { guides, site } from "./study-data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site + "/" }, { url: site + "/about" }, ...guides.map(g => ({ url: site + "/study/" + g.slug }))];
}
