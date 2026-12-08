
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../../lib/firebase";
import "./login.css";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  // Telefon raqamidan Firebase uchun maxsus login manzili yasaymiz
  const getLoginEmail = () => `998${phone}@rulixpro.uz`;

  const handleSubmit = async () => {
    setError("");

    if (phone.length !== 9) {
      setError("Telefon raqamini to‘liq kiriting.");
      return;
    }

    if (password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo‘lsin.");
      return;
    }

    if (mode === "register" && !name.trim()) {
      setError("Ismingizni kiriting.");
      return;
    }

    setLoading(true);

    try {
      const email = getLoginEmail();

      if (mode === "register") {
        const credential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await setDoc(doc(db, "users", credential.user.uid), {
          name: name.trim(),
          phone: "+998" + phone,
          createdAt: new Date(),
        });

      } else {
        const credential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        // Eski hisobda profil hujjati bo‘lmasa, uni yaratamiz
        await setDoc(
          doc(db, "users", credential.user.uid),
          {
            phone: "+998" + phone,
          },
          { merge: true }
        );
      }

      router.replace("/dashboard");

    } catch (err: unknown) {
      console.error(err);

      const errorCode =
        typeof err === "object" && err !== null && "code" in err
          ? String(err.code)
          : "";

      if (errorCode === "auth/email-already-in-use") {
        setError("Bu telefon raqami bilan hisob mavjud. Kirish bo‘limidan foydalaning.");
      } else if (
        errorCode === "auth/invalid-credential" ||
        errorCode === "auth/wrong-password" ||
        errorCode === "auth/user-not-found"
      ) {
        setError("Telefon raqami yoki parol noto‘g‘ri.");
      } else if (errorCode === "auth/weak-password") {
        setError("Parol juda oddiy. Kamida 6 ta belgi kiriting.");
      } else if (errorCode === "auth/operation-not-allowed") {
        setError("Firebase’da Email/Password usuli yoqilmagan.");
      } else {
        setError("Xatolik yuz berdi. Qayta urinib ko‘ring.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <h1>RULIX <span>PRO</span></h1>
        <p>Haydovchilik imtihoniga tayyorlanishni boshlang</p>

        <div className="login-tabs">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => {
              setMode("login");
              setError("");
            }}
          >
            Kirish
          </button>

          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => {
              setMode("register");
              setError("");
            }}
          >
            Ro‘yxatdan o‘tish
          </button>
        </div>

        <h2>
          {mode === "login" ? "Hisobga kirish" : "Yangi hisob yaratish"}
        </h2>

        {mode === "register" && (
          <>
            <label>Ismingiz</label>
            <div className="phone-input">
              <input
                type="text"
                placeholder="Ism familiyangiz"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </>
        )}

        <label>Telefon raqamingiz</label>
        <div className="phone-input">
          <span>+998</span>
          <input
            type="tel"
            placeholder="90 123 45 67"
            maxLength={9}
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 9))
            }
          />
        </div>

        <label>Parol</label>
        <div className="phone-input">
          <input
            type="password"
            placeholder="Kamida 6 ta belgi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
          />
        </div>

        {error && (
          <p style={{ color: "#ff6b81", marginTop: 15 }}>
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading
            ? "Kuting..."
            : mode === "login"
              ? "Kirish"
              : "Hisob yaratish"}
        </button>

        <small>RULIX PRO © 2026</small>
      </div>
    </main>
  );
}
