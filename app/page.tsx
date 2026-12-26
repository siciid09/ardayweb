import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Swords, CirclePlay, Plus, Pencil, Star, MessageCircle } from "lucide-react";
import Practice from "./Practice";
import { faq, guides, site } from "./study-data";
import "./home.css";

const title = "ArdayCaawiye | Grade 8 & Form 4 Exam Prep in Somalia and Somaliland";
const description = "Prepare for Grade 8 and Form 4 exams with past papers, video lessons and practice quizzes. Try a free question or read a worked example from ArdayCaawiye.";
const play = "https://play.google.com/store/apps/details?id=com.ardaycaawiye.app";
export const metadata = {
  title, description, alternates:{canonical:"/"}, robots:{index:true,follow:true},
  openGraph:{title,description,url:site,siteName:"ArdayCaawiye",type:"website",images:["/share.png"]},
  twitter:{card:"summary_large_image",title,description,images:["/share.png"]},
};
const graph = {"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":site+"/#organization",name:"ArdayCaawiye",url:site,logo:site+"/icon.png"},
  {"@type":"WebSite",name:"ArdayCaawiye",url:site,description,publisher:{"@id":site+"/#organization"}},
  {"@type":"FAQPage",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))},
]};
const tools = [
  [FileText,"Past papers","Choose a paper for your grade and region. Set a timer and see which questions slow you down."],
  [CirclePlay,"Video lessons","Revisit a tricky topic. Pause before the next step and see if you can finish the example yourself."],
  [BookOpen,"Digital library","Find books and revision notes by subject. Keep a short list of formulas and definitions to review."],
  [Swords,"Quiz Arena","Challenge another student to a quiz and practise recalling answers under pressure."],
] as const;

function Brand(){return <Link className="brand" href="/"><Image src="/ardaycaawiye.png" alt="" width={60} height={27} loading="eager"/>ArdayCaawiye</Link>}
export default function Home(){
  return <div className="home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>
    <header className="wrap row"><Brand/><nav><a href="#tools">Study tools</a><a href="#subjects">Subjects</a><a href="#faq">FAQs</a></nav><div className="row account"><Link href="/auth">Sign in</Link><Link className="action" href="/auth?signup=1">Get started <ArrowRight/></Link></div></header>
    <main>
      <div className="hero"><div className="wrap split">
        <div><div className="eyebrow"><i/> Grade 8 &amp; Form 4 exam prep</div>
        <h1>Walk into<br/>your exams<br/><em>confident.</em></h1>
        <p>Practise with past papers, watch video lessons and test yourself with quizzes built for students in Somalia and Somaliland.</p>
        <div className="buttons"><Link className="action yellow" href="/auth?signup=1">Start studying free <ArrowRight/></Link><a href="#subjects">Explore subjects ↓</a></div></div>
        <div className="demo"><Star className="star" fill="#ffe26a" strokeWidth={1.5}/><Pencil className="pencil" fill="#baaaff" strokeWidth={1.6}/><Practice/></div>
      </div></div>
      <section className="wrap blocky" id="subjects"><div className="label">Free study guides</div><h2>Pick a subject and try a question.</h2>
        <div className="cards">{guides.map(g=><Link href={"/study/"+g.slug} key={g.slug}><span>{g.symbol}</span><h3>{g.name}</h3><p>{g.title}</p><ArrowRight/></Link>)}</div>
      </section>
      <section className="soft" id="tools"><div className="wrap blocky"><div className="label">Inside ArdayCaawiye</div><h2>What do you want to work on?</h2><div className="tools">{tools.map(([Icon,name,text])=><article key={name}><Icon/><div><h3>{name}</h3><p>{text}</p></div></article>)}</div><Link className="action" href="/dashboard">Open your dashboard <ArrowRight/></Link></div></section>
      <section className="wrap blocky faq" id="faq"><div><div className="label">FAQs</div><h2>Before you start</h2><a href="https://wa.me/252633227084"><MessageCircle size={20}/> Ask us on WhatsApp</a></div><div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div></section>
      <section className="hero closing"><div className="wrap blocky"><h2>Ready for your first study session?</h2><p>Choose your grade and region to find your next paper.</p><div className="buttons"><Link className="action yellow" href="/auth?signup=1">Create a free account <ArrowRight/></Link><a href={play}>Get the Android app ↗</a></div></div></section>
    </main>
    <footer className="wrap row"><Brand/><small>© {new Date().getFullYear()} ArdayCaawiye</small><a href="#practice">Try the quiz ↑</a></footer>
  </div>
}
