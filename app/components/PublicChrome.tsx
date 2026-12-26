import Image from "next/image";
import Link from "next/link";

function Brand() {
  return <Link className="brand" href="/">
    <Image src="/ardaycaawiye.png" alt="" width={60} height={27} loading="eager"/>
    ArdayCaawiye
  </Link>;
}

export function PublicHeader() {
  return <header className="wrap row">
    <Brand/>
    <nav aria-label="Main">
      <Link href="/#subjects">Subjects</Link>
      <Link href="/#practice">Quick quiz</Link>
      <Link href="/#download">Download app</Link>
      <Link href="/about">About us</Link>
    </nav>
    <div className="row account">
      <Link href="/auth">Sign in</Link>
      <Link className="action" href="/auth?signup=1">Get started <span aria-hidden="true">→</span></Link>
    </div>
  </header>;
}

export function PublicFooter() {
  return <footer className="wrap row">
    <Brand/>
    <small>© {new Date().getFullYear()} ArdayCaawiye</small>
    <Link href="/about">About us</Link>
    <Link href="/#faq">FAQs</Link>
    <Link href="/#practice">Try the quiz</Link>
  </footer>;
}
