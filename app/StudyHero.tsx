export default function StudyHero() {
  return (
<svg className="hero-art" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 530" fill="none">

<defs>
  <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#392bc1" opacity=".25"/></pattern>
  <linearGradient id="veil" x2=".85" y2=".9"><stop stopColor="#746cff"/><stop offset="1" stopColor="#4334e1"/></linearGradient>
  <linearGradient id="screen" x2=".8" y2="1"><stop stopColor="#f1f3ff"/><stop offset="1" stopColor="#bcbfff"/></linearGradient>
</defs>
<path fill="#9990ff" d="M103 424C30 362 24 193 153 100 286 4 498 43 547 190c55 166-56 269-164 286-105 17-214 1-280-52Z"/>
<circle cx="423" cy="160" r="116" fill="url(#dots)"/>
<ellipse cx="312" cy="470" rx="267" ry="19" fill="#120a49" opacity=".48"/>
<g stroke="#17163f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
<path className="flight" d="M59 239Q4 159 95 143c106-18 45-82 21-35-19 39 92 34 111-55" strokeDasharray="7 10" strokeWidth="2.5"/>
<g className="plane"><path fill="#fff" d="m174 42 92-24-37 72-14-31Z"/><path fill="#ffda50" d="m215 59 51-41-63 35-6 23Z"/><path d="m197 76 22-9"/>
</g><path className="shine" fill="#ffde54" d="m506 90 12 25 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4Z"/>
<path d="m549 183 17 5m-32 5 6 15M468 81l-11-16m27 8 2-20" stroke="#5741ee" strokeWidth="6"/>
{/* Oversized sweatshirt */}
<path fill="#ffbc34" d="M158 463c-16-42-2-127 42-170 24-24 62-39 99-42l98 12q51 6 81 70l37 130Z"/>
<path fill="#ffdc52" d="M199 296c-44 29-78 125-58 154 13 19 85 14 115 8l60-34-66-31-24-56"/>
<path d="M197 389q26-4 53 4m-42 10 28-9m206-45 11 29"/>
{/* Headscarf and headphones */}
<path fill="url(#veil)" d="M201 290c27-30 16-108 40-158 25-55 87-81 141-54 66 33 51 104 56 153 4 41 23 56 31 72-29 30-79 44-117 36-33-7-49-28-88-23-34 4-57-5-63-26Z"/>
<path fill="#3024bd" stroke="none" d="M251 282q74 30 96-40l74-22q-15 71-93 83-40 5-77-21"/>
<path fill="#a95338" d="M296 174q54-3 87-68 36 27 44 89c8 61-23 92-63 85-39-7-69-38-68-106Z"/>
<path fill="#c9704a" stroke="none" d="M311 181q46-17 73-65 29 27 36 73 9 53-21 74-21 12-43-2-32-19-45-80Z"/>
<path d="M335 183q10-9 22-5m38-9q9-6 17 1" strokeWidth="6"/>
<path d="M347 201q8 8 15-2m37-9q7 7 13-1m-30 2 7 18-8 3" strokeWidth="4"/>
<path fill="#fff" d="M363 229q19 3 34-7-8 29-34 7Z" strokeWidth="3"/>
<path stroke="#ed986b" strokeWidth="7" d="m337 218 12-2m57-9 7-2"/>
<path d="M253 206C230 61 357 19 405 110" strokeWidth="19"/><path d="M253 206C230 61 357 19 405 110" stroke="#fff" strokeWidth="11"/>
<g transform="rotate(-13 277 212)"><rect x="245" y="170" width="61" height="89" rx="29" fill="#ffca39"/><rect x="238" y="174" width="52" height="80" rx="25" fill="#ffe875"/><path className="sound" d="M261 192v42m-10-31v19m20-20v19" strokeWidth="5"/></g>
<path d="M261 256c-13 88 68 72 52 149" strokeWidth="3"/>
{/* Notebook and pencil */}
<path fill="#fff" d="M40 439q79-19 132 1 46-24 128-13l29 31-144 12-123-8Z"/>
<path fill="#b4afff" d="m40 439 134 18 126-30 29 31-144 12-123-8Z"/><path d="m174 457 11 13"/>
<path fill="#fff" d="M40 439q61-29 132 1 50-29 128-13l-126 30Z"/>
<path d="m89 435 51 6m62-1 35-7" stroke="#aaa4ec" strokeWidth="3"/>
<path fill="#bd6544" d="M208 421q9-26 41-26l64 19-9 30-40-12-37 4q-22 1-19-15Z"/>
<path fill="#fe8667" d="m203 444-48-94 13-7 46 96-1 17Z"/><path fill="#fff" d="m203 444 11-5-1 17Z"/>
<path fill="#c9704a" d="M246 417q-18-26-43-16l-10 6q-9 6-2 13-6 10 2 14-2 12 13 11l12-6 14 3q16 3 28-7"/>
<path d="m191 420 15-6m-13 20 17-7" strokeWidth="3"/>
{/* Laptop */}
<path fill="#9591ed" d="M231 448h271v19H251q-20 0-20-19Z"/>
<path fill="url(#screen)" d="M284 467q-13 0-10-15l38-150q3-13 17-13h230q13 0 9 14l-38 151q-3 13-16 13Z"/>
<path d="m327 304-35 140" stroke="#fff" strokeWidth="5"/>
<path d="M423 349v48m-24-24h48" stroke="#5144ee" strokeWidth="12" transform="skewX(-12) translate(80 0)"/>
<path className="spark" fill="#fff" strokeWidth="3" d="m93 261 7 25 25 8-25 7-7 26-7-26-25-7 25-8Z"/>
</g></svg>
  );
}
