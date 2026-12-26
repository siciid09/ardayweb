import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Swords, CirclePlay, Plus, Pencil, Star, Timer, Trophy, Download, MapPin, Check, MessageCircle } from "lucide-react";
import { StudyPlan, Flashcards, SpeedLab } from "./StudyWidgets";
import StudyHero from "./StudyHero";
import HomeMotion from "./HomeMotion";
import Practice from "./Practice";
import { faq, guides, site } from "./study-data";
import "./home.css";

const title = "ArdayCaawiye | Exam Prep & Study Guides for East Africa";
const description = "Study for exams across East Africa, including Ethiopia, Somaliland and Somalia. Explore past papers, video lessons, free quizzes and worked examples.";
const play = "https://play.google.com/store/apps/details?id=com.ardaycaawiye.app";
export const metadata = {
  title, description, alternates:{canonical:"/"}, robots:{index:true,follow:true},
  openGraph:{title,description,url:site,siteName:"ArdayCaawiye",type:"website",images:["/share.png"]},
  twitter:{card:"summary_large_image",title,description,images:["/share.png"]},
};
const graph = {"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":site+"/#organization",name:"ArdayCaawiye",url:site,logo:site+"/icon.png",areaServed:["East Africa","Ethiopia","Somaliland","Somalia"]},
  {"@type":"WebSite",name:"ArdayCaawiye",url:site,description,publisher:{"@id":site+"/#organization"}},
  {"@type":"MobileApplication",name:"ArdayCaawiye",operatingSystem:"Android",applicationCategory:"EducationalApplication",installUrl:play,image:site+"/icon.png"},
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
    <header className="wrap row"><Brand/><nav><a href="#subjects">Subjects</a><a href="#practice">Quick quiz</a><a href="#download">Download app</a><a href="#faq">FAQs</a></nav><div className="row account"><Link href="/auth">Sign in</Link><Link className="action" href="/auth?signup=1">Get started <ArrowRight/></Link></div></header>
    <main>
      <HomeMotion/>
      <section className="intro"><div className="wrap duo">
        <div><div className="eyebrow"><i/>ArdayCaawiye &middot; Student hub</div>
          <h1>Exam prep for<br/><em>East Africa.</em></h1>
          <p>Studying in Ethiopia, Somaliland, Somalia or elsewhere in East Africa? Choose your grade and region to find past papers, video lessons and quizzes.</p>
          <div className="buttons"><Link className="action" href="/auth?signup=1">Start studying free <ArrowRight/></Link><a className="trial" href="#download"><Download/> Download app</a></div>
        </div>
        <div className="art-stage">
          <div className="orbit" aria-hidden="true"><i/><i/></div>
          <StudyHero/>
          <div className="formula" aria-hidden="true">a&sup2; + b&sup2; = c&sup2;</div>
          <div className="wave" aria-hidden="true">{[0,1,2,3,4].map(n=><i key={n}/>)}</div>
        </div>
      </div>
      <div className="ribbon" aria-hidden="true">
        {[0,1].map(i=><div key={i}>{["Mathematics","Biology","Physics","Chemistry","Past papers","Video lessons","Quiz Arena","Flashcards"].map(text=><span key={text}>{text}</span>)}</div>)}
      </div></section>
      <section className="wrap blocky" id="subjects"><div className="label">Free study guides</div><h2>What are you studying today?</h2>
        <div className="cards">{guides.map(g=><Link href={"/study/"+g.slug} key={g.slug}><span>{g.symbol}</span><h3>{g.name}</h3><p>{g.title}</p><ArrowRight/></Link>)}</div>
      </section>
      <section className="regions" id="regions">
        <div className="wrap blocky duo">
          <div><div className="label">Study by region</div><h2>Find materials for your school.</h2>
            <p>Choose your region and grade when you set up your profile. The papers and lessons you see depend on those choices.</p>
            <Link className="action" href="/auth?signup=1">Set up my profile <ArrowRight/></Link>
          </div>
          <ul>{["Ethiopia","Somaliland","Somalia","Puntland","Banaadir"].map(region =>
            <li key={region}><MapPin size={19}/>{region}</li>)}</ul>
        </div>
      </section>
      <section className="soft" id="tools"><div className="wrap blocky"><div className="label">Inside ArdayCaawiye</div><h2>What do you want to work on?</h2><div className="tools">{tools.map(([Icon,name,text])=><article key={name}><Icon/><div><h3>{name}</h3><p>{text}</p></div></article>)}</div><Link className="action" href="/dashboard">Open your dashboard <ArrowRight/></Link></div></section>
      <section id="practice" className="hero"><div className="wrap split">
        <div className="blocky"><div className="eyebrow"><i/>Quick quiz</div><h2>Three questions.<br/>How many can <em>you get?</em></h2>
        <p>Try maths, biology and physics. Get an explanation after every answer, then beat your score on a second round.</p></div>
        <div className="demo"><Star className="star" fill="#ffe26a" strokeWidth={1.5}/><Pencil className="pencil" fill="#baaaff" strokeWidth={1.6}/><Practice/></div>
      </div></section>
      <section id="download">
        <div className="wrap blocky duo">
          <div>
            <div className="label">Android app</div><h2>Take ArdayCaawiye with you.</h2>
            <p>Open a past paper on the bus, review a lesson between classes or try a quiz on your phone.</p>
            <a className="action store-link" href={play}><Download/> Download on Google Play</a>
            <p className="store-note">Using a computer? Scan the QR code with your Android phone.</p>
          </div>
          <div className="app-display">
            <Image src="/icon.png" width={144} height={144} alt="ArdayCaawiye app icon" unoptimized/>
            <a href={play} aria-label="Open ArdayCaawiye on Google Play"><Image src="/google-play-qr.svg" width={180} height={180} alt="QR code for Google Play" unoptimized/></a>
          </div>
        </div>
      </section>
      <section className="wrap blocky duo" id="plan">
        <div><div className="label">Study planner</div><h2>How much time do you have?</h2>
        <p>Choose a session length and tick off each step as you go. Pick one topic, grab a notebook and start with what you remember.</p></div><StudyPlan/>
      </section>
      <section className="papers" id="papers"><div className="wrap blocky duo">
        <div className="exam-sheet"><div className="row"><b>EXAM PRACTICE</b><Timer/></div><h3>Past paper checklist</h3>
        <ol><li>Match the grade, region and subject.</li><li>Set a timer using the time limit on the paper.</li><li>Mark the questions you skipped.</li><li>Retry them tomorrow without notes.</li></ol></div>
        <div><div className="label">Past papers</div><h2>Make exam day feel familiar.</h2>
        <p>Practise with an earlier paper under timed conditions. When you finish, separate the topics you need to revisit from questions that just needed more time.</p>
        <Link className="action" href="/exams">Find past papers <ArrowRight/></Link></div>
      </div></section>
      <section id="library" className="wrap blocky duo">
        <div><div className="label">Digital library</div><h2>Build your revision list.</h2>
          <p>Start with a textbook to understand a topic. Use a revision guide to recap the key ideas, then check what you remember with a past paper.</p>
          <Link className="action" href="/library">Browse the library <ArrowRight/></Link>
        </div>
        <div className="books" aria-hidden="true">{["Textbooks","Revision guides","Study notes"].map(name=><div key={name}><BookOpen/>{name}</div>)}</div>
      </section>
      <section className="soft" id="lab"><div className="wrap blocky duo">
        <SpeedLab/>
        <div><div className="label">Interactive physics</div><h2>What changes when you double the time?</h2>
          <p>Keep the distance fixed and move the time slider. Compare the average speeds, then try a question on your own.</p>
          <Link className="action" href="/study/physics">Try the worked example <ArrowRight/></Link>
        </div>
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
      <section className="wrap blocky" id="access">
        <div className="label">Access options</div><h2>What can I study for free?</h2>
        <div className="options">
          <article><h3>Free practice</h3><p>Start here without signing in.</p>
            <ul><li><Check/>Four subject guides</li><li><Check/>Quiz and flashcards</li><li><Check/>Study planner and physics exercise</li></ul>
            <a href="#practice">Take the free quiz <ArrowRight/></a>
          </article>
          <article><h3>ArdayCaawiye Pro</h3><p>Sign in to see current plans and pricing.</p>
            <ul><li><Check/>Premium lessons and papers</li><li><Check/>Live student challenges</li><li><Check/>Unlimited solo missions</li></ul>
            <Link href="/subscription">Explore Pro <ArrowRight/></Link>
          </article>
        </div>
      </section>
      <section className="wrap blocky faq" id="faq"><div><div className="label">FAQs</div><h2>Before you start</h2><a href="https://wa.me/252633227084"><MessageCircle size={20}/> Ask us on WhatsApp</a></div><div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div></section>
      <section className="hero closing"><div className="wrap blocky"><h2>Ready for your first study session?</h2><p>Choose your grade and region to find your next paper.</p><div className="buttons"><Link className="action yellow" href="/auth?signup=1">Create a free account <ArrowRight/></Link><a href={play}>Get the Android app ↗</a></div></div></section>
    </main>
    <footer className="wrap row"><Brand/><small>© {new Date().getFullYear()} ArdayCaawiye</small><a href="#practice">Try the quiz ↑</a></footer>
  </div>
}
