import { breadcrumbs, organization, website } from "../../public-schema";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, site } from "../../study-data";
import "../../home.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams(){ return guides.map(({slug})=>({slug})); }
async function guide({params}:Props){
  const {slug}=await params;
  return guides.find(g=>g.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props){
  const g=await guide(props);
  const title=g.title+" | "+g.name+" revision | ArdayCaawiye";
  const url=site+"/study/"+g.slug;
  return {title,description:g.intro,alternates:{canonical:url},robots:{index:true,follow:true},openGraph:{title,url,description:g.intro,images:["/share.png"],type:"article"},twitter:{card:"summary_large_image",images:["/share.png"]}};
}
export default async function Guide(props:Props){
  const g=await guide(props);
  const url = site + "/study/" + g.slug;
  const schema={"@context":"https://schema.org","@graph":[organization, website, breadcrumbs(g.title,url), {"@type":"LearningResource",name:g.title,description:g.intro,about:g.name,learningResourceType:"Study guide",url,inLanguage:"en",publisher:{"@id":organization["@id"]},isPartOf:{"@id":website["@id"]}}]};
  return <main className="home guide"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><article>
    <Link href="/#subjects">← ArdayCaawiye study guides</Link>
    <div className="label">{g.name} revision</div><h1>{g.title}</h1><p>{g.intro}</p>
    <h2>Worked example</h2><strong>{g.example}</strong><ol>{g.steps.map(s=><li key={s}>{s}</li>)}</ol>
    <h2>Your turn</h2><p>{g.practice}</p><details><summary>Check your answer +</summary><p>{g.answer}</p></details>
    <Link className="action" href="/#practice">Try the quick quiz →</Link>
    <nav className="guide-links" aria-label="Related study guides">
      {guides.filter(other=>other.slug!==g.slug).map(other=><Link key={other.slug} href={"/study/"+other.slug}>{other.name}</Link>)}
      <Link href="/about">About us</Link>
    </nav>
  </article></main>
}
