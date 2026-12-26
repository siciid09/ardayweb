import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock3, Heart, MapPin, RotateCcw } from "lucide-react";
import { PublicHeader, PublicFooter } from "../components/PublicChrome";
import HomeMotion from "../HomeMotion";
import { breadcrumbs, organization, website } from "../public-schema";
import { site } from "../study-data";
import "../home.css";
import "./about.css";

const title = "About ArdayCaawiye | Exam preparation in East Africa";
const description = "Meet ArdayCaawiye, a study companion for students in Ethiopia, Somaliland and Somalia. Learn how we bring past papers, lessons and revision notes together.";
const url = site + "/about";
const images = [{ url: "/about-share.png", width: 1200, height: 630, alt: "Arday means student. Caawiye means helper." }];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url }, robots: { index: true, follow: true },
  openGraph: { title, description, siteName: website.name, type: "website", url, images },
  twitter: { card: "summary_large_image", title, description, images },
};
const graph = {
  "@context": "https://schema.org",
  "@graph": [organization, website, breadcrumbs("About us", url), {
    "@type": "AboutPage", name: title, description, url, inLanguage: "en",
    mainEntity: { "@id": organization["@id"] }, isPartOf: { "@id": website["@id"] },
  }],
};
const habits = [
  [BookOpen, "Recall first", "Close your notes and write down what you remember. Open them again to check what you missed.", "/#flashcards", "Try a flashcard"],
  [Clock3, "Practise with a timer", "Choose a past paper and follow its time limit. Mark any questions that take longer than expected.", "/#plan", "Plan a session"],
  [RotateCcw, "Retry your mistakes", "Come back tomorrow and solve the questions you missed. Explain each step in your own words.", "/#practice", "Take a quiz"],
] as const;

export default function About() {
  return <div className="home about">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}/>
    <PublicHeader/>
    <main>
      <HomeMotion/>
      <header className="about-cover">
        <div className="wrap">
          <div className="label">About ArdayCaawiye</div>
          <h1><span lang="so">Arday</span> means <em>student.</em><br/><span lang="so">Caawiye</span> means <em>helper.</em></h1>
          <p>We help students across East Africa prepare for exams.</p>
        </div>
      </header>
      <div className="ribbon" aria-hidden="true">{[0,1].map(i=><div key={i}>
        {["Learn","Practise","Compete","Improve","Learn","Practise","Compete","Improve"].map((word,n)=><span key={n}>{word}</span>)}
      </div>)}</div>
      <section className="wrap blocky duo">
        <div><div className="label">Our mission</div><h2>More time to practise.</h2>
          <p>We bring past papers, video lessons and notes together so you spend less time searching. When a question trips you up, you can revisit the topic and try again.</p>
        </div>
        <aside className="student-note"><Heart fill="currentColor" aria-hidden="true"/><h3>Made for students</h3>
          <p>Choose your grade and region to find relevant materials. You can also explore our free guides before creating an account.</p>
          <Link href="/#subjects">Browse free guides <ArrowRight size={18}/></Link>
        </aside>
      </section>
      <section className="soft"><div className="wrap blocky">
        <div className="label">How we study</div><h2>Three habits to try this week</h2>
        <div className="habits">{habits.map(([Icon,name,text,href,action])=>
          <article key={name}><Icon size={32} aria-hidden="true"/><h3>{name}</h3><p>{text}</p><Link href={href}>{action} <ArrowRight size={18}/></Link></article>
        )}</div>
      </div></section>
      <section className="wrap blocky duo">
        <div><div className="label">Where our students are</div><h2>Studying across East Africa</h2>
          <p>We serve students in Ethiopia, Somaliland and Somalia, including Puntland and Banaadir. Papers and lessons vary by grade and region.</p>
        </div>
        <ul className="places">{["Ethiopia","Somaliland","Somalia"].map(place=><li key={place}><MapPin aria-hidden="true"/>{place}</li>)}</ul>
      </section>
      <section className="hero closing"><div className="wrap blocky"><h2>Come study with us</h2>
        <div className="buttons"><Link className="action yellow" href="/auth?signup=1">Start studying free <ArrowRight/></Link><Link href="/#download">Download the Android app</Link></div>
      </div></section>
    </main>
    <PublicFooter/>
  </div>;
}
