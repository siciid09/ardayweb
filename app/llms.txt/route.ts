import { guides, site } from "../study-data";
export const dynamic = "force-static";
export function GET() {
  return new Response([
    "# ArdayCaawiye", "",
    "> Exam preparation for students across East Africa, including Ethiopia, Somaliland and Somalia. Public guides contain worked examples and practice questions.", "",
    "## Public resources", "",
    "- [ArdayCaawiye](" + site + "/): Study tools, quiz and frequently asked questions.",
    "- [About ArdayCaawiye](" + site + "/about): Mission, study methods and regions served.",
    "- [Android app](" + site + "/#download): Google Play download and QR code.",
    "", "## Study guides", "",
    ...guides.map(g => "- [" + g.name + "](" + site + "/study/" + g.slug + "): " + g.title),
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
