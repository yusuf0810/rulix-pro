"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
{
id: 1,
question: "Yo‘l harakati qoidalariga ko‘ra, qizil chiroq yonganida nima qilish kerak?",
options: ["To‘xtash", "Davom etish", "Tezlikni oshirish", "Signal berish"],
correct: 0,
},
{
id: 2,
question: "Piyodalar o‘tish joyida kim ustuvor?",
options: ["Avtomobil", "Piyoda", "Velosiped", "Hech kim"],
correct: 1,
},
{
id: 3,
question: "Shahar ichida maksimal tezlik (yengil avtomobil uchun) necha km/soat?",
options: ["40", "60", "70", "90"],
correct: 1,
},
];

export default function TestPage() {
const [current, setCurrent] = useState(0);
const [selected, setSelected] = useState<number | null>(null);
const [score, setScore] = useState(0);
const [finished, setFinished] = useState(false);

const q = questions[current];

const handleAnswer = (index: number) => {
if (selected !== null) return;
setSelected(index);
if (index === q.correct) setScore(score + 1);
};

const next = () => {
if (current + 1 < questions.length) {
setCurrent(current + 1);
setSelected(null);
} else {
setFinished(true);
}
};

if (finished) {
return (
<div className="min-h-screen bg-[#0B0F1A] text-white flex flex-col items-center justify-center p-6">
<h1 className="text-3xl font-bold mb-4">Natija</h1>
<div className="text-6xl font-bold text-green-400 mb-6">
{score}/{questions.length}
</div>
<Link href="/" className="bg-green-600 px-8 py-3 rounded-2xl font-semibold">
Bosh sahifaga qaytish
</Link>
</div>
);
}

return (
<div className="min-h-screen bg-[#0B0F1A] text-white p-4">
<div className="flex justify-between items-center mb-6">
<Link href="/" className="text-2xl">←</Link>
<div className="text-sm text-gray-400">
{current + 1} / {questions.length}
</div>
</div>

  <div className="bg-[#151A2D] rounded-2xl p-6 mb-6">
    <h2 className="text-xl font-semibold leading-relaxed">{q.question}</h2>
  </div>

  <div className="space-y-3">
    {q.options.map((opt, i) => {
      let style = "bg-[#151A2D]";
      if (selected !== null) {
        if (i === q.correct) style = "bg-green-600";
        else if (i === selected) style = "bg-red-600";
      }
      return (
        <button
          key={i}
          onClick={() => handleAnswer(i)}
          className={`w-full text-left p-4 rounded-2xl font-medium transition ${style}`}
        >
          {opt}
        </button>
      );
    })}
  </div>

  {selected !== null && (
    <button
      onClick={next}
      className="mt-8 w-full bg-green-600 py-4 rounded-2xl font-semibold text-lg"
    >
      Keyingisi
    </button>
  )}
</div>
);
}