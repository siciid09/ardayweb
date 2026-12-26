import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Swords, CirclePlay, Plus, Pencil, Star, Timer, Trophy, MessageCircle } from "lucide-react";
import { StudyPlan, Flashcards } from "./StudyWidgets";
import HomeMotion from "./HomeMotion";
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
    <header className="wrap row"><Brand/><nav><a href="#subjects">Subjects</a><a href="#practice">Quick quiz</a><a href="#plan">Study plan</a><a href="#faq">FAQs</a></nav><div className="row account"><Link href="/auth">Sign in</Link><Link className="action" href="/auth?signup=1">Get started <ArrowRight/></Link></div></header>
    <main>
      <HomeMotion/>
      <section className="intro"><div className="wrap duo">
        <div><div className="eyebrow"><i/>Grade 8 &amp; Form 4 exam prep</div>
          <h1>Study smarter.<br/>Walk in <em>ready.</em></h1>
          <p>Get ready for exams in Somalia and Somaliland with past papers, video lessons and quizzes matched to your grade.</p>
          <div className="buttons"><Link className="action" href="/auth?signup=1">Start studying free <ArrowRight/></Link><a className="trial" href="#practice"><CirclePlay/> Try a quiz</a></div>
        </div>
        <Image src="/study-hero.svg" width={620} height={530} loading="eager" unoptimized alt=""/>
      </div></section>
      <section className="wrap blocky" id="subjects"><div className="label">Free study guides</div><h2>What are you studying today?</h2>
        <div className="cards">{guides.map(g=><Link href={"/study/"+g.slug} key={g.slug}><span>{g.symbol}</span><h3>{g.name}</h3><p>{g.title}</p><ArrowRight/></Link>)}</div>
      </section>
      <section className="soft" id="tools"><div className="wrap blocky"><div className="label">Inside ArdayCaawiye</div><h2>What do you want to work on?</h2><div className="tools">{tools.map(([Icon,name,text])=><article key={name}><Icon/><div><h3>{name}</h3><p>{text}</p></div></article>)}</div><Link className="action" href="/dashboard">Open your dashboard <ArrowRight/></Link></div></section>
      <section id="practice" className="hero"><div className="wrap split">
        <div className="blocky"><div className="eyebrow"><i/>Quick quiz</div><h2>Three questions.<br/>How many can <em>you get?</em></h2>
        <p>Try maths, biology and physics. Get an explanation after every answer, then beat your score on a second round.</p></div>
        <div className="demo"><Star className="star" fill="#ffe26a" strokeWidth={1.5}/><Pencil className="pencil" fill="#baaaff" strokeWidth={1.6}/><Practice/></div>
      </div></section>
      <section className="wrap blocky duo" id="plan">
        <div><div className="label">Study planner</div><h2>How much time do you have?</h2>
        <p>Choose a session length and tick off each step as you go. Pick one topic, grab a notebook and start with what you remember.</p></div><StudyPlan/>
      </section>
      <section className="papers" id="papers"><div className="wrap blocky duo">
        <div className="exam-sheet"><div className="row"><b>EXAM PRACTICE</b><Timer/></div><h3>Past paper checklist</h3>
        <ol><li>Match the grade, region and subject.</li><li>Set a timer using the paper?s time limit.</li><li>Mark the questions you skipped.</li><li>Retry them tomorrow without notes.</li></ol></div>
        <div><div className="label">Past papers</div><h2>Make exam day feel familiar.</h2>
        <p>Practise with an earlier paper under timed conditions. When you finish, separate the topics you need to revisit from questions that just needed more time.</p>
        <Link className="action" href="/exams">Find past papers <ArrowRight/></Link></div>
      </div></section>
      <section className="wrap blocky duo" id="flashcards">
        <div><div className="label">Flashcards</div><h2>Can you recall it without looking?</h2><p>Say your answer out loud, then flip the card to check your reasoning. Use the arrows to switch subjects.</p></div>
        <Flashcards/>
      </section>
      <section id="arena"><div className="wrap blocky duo">
        <div><div className="label">Quiz Arena</div><h2>Ready for a little competition?</h2>
        <p>Practise on your own in a solo quiz or challenge another student in a live match with ArdayCaawiye Pro.</p>
        <Link href="/arena" className="action yellow">Enter the Arena <ArrowRight/></Link></div>
        <div className="match" aria-hidden="true"><div><Trophy/>Solo</div><b>VS</b><div><Swords/>Challenge</div></div>
      </div></section>
      <section className="wrap blocky faq" id="faq"><div><div className="label">FAQs</div><h2>Before you start</h2><a href="https://wa.me/252633227084"><MessageCircle size={20}/> Ask us on WhatsApp</a></div><div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div></section>
      <section className="hero closing"><div className="wrap blocky"><h2>Ready for your first study session?</h2><p>Choose your grade and region to find your next paper.</p><div className="buttons"><Link className="action yellow" href="/auth?signup=1">Create a free account <ArrowRight/></Link><a href={play}>Get the Android app ↗</a></div></div></section>
    </main>
    <footer className="wrap row"><Brand/><small>© {new Date().getFullYear()} ArdayCaawiye</small><a href="#practice">Try the quiz ↑</a></footer>
  </div>
}
