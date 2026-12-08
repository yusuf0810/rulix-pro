
"use client";

import { useEffect, useState } from "react";
import { getRulixStats } from "../rulix-stats";
import "./statistika.css";

export default function StatistikaPage() {
  const [stats, setStats] = useState({
    correct: 0,
    wrong: 0,
    days: 1,
  });

  useEffect(() => {
    const updateStats = () => {
      setStats(getRulixStats());
    };

    updateStats();

    window.addEventListener("rulix-stats-updated", updateStats);

    return () => {
      window.removeEventListener("rulix-stats-updated", updateStats);
    };
  }, []);

  const total = stats.correct + stats.wrong;

  const percentage =
    total === 0
      ? 0
      : Math.round((stats.correct / total) * 100);

  return (
    <main className="stats-page">
      <div className="stats-container">
        <button
          className="stats-back"
          onClick={() => (window.location.href = "/dashboard")}
        >
          ← Bosh sahifa
        </button>

        <header className="stats-header">
          <span>RULIX PRO • NATIJALAR</span>
          <h1>Mening statistikam</h1>
          <p>O‘qish jarayoningiz va test natijalaringiz</p>
        </header>

        <section className="stats-overview">
          <div className="stats-circle">
            <strong>{percentage}%</strong>
            <span>Natija</span>
          </div>

          <div>
            <h2>{percentage}%</h2>
            <p>To‘g‘ri javoblar foizi</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stats-card">
            <span>✓</span>
            <strong>{stats.correct}</strong>
            <p>To‘g‘ri javoblar</p>
          </div>

          <div className="stats-card">
            <span>✕</span>
            <strong>{stats.wrong}</strong>
            <p>Xato javoblar</p>
          </div>

          <div className="stats-card">
            <span>🎯</span>
            <strong>{total}</strong>
            <p>Yechilgan savollar</p>
          </div>

          <div className="stats-card">
            <span>⚡</span>
            <strong>{stats.days}</strong>
            <p>O‘qish kunlari</p>
          </div>
        </section>
      </div>
    </main>
  );
}
