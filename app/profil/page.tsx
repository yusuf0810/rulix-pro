
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, updateProfile } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../../lib/firebase";
import "./profil.css";

export default function ProfilPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [name, setName] = useState("Foydalanuvchi");
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/login");
        setLoading(false);
        return;
      }

      setPhone(user.phoneNumber || "Raqam topilmadi");

      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        const savedName = userSnap.exists()
          ? userSnap.data().name
          : "";

        const currentName =
          savedName || user.displayName || "Foydalanuvchi";

        setName(currentName);
        setNewName(currentName);
      } catch (err) {
        console.error(err);
        setError("Profil ma'lumotlarini yuklashda xatolik.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const saveName = async () => {
    const cleanName = newName.trim();
    const user = auth.currentUser;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (cleanName.length < 2) {
      setError("Ism kamida 2 ta belgidan iborat bo‘lsin.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          name: cleanName,
          phone: user.phoneNumber || "",
        },
        { merge: true }
      );

      await updateProfile(user, { displayName: cleanName });

      setName(cleanName);
      setNewName(cleanName);
      setEditing(false);
      setSuccess("Ismingiz muvaffaqiyatli saqlandi!");
    } catch (err) {
      console.error(err);
      setError("Saqlashda xatolik. Internet va Firebase qoidalarini tekshiring.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  if (loading) {
    return <div className="profile-loading">Yuklanmoqda...</div>;
  }

  return (
    <main className="profile-page">
      <div className="profile-container">

        <button
          className="profile-back"
          onClick={() => router.push("/dashboard")}
        >
          ← Bosh sahifa
        </button>

        <section className="profile-card">

          <div className="profile-heading">
            <div className="profile-avatar">
              {name.charAt(0).toUpperCase()}
            </div>

            <div className="profile-user-data">
              <h1>{name}</h1>
              <p>{phone}</p>
              <span className="profile-verified">✓ Hisob faol</span>
            </div>

            <button
              className="profile-edit"
              onClick={() => {
                setNewName(name);
                setEditing(!editing);
                setError("");
                setSuccess("");
              }}
              title="Ismni tahrirlash"
            >
              ✎
            </button>
          </div>

          {editing && (
            <div className="profile-edit-form">
              <h3>Ismni o‘zgartirish</h3>

              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ismingizni kiriting"
                maxLength={40}
              />

              <div className="profile-edit-actions">
                <button
                  onClick={saveName}
                  disabled={saving}
                >
                  {saving ? "Saqlanmoqda..." : "Saqlash"}
                </button>

                <button
                  onClick={() => {
                    setEditing(false);
                    setNewName(name);
                  }}
                  disabled={saving}
                >
                  Bekor qilish
                </button>
              </div>
            </div>
          )}

          {error && <p className="profile-error">{error}</p>}
          {success && <p className="profile-success">{success}</p>}

          <div className="profile-stats">
            <div className="profile-stat">
              <span>📚</span>
              <strong>0/3</strong>
              <small>Bepul dars</small>
            </div>

            <div className="profile-stat">
              <span>🎯</span>
              <strong>0</strong>
              <small>Yechilgan test</small>
            </div>

            <div className="profile-stat">
              <span>🏆</span>
              <strong>0%</strong>
              <small>Natija</small>
            </div>
          </div>

          <div className="profile-premium">
            <div className="premium-icon">♛</div>
            <div>
              <span>✦ PRO PREMIUM</span>
              <h2>Imtihondan birinchi urinishda o‘ting</h2>
              <p>Premium bilan cheklovlarsiz tayyorlaning</p>
            </div>
            <span className="premium-arrow">›</span>
          </div>

          <h3 className="profile-section-title">
            Hisob ma’lumotlari
          </h3>

          <div className="profile-info">
            <div>
              <span>Ism</span>
              <strong>{name}</strong>
            </div>
            <div>
              <span>Telefon raqami</span>
              <strong>{phone}</strong>
            </div>
            <div>
              <span>Hisob holati</span>
              <strong className="active-status">Faol</strong>
            </div>
            <div>
              <span>Platforma</span>
              <strong>RULIX PRO</strong>
            </div>
          </div>

          <h3 className="profile-section-title">
            Hisob boshqaruvi
          </h3>

          <button
            className="profile-menu-item"
            onClick={() => {
              setNewName(name);
              setEditing(true);
            }}
          >
            <span>👤</span>
            Profil ma’lumotlarini tahrirlash
            <b>›</b>
          </button>

          <button className="profile-menu-item">
            <span>⚙️</span>
            Sozlamalar
            <b>›</b>
          </button>

          <button className="profile-menu-item">
            <span>📱</span>
            Faol qurilmalar
            <b>›</b>
          </button>

          <button className="profile-menu-item">
            <span>🎧</span>
            Texnik yordam
            <b>›</b>
          </button>

          <button className="profile-logout" onClick={handleLogout}>
            ↪ Hisobdan chiqish
          </button>

        </section>

        <p className="profile-footer">RULIX PRO © 2026</p>
      </div>
    </main>
  );
}
