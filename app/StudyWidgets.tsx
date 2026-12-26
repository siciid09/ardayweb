"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { guides } from "./study-data";

export function StudyPlan() {
  const [minutes, setMinutes] = useState(30);
  const [complete, setComplete] = useState<number[]>([]);
  const unit = minutes / 5;
  return <div className="plan">
    <div className="durations">{[15,30,60].map(value=>
      <button key={value} aria-pressed={minutes===value} onClick={()=>{
        if (minutes!==value) { setMinutes(value); setComplete([]); }
      }}>{value} min</button>)}</div>
    {["Recall a topic from memory","Attempt questions without notes","Check mistakes and retry"].map((task,i)=>
      <button key={task} className="task" aria-pressed={complete.includes(i)} onClick={()=>
        setComplete(complete.includes(i) ? complete.filter(n=>n!==i) : [...complete,i])}>
        <span>{complete.includes(i) && <Check size={16}/>}</span>{task}<b>{unit * (i===1 ? 3 : 1)} min</b>
      </button>)}
    <div className="plan-track" aria-hidden="true"><i style={{transform: "scaleX(" + complete.length/3 + ")"}}/></div>
    <p aria-live="polite">{complete.length===3 ? "Session complete! Take a break." : complete.length+" of 3 steps complete"}</p>
  </div>
}

export function Flashcards() {
  const [index, setIndex] = useState(0);
  const [revealed, reveal] = useState(false);
  const card = guides[index];
  function move(step:number) {
    reveal(false);
    setIndex((index+step+guides.length)%guides.length);
  }
  return <div className="deck">
    <button className="flash" aria-pressed={revealed} onClick={()=>reveal(!revealed)}>
      <span>{card.name} · {revealed ? "Answer" : "Question"}</span>
      <strong key={index} aria-live="polite">{revealed ? card.answer : card.practice}</strong>
      <span><RotateCcw size={16}/>{revealed ? "See question" : "Reveal answer"}</span>
    </button>
    <div className="row"><button aria-label="Previous card" onClick={()=>move(-1)}><ArrowLeft/></button>
    {index+1} / {guides.length}<button aria-label="Next card" onClick={()=>move(1)}><ArrowRight/></button></div>
  </div>
}

export function SpeedLab() {
  const [distance, setDistance] = useState(120);
  const [hours, setHours] = useState(2);
  const speed = distance / hours;
  return <div className="plan speed-lab">
    <output aria-live="polite">{Number(speed.toFixed(1))} km/h</output>
    <p>Average speed = {distance} km ÷ {hours} h</p>
    <label>Distance <b>{distance} km</b>
      <input type="range" min="30" max="240" step="10" value={distance}
        onChange={event=>setDistance(Number(event.target.value))}/>
    </label>
    <label>Travel time <b>{hours} h</b>
      <input type="range" min="1" max="6" value={hours}
        onChange={event=>setHours(Number(event.target.value))}/>
    </label>
  </div>;
}
