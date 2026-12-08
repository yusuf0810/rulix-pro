"use client";
export default function Home() {
const features = [
{
icon: "🎓",
title: "Real imtihon savollari",
desc: "Amaldagi imtihon savollari bilan mashq qiling.",
color: "cyan",
},
{
icon: "🎯",
title: "Xatolarni tahlil qilish",
desc: "Xatolaringizni aniqlang va bilimlaringizni mustahkamlang.",
color: "purple",
},
{
icon: "💻",
title: "Har qanday qurilmada",
desc: "Telefon, planshet yoki kompyuterda o‘rganing.",
color: "blue",
},
];

return (
<main className="rulix-home">

  {/* ASOSIY BANNER */}
  {/* ASOSIY BANNER */}
<section className="hero">
  <img
    src="/rulix-banner.jpg"
    alt="RULIX PRO"
    className="hero-image"
  />

  <a
    href="/dashboard"
    className="hero-cta-link"
    aria-label="Platformaga o'tish"
  />
</section>

  {/* NIMA UCHUN RULIX PRO */}
  <section className="why-section">

    <div className="section-heading">
      <span className="section-label">
        ✦ BIZNING IMKONIYATLAR
      </span>

      <h2>
        Nima uchun <span>RULIX PRO?</span>
      </h2>

      <p>
        Haydovchilik guvohnomasini olish uchun
        eng qulay va zamonaviy platforma.
      </p>
    </div>

    <div className="feature-grid">
      {features.map((item, index) => (
        <div
          className={`feature-card ${item.color}`}
          key={index}
        >
          <div className="feature-icon">
            {item.icon}
          </div>

          <h3>{item.title}</h3>

          <p>{item.desc}</p>

          <div className="feature-line" />
        </div>
      ))}
    </div>

  </section>

  {/* TEST BOSHLASH */}
  <section className="start-section">

    <div className="start-content">

      <span className="section-label">
        ✦ KELAJAGINGIZNI BUGUN BOSHLANG
      </span>

      <h2>
        Bugundan test ishlashni
        <span> boshlang!</span>
      </h2>

      <p>
        Bilimingizni sinab ko‘ring va imtihonga
        ishonch bilan tayyorlaning.
      </p>

      <a href="/dashboard" className="start-button">
        ▶ Hozir boshlash
        <span> →</span>
      </a>

    </div>

    <div className="start-decoration">
      🚘
    </div>

  </section>

  {/* FOOTER */}
  <footer className="rulix-footer">
    <div className="footer-logo">
      RULIX<span>PRO</span>
    </div>

    <p>
      © 2026 RULIX PRO. Barcha huquqlar himoyalangan.
    </p>
  </footer>

  <style jsx>{`
    .rulix-home {
      width: 100%;
      min-height: 100vh;
      overflow: hidden;
      color: white;
      background: #070313;
      font-family: Arial, sans-serif;
    }

    .hero {
      width: 100%;
      overflow: hidden;
      background: #070313;
    }
      .hero-link {
  display: block;
  width: 100%;
  cursor: pointer;
}

.hero-link:hover .hero-image {
  filter: brightness(1.08);
}s

    .hero-image {
      display: block;
      width: 100%;
      height: auto;
    }

    .why-section {
      position: relative;
      padding: 85px 6%;
      background:
        radial-gradient(
          ellipse at 50% 0%,
          rgba(100, 0, 255, 0.19),
          transparent 65%
        ),
        #09051a;
    }

    .section-heading {
      text-align: center;
      margin-bottom: 48px;
    }

    .section-label {
      display: inline-block;
      color: #00e5ff;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 3px;
      margin-bottom: 18px;
    }

    .section-heading h2,
    .start-content h2 {
      font-size: clamp(27px, 4vw, 43px);
      font-weight: 900;
      margin: 0;
      color: white;
    }

    .section-heading h2 span,
    .start-content h2 span {
      color: #00d9ff;
      text-shadow: 0 0 20px #00cfff77;
    }

    .section-heading > p {
      color: #aeb6d3;
      margin-top: 16px;
      font-size: 16px;
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 25px;
      max-width: 1150px;
      margin: auto;
    }

    .feature-card {
      position: relative;
      min-height: 225px;
      padding: 30px;
      border-radius: 20px;
      background: linear-gradient(
        145deg,
        rgba(29, 24, 62, 0.95),
        rgba(12, 12, 35, 0.95)
      );
      border: 1px solid rgba(0, 211, 255, 0.35);
      box-shadow: 0 8px 35px rgba(0, 0, 0, 0.3);
      transition: 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-8px);
[06.12.2026 15:58] kh.yusuf: border-color: #00e5ff;
      box-shadow: 0 0 30px rgba(0, 210, 255, 0.2);
    }

    .feature-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 62px;
      height: 62px;
      border-radius: 16px;
      background: rgba(0, 207, 255, 0.12);
      font-size: 30px;
      margin-bottom: 24px;
    }

    .feature-card h3 {
      color: white;
      font-size: 19px;
      font-weight: 800;
      margin-bottom: 13px;
    }

    .feature-card p {
      color: #aeb6d3;
      line-height: 1.7;
      font-size: 14px;
    }

    .feature-line {
      width: 55px;
      height: 3px;
      margin-top: 20px;
      border-radius: 10px;
      background: #00dfff;
      box-shadow: 0 0 12px #00dfff;
    }

    .purple .feature-icon {
      background: rgba(180, 50, 255, 0.15);
    }

    .purple .feature-line {
      background: #bd4cff;
      box-shadow: 0 0 12px #bd4cff;
    }

    .blue .feature-icon {
      background: rgba(40, 100, 255, 0.17);
    }

    .blue .feature-line {
      background: #5685ff;
      box-shadow: 0 0 12px #5685ff;
    }

    .start-section {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 30px;
      margin: 20px 5% 70px;
      padding: 65px 7%;
      overflow: hidden;
      border: 1px solid rgba(0, 218, 255, 0.5);
      border-radius: 25px;
      background:
        radial-gradient(
          circle at 90% 50%,
          rgba(130, 0, 255, 0.3),
          transparent 40%
        ),
        linear-gradient(120deg, #11103a, #101b45, #190b39);
      box-shadow:
        0 0 30px rgba(0, 150, 255, 0.13),
        inset 0 0 25px rgba(130, 0, 255, 0.08);
    }

    .start-content {
      position: relative;
      z-index: 2;
      max-width: 650px;
    }

    .start-content h2 {
      line-height: 1.3;
    }

    .start-content > p {
      color: #bac4e5;
      margin-top: 18px;
      line-height: 1.7;
    }

    .start-button {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-top: 28px;
      padding: 17px 32px;
      border-radius: 12px;
      color: white;
      text-decoration: none;
      font-weight: 800;
      background: linear-gradient(100deg, #8b24ff, #007bff);
      box-shadow: 0 0 25px rgba(0, 130, 255, 0.4);
      transition: 0.3s;
    }

    .start-button:hover {
      transform: translateY(-4px);
      box-shadow: 0 0 35px rgba(0, 200, 255, 0.5);
    }

    .start-decoration {
      font-size: clamp(70px, 12vw, 140px);
      filter: drop-shadow(0 0 25px #00cfff);
      opacity: 0.9;
    }

    .rulix-footer {
      padding: 30px 20px;
      text-align: center;
      border-top: 1px solid rgba(0, 210, 255, 0.2);
      background: #06020f;
    }

    .footer-logo {
      font-size: 25px;
      font-weight: 900;
      letter-spacing: 2px;
      margin-bottom: 12px;
    }

    .footer-logo span {
      color: #00dfff;
    }

    .rulix-footer p {
      color: #77829f;
      font-size: 13px;
    }

    @media (max-width: 768px) {
      .why-section {
        padding: 55px 18px;
      }

      .feature-grid {
        grid-template-columns: 1fr;
        gap: 18px;
      }

      .feature-card {
        min-height: auto;
      }

      .start-section {
        margin: 15px 15px 45px;
        padding: 40px 25px;
      }

      .start-decoration {
        display: none;
      }
    }
  /* EKRANNI TO‘LIQ EGALLASH */
.rulix-home {
  width: 100%;
  max-width: none;
  margin: 0;
}

.hero {
  width: 100vw;
  max-width: none;
  margin-left: calc(50% - 50vw);
  padding: 0;
}

.hero-image {
  display: block;
  width: 100%;
  max-width: none;
  height: auto;
  object-fit: cover;
}
  .hero {
  position: relative;
}
  .hero-cta-link {
  position: absolute;
  left: 42%;
  top: 59%;
  width: 36%;
  height: 12%;
  display: block;
  cursor: pointer;
  z-index: 10;
}

  `}</style>
  
</main>
);
}