"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useRouter } from "next/navigation";
import { getRulixStats } from "../rulix-stats";
import "./dashboard.css";

const menu = [
{ icon: "⌂", title: "Bosh sahifa" },
{ icon: "▤", title: "Darslik" },
{ icon: "▷", title: "Test yechish" },
{ icon: "▱", title: "Mavzular" },
{ icon: "▦", title: "Barcha testlar" },
{ icon: "⚠", title: "Yo‘l belgilari" },
{ icon: "#", title: "Raqamli savollar" },
{ icon: "▣", title: "Real imtihon" },
{ icon: "♡", title: "Xatolarni tuzatish" },
{ icon: "▣", title: "Biletlar" },
{ icon: "☆", title: "Saralanganlar" },
{ icon: "▥", title: "Statistika" },
{ icon: "⚙", title: "Sozlamalar" },
];

const cards = [
{ icon: "▱", title: "Mavzular", color: "purple", badge: "86%" },
{ icon: "▦", title: "Barcha testlar", color: "blue" },
{ icon: "⚠", title: "Yo‘l belgilari", color: "cyan" },
{ icon: "▦", title: "50/100 talik", color: "blue" },
{ icon: "#", title: "Raqamli savollar", color: "purple" },
{ icon: "▣", title: "Real imtihon", color: "cyan" },
{ icon: "♡", title: "Xatolarni tuzatish", color: "pink" },
{ icon: "▣", title: "Biletlar", color: "orange", badge: "73%" },
{ icon: "☆", title: "Saralanganlar", color: "yellow" },
{ icon: "▢", title: "O‘xshash savollar", color: "purple" },
{ icon: "▥", title: "Statistika", color: "blue" },
{ icon: "⚙", title: "Sozlamalar", color: "silver" },
];

export default function DashboardPage() {
const [active, setActive] = useState("Bosh sahifa");
const [search, setSearch] = useState("");
const router = useRouter();
const [userMenuOpen, setUserMenuOpen] = useState(false);
const [userPhone, setUserPhone] = useState("");

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    setUserPhone(user?.phoneNumber || "");
  });

  return () => unsubscribe();
}, []);

const handleLogout = async () => {
  await signOut(auth);
  router.replace("/login");
};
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
window.addEventListener("storage", updateStats);

return () => {
  window.removeEventListener("rulix-stats-updated", updateStats);
  window.removeEventListener("storage", updateStats);
};
}, []);

const total = stats.correct + stats.wrong;

const percentage =
total === 0
? 0
: Math.round((stats.correct / total) * 100);

const filteredCards = cards.filter((card) =>
card.title.toLowerCase().includes(search.toLowerCase())
);

return (
<main className="rulix-app">
  {/* CHAP MENYU - LOGO O'ZGARMAYDI */}
  
  <aside className="rulix-sidebar">
    <div className="rulix-logo">
      <img src="/logo.png" alt="RULIX PRO" />
      <div>
        RULIX
        <span>PRO</span>
      </div>
    </div>

    <nav className="rulix-navigation">
      {menu.map((item) => (
        <button
          key={item.title}
          className={`rulix-nav-item ${
            active === item.title ? "active" : ""
          }`}
          onClick={() => {
  if (item.title === "Statistika") {
    router.push("/statistika");
  } else {
    setActive(item.title);
  }
}}
        >
          <span>{item.icon}</span>
          {item.title}
        </button>
      ))}
    </nav>

    <button
      className="rulix-support"
      onClick={() => setActive("Qo‘llab-quvvatlash")}
    >
      ♧ Qo‘llab-quvvatlash
    </button>

  </aside>

  {/* ASOSIY QISM */}

  <section className="rulix-main">

    {/* GELIK VA NEON YO'LLI BANNER */}

    <section className="rulix-hero">

      <div className="rulix-hero-content">
        <h1>{active}</h1>

        <p>
          Haydovchilik imtihoniga tayyorlanish platformasi
        </p>
      </div>

      <div className="rulix-header-right">
        <button className="rulix-notification">♧</button>

<div className="rulix-user-wrapper">
  <button
    className="rulix-user"
    onClick={() => setUserMenuOpen(!userMenuOpen)}
  >
    <div className="rulix-avatar">U</div>
    <span>Foydalanuvchi</span>
    <span>⌄</span>
  </button>

  {userMenuOpen && (
    <div className="rulix-user-menu">

      <div className="user-menu-top">
        <div className="user-menu-avatar">U</div>
        <div>
          <strong>Foydalanuvchi</strong>
          <span>RULIX PRO a’zosi</span>
              </div>
  </div>

      <div className="user-premium">
        <span>✦ PRO PREMIUM</span>
        <h3>Imtihondan birinchi urinishda o‘ting</h3>
        <p>PRO imkoniyatlarini oching</p>
      </div>

      <div className="user-menu-info">
  <small>Telefon raqami</small>
  <strong>{userPhone || "Raqam topilmadi"}</strong>
</div>

      <button className="user-menu-item"
        onClick={() => {
          router.push("/profil");
          setUserMenuOpen(false);
        }}>
        ♙ <span>Profil</span>
      </button>

      <button className="user-menu-item"
        onClick={() => {
          setActive("Sozlamalar");
          setUserMenuOpen(false);
        }}>
        ⚙ <span>Sozlamalar</span>
      </button>

      <button className="user-menu-item"
        onClick={() => {
          setActive("Faol qurilmalar");
          setUserMenuOpen(false);
        }}>
        ▣ <span>Faol qurilmalar</span>
     </button>

     <button
  className="user-menu-item"
  onClick={() => {
    setActive("Texnik yordam");
    setUserMenuOpen(false);
  }}
>
  ⓘ <span>Texnik yordam</span>
</button>

      <button className="user-menu-logout" onClick={handleLogout}>
        ⇥ <span>Chiqish</span>
               </button>
        </div>
      )}
    </div>
     </div>
     </section>
    {/* O'QISH JARAYONI */}

    <section className="rulix-progress">

      <div
        className="rulix-progress-circle"
        style={{
          background: `conic-gradient(#b52cff ${percentage}%, #263b80 ${percentage}%)`,
        }}
      >
        <div>{percentage}%</div>
      </div>

      <div className="rulix-progress-info">

        <span>O‘QISH JARAYONI</span>

        <h2>{percentage}%</h2>

        <div className="rulix-progress-track">
          <div
            className="rulix-progress-fill"
style={{ width: `${percentage}%` }}
          />
        </div>

      </div>

      <div className="rulix-progress-message">

        <strong>
          {total === 0
            ? "Siz hali test yechishni boshlamadingiz."
            : "Ajoyib! O‘qishni davom ettiring."}
        </strong>

        <p>
          Darslikni o‘qing yoki test yechib,
          tayyorgarlikni boshlang!
        </p>

        <div className="rulix-progress-stats">
          <span>⚡ {stats.days} kun</span>
          <span>✓ {stats.correct} to‘g‘ri</span>
          <span>✕ {stats.wrong} xato</span>
        </div>

      </div>

    </section>

    {/* DARSLIK VA TEST YECHISH */}

    <section className="rulix-featured">

      <button
        className="rulix-feature-card lesson-card"
        onClick={() => setActive("Darslik")}
      >
        <span className="feature-icon">▤</span>

        <div>
          <h2>Darslik</h2>
          <p>Nazariy ma’lumotlar va qoidalar</p>
        </div>

        <span className="feature-arrow">→</span>
      </button>

      <button
        className="rulix-feature-card test-card"
        onClick={() => setActive("Test yechish")}
      >
        <span className="feature-icon">▷</span>

        <div>
          <h2>Test yechish</h2>
          <p>Bilimingizni sinab ko‘ring</p>
        </div>

        <span className="feature-arrow">→</span>
      </button>

    </section>
    
{active === "Statistika" && (
  <section className="rulix-sections">
    <div className="rulix-section-heading">
      <div>
        <span>RULIX PRO NATIJALARI</span>
        <h2>Mening statistikalarim</h2>
      </div>
    </div>

    <div className="rulix-card-grid">
      <div className="rulix-card card-blue">
        <strong>{stats.correct}</strong>
        <p>To‘g‘ri javoblar</p>
      </div>

      <div className="rulix-card card-purple">
        <strong>{stats.wrong}</strong>
        <p>Xato javoblar</p>
      </div>

      <div className="rulix-card card-cyan">
        <strong>{total}</strong>
        <p>Yechilgan savollar</p>
      </div>

      <div className="rulix-card card-pink">
        <strong>{percentage}%</strong>
        <p>To‘g‘ri javob foizi</p>
      </div>

      <div className="rulix-card card-blue">
        <strong>{stats.days}</strong>
        <p>O‘qish kunlari</p>
      </div>
    </div>
  </section>
)}
    {/* BARCHA BO'LIMLAR */}

    <section className="rulix-sections">

      <div className="rulix-section-heading">

        <div>
          <span>PLATFORMANING IMKONIYATLARI</span>
          <h2>Barcha bo‘limlar</h2>
        </div>

        <input
          type="search"
          className="rulix-search"
          placeholder="Bo‘lim qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="rulix-card-grid">

        {filteredCards.map((card) => (
          <button
            key={card.title}
            className={`rulix-card card-${card.color}`}
           onClick={() => {
  if (card.title === "Mavzular") {
    router.push("/mavzular");
  } else if (card.title === "Saralanganlar") {
    router.push("/saralanganlar");
  } else if (card.title === "Statistika") {
    router.push("/statistika");
  } else {
    setActive(card.title);
  }
}}
  >
    <span className="rulix-card-icon">
              {card.icon}
            </span>

            <strong>{card.title}</strong>

            {card.badge && (
              <span className="rulix-card-badge">
                {card.badge}
              </span>
            )}

            <span className="rulix-card-arrow">→</span>
          </button>
        ))}

        {filteredCards.length === 0 && (
          <p className="rulix-empty">
            Bo‘lim topilmadi.
          </p>
        )}

      </div>

    </section>

    <footer className="rulix-footer">
      © 2026 RULIX PRO. Barcha huquqlar himoyalangan.
    </footer>

  </section>
</main>
);
}