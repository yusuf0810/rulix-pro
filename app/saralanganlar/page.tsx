
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./saralanganlar.css";

type Question = {
  id: number;
  image: string;
  text: string;
  options: {
    key: string;
    text: string;
  }[];
  correctAnswer?: string;
};

export default function SaralanganlarPage() {
  const [savedQuestions, setSavedQuestions] = useState<Question[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("rulix-saved-questions");

    if (saved) {
      setSavedQuestions(JSON.parse(saved));
    }
  }, []);

  function removeQuestion(id: number) {
    const updated = savedQuestions.filter((q) => q.id !== id);

    setSavedQuestions(updated);
    localStorage.setItem(
      "rulix-saved-questions",
      JSON.stringify(updated)
    );
  }

  return (
    <main className="saved-page">
      <header className="saved-header">
        <Link href="/mavzular">← Mavzularga qaytish</Link>
        <h1>★ Saralanganlar</h1>
        <p>Saqlab qo‘yilgan savollaringiz</p>
      </header>

      <div className="saved-count">
        Jami saqlangan savollar: {savedQuestions.length}
      </div>

      {savedQuestions.length === 0 ? (
        <div className="saved-empty">
          <div>☆</div>
          <h2>Hozircha savollar yo‘q</h2>
          <p>Test davomida yulduzchani bosib savollarni saqlang.</p>
          <Link href="/mavzular/ogohlantiruvchi-belgilar">
            Testga qaytish →
          </Link>
        </div>
      ) : (
        <div className="saved-list">
          {savedQuestions.map((question) => (
            <article className="saved-card" key={question.id}>
              <div className="saved-card-top">
                <h2>{question.id}-savol</h2>

                <button
                  onClick={() => removeQuestion(question.id)}
                  title="Saralanganlardan olib tashlash"
                >
                  ★
                </button>
              </div>

              <p>{question.text}</p>

              <img
                src={question.image}
                alt={`${question.id}-savol rasmi`}
              />

              <div className="saved-options">
                {question.options.map((option) => (
                  <div key={option.key}>
                    <b>{option.key}</b> — {option.text}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
