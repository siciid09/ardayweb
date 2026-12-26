"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCcw, Zap } from "lucide-react";

const questions = [
  ["Mathematics", "If 3x + 5 = 20, what is x?", ["3", "5", "7", "15"], 1, "Subtract 5 from both sides, then divide 15 by 3. So x = 5."],
  ["Biology", "Where does photosynthesis take place in a plant cell?", ["Nucleus", "Vacuole", "Chloroplast", "Cell wall"], 2, "Chloroplasts contain chlorophyll, which absorbs light for photosynthesis."],
  ["Physics", "A bus travels 90 km in 2 hours. What is its average speed?", ["45 km/h", "90 km/h", "180 km/h", "30 km/h"], 0, "Divide distance by time. 90 km ÷ 2 hours = 45 km/h."],
] as const;

export default function Practice() {
  const [step, setStep] = useState(0);
  const [answer, choose] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [subject, prompt, options, correct, explanation] = questions[step];
  const done = answer !== null;
  const last = step === questions.length - 1;
  return <div className="paper" role="group" aria-label="Sample quiz">
    <div className="row"><strong><Zap size={18} fill="currentColor"/> Quick quiz</strong><small>{step + 1} / {questions.length}</small></div>
    <div className="meter">{questions.map(([name], i) => <i key={name} className={i <= step ? "filled" : ""}/>)}</div>
    <span className="tag">{subject}</span>
    <h2 key={step}>{prompt}</h2>
    <div className="answers">{options.map((option,i) => <button key={option} disabled={done} className={done ? i === correct ? "right" : i === answer ? "wrong" : "" : ""} onClick={() => {choose(i); if(i === correct) setScore(score+1);}}><b>{"ABCD"[i]}</b>{option}{done && i === correct && <Check size={17}/>}</button>)}</div>
    <div aria-live="polite" className="feedback">{done ? <><b>{answer === correct ? "Correct! " : "Review this one. "}</b>{explanation}{last && <strong className="result"> Score {score}/{questions.length}</strong>}</> : "Choose an answer to see how it works."}</div>
    {done && <button className="action" onClick={() => {choose(null);setStep(last ? 0 : step+1);if(last)setScore(0);}}>{last ? <>Try again <RotateCcw/></> : <>Next question <ArrowRight/></>}</button>}
  </div>;
}
