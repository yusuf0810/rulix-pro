"use client";

import { useState } from "react";
import "./dashboard.css";

const menuItems = [
{ icon: "⌂", label: "Bosh sahifa" },
{ icon: "▣", label: "Mavzular" },
{ icon: "🎟", label: "Biletlar" },
{ icon: "☷", label: "Barcha testlar" },
{ icon: "♡", label: "Xatolarim" },
{ icon: "☆", label: "Saqlanganlar" },
{ icon: "🚦", label: "Yo‘l belgilari" },
{ icon: "▤", label: "Qoidalar" },
{ icon: "＃", label: "Raqamli savollar" },
{ icon: "🚘", label: "Avtodrom" },
{ icon: "⌖", label: "Imtihon markazlari" },
{ icon: "🏆", label: "Natijalar" },
];

const cards = [
{ icon: "🎓", title: "Darslik", desc: "Noldan imtihongacha", color: "blue" },
{ icon: "▶", title: "Test yechish", desc: "Sizga mos savollar", color: "green" },
{ icon: "⚔", title: "Real imtihon", desc: "Haqiqiy imtihon muhiti", color: "plain" },
{ icon: "▣", title: "Mavzular", desc: "Barcha mavzular", color: "purple", badge: "86%" },
{ icon: "🎟", title: "Biletlar", desc: "Imtihon biletlari", color: "orange", badge: "73%" },
{ icon: "☷", title: "50/100 talik", desc: "Katta test to‘plamlari", color: "plain" },
{ icon: "⚠", title: "Yo‘l belgilari", desc: "Belgilarni o‘rganish", color: "cyan" },
{ icon: "＃", title: "Raqamli savollar", desc: "Masofa va o‘lchamlar", color: "purple" },
{ icon: "ϟ", title: "Shpargalkalar", desc: "Qisqa eslatmalar", color: "red" },
{ icon: "🚘", title: "Avtodrom", desc: "Amaliy mashg‘ulotlar", color: "cyan" },
{ icon: "▤", title: "Qoidalar", desc: "Yo‘l harakati qoidalari", color: "green" },
{ icon: "⌖", title: "Imtihon markazlari", desc: "Manzillar va ma’lumotlar", color: "red" },
];

export default function DashboardPage() {
const [active, setActive] = useState("Bosh sahifa");
const [search, setSearch] = useState("");
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

const filteredCards = cards.filter((card) =>
${card.title} ${card.desc}
.toLocaleLowerCase("uz")
.includes(search.toLocaleLowerCase("uz"))
);

function selectPage(label: string) {
setActive(label);
setMobileMenuOpen(false);
}

return (
<main className="rulix-app">
<aside className={rulix-sidebar ${mobileMenuOpen ? "sidebar-open" : ""}}>
<div className="rulix-brand">
<div className="rulix-logo">R</div>
<div className="rulix-brand-name">
RULIX <span>PRO</span>
</div>
</div>

    <div className="rulix-menu-caption">ASOSIY MENYU</div>

    <nav className="rulix-nav">
      {menuItems.map((item) => (
        <button
          key={item.label}
          className={`rulix-nav-item ${
            active === item.label ? "selected" : ""
          }`}
          onClick={() => selectPage(item.label)}
        >
          <span className="rulix-nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>

    <div className="rulix-sidebar-bottom">
      <strong>RULIX PRO</strong>
      <p>
        Bilimingizni sinang va imtihonga ishonch bilan tayyorlaning.
      </p>
    </div>
  </aside>

  <section className="rulix-main">
    <header className="rulix-header">
      <div className="rulix-heading-wrap">
        <button
          className="rulix-mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menyuni ochish"
        >
          ☰
        </button>

        <div>
          <h1>{active}</h1>
          <p>
            Haydovchilik imtihoniga tayyorlanish platformasi
          </p>
        </div>
      </div>

      <div className="rulix-header-actions">
        <input
          className="rulix-search"
          type="search"
          placeholder="Bo‘lim qidirish..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="rulix-user">
          <div className="rulix-avatar">U</div>
          <span>Foydalanuvchi</span>
        </div>
      </div>
    </header>

    <section className="rulix-progress">
      <div className="rulix-progress-top">
        <div>
          <span className="rulix-eyebrow">O‘QISH JARAYONI</span>
          <strong className="rulix-progress-number">76%</strong>
        </div>
  <span className="rulix-streak">
          ⚡ 12 kunlik faollik
        </span>
      </div>

      <div className="rulix-progress-track">
        <div className="rulix-progress-fill" />
      </div>
    </section>

    <div className="rulix-shortcuts">
      <button
        className="rulix-shortcut"
        onClick={() => selectPage("Barcha testlar")}
      >
        <span className="shortcut-icon">☷</span>
        <span>
          <strong>Barcha testlar</strong>
          <small>Test savollarini ishlash</small>
        </span>
      </button>

      <button
        className="rulix-shortcut"
        onClick={() => selectPage("Xatolarim")}
      >
        <span className="shortcut-icon pink">♡</span>
        <span>
          <strong>Xatolarni tuzatish</strong>
          <small>Noto‘g‘ri javoblarni qayta ko‘rish</small>
        </span>
      </button>
    </div>

    <div className="rulix-section-heading">
      <h2>O‘quv bo‘limlari</h2>
      <span>{filteredCards.length} ta bo‘lim</span>
    </div>

    <section className="rulix-card-grid">
      {filteredCards.map((card) => (
        <button
          className={`rulix-card card-${card.color}`}
          key={card.title}
          onClick={() => selectPage(card.title)}
        >
          <span className="rulix-card-icon">{card.icon}</span>

          <span className="rulix-card-copy">
            <strong>{card.title}</strong>
            <small>{card.desc}</small>
          </span>

          {card.badge && (
            <span className="rulix-card-badge">{card.badge}</span>
          )}
        </button>
      ))}

      {filteredCards.length === 0 && (
        <p className="rulix-empty">
          Bu nomdagi bo‘lim topilmadi.
        </p>
      )}
    </section>

    <footer className="rulix-footer">
      © 2026 RULIX PRO. Barcha huquqlar himoyalangan.
    </footer>
  </section>
</main>
);
}      