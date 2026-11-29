"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
const router = useRouter();
const [showModal, setShowModal] = useState(false);
const [mode, setMode] = useState("login");
const [phone, setPhone] = useState("");
const [code, setCode] = useState("");
const [message, setMessage] = useState("");

const openModal = (newMode: string) => {
setMode(newMode);
setShowModal(true);
setMessage("");
};

const handleSendCode = () => {
if (!phone || phone.length < 9) {
setMessage("Telefon raqamni to‘g‘ri kiriting");
return;
}
const generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
localStorage.setItem("tempCode", generatedCode);
setMessage("Kod yuborildi: " + generatedCode);
setMode("code");
};

const handleVerifyCode = () => {
const savedCode = localStorage.getItem("tempCode");
if (code === savedCode) {
setMessage("Muvaffaqiyatli!");
setTimeout(() => {
setShowModal(false);
router.push("/dashboard");
}, 800);
} else {
setMessage("Kod noto‘g‘ri");
}
};

return (
<div
className="min-h-screen text-white"
style={{
backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.65), rgba(15, 23, 42, 0.75)), url('/bg.jpg')",
backgroundSize: "cover",
backgroundPosition: "center",
backgroundAttachment: "fixed",
}}
>
{/* Navbar */}
<div className="bg-black/40 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-3 font-bold text-xl">
<img src="/logo.png" alt="RULIX PRO" className="h-9" />
RULIX PRO
</div>
<div className="flex items-center gap-6 text-sm">
<span>Imkoniyatlar</span>
<span>Tariflar</span>
<span>FAQ</span>
<button onClick={() => openModal("login")} className="text-sm">Kirish</button>
<button onClick={() => openModal("register")} className="bg-blue-600 px-5 py-2 rounded-lg">
Boshlash
</button>
</div>
</div>
</div>

  {/* Hero */}
  <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
    <div>
      <div className="inline-block bg-blue-600/80 text-xs px-3 py-1 rounded-full mb-6">
        YHQ TESTLARIGA ZAMONAVIY TAYYORGARLIK
      </div>
      <h1 className="text-6xl font-bold mb-6 leading-tight">RULIX PRO</h1>
      <p className="text-lg text-gray-200 mb-8">
        Haydovchilik imtihoniga real testlar, biletlar va xato savollar tahlili orqali ishonchli tayyorlaning.
      </p>
      <div className="flex gap-4">
        <button onClick={() => openModal("register")} className="bg-blue-600 px-6 py-3 rounded-xl font-medium">
          Test boshlash →
        </button>
        <button className="bg-black/40 border border-white/20 px-6 py-3 rounded-xl">
          Tariflarni ko‘rish
        </button>
      </div>
    </div>

    {/* Emblema kartochka */}
    <div className="bg-[#1E293B]/90 backdrop-blur-xl rounded-3xl p-8 w-full max-w-sm ml-auto border border-white/10 text-center">
      <img src="/logo.png" alt="RULIX PRO" className="h-40 mx-auto mb-6" />
      <div className="text-2xl font-bold mb-3 leading-tight">
        Biz bilan 0 dan professional darajasigacha erishing
      </div>
      <div className="space-y-3 text-sm text-left mt-8">
        <div className="flex justify-between bg-black/30 rounded-xl p-3">
          <span>✅ Yo‘l belgilari</span>
          <span className="text-green-400 text-xs">Tayyor</span>
        </div>
        <div className="flex justify-between bg-black/30 rounded-xl p-3">
          <span>📊 Xato savollar</span>
          <span className="text-blue-400 text-xs">Qayta ishlash</span>
        </div>
        <div className="flex justify-between bg-black/30 rounded-xl p-3">
          <span>🔖 Saqlangan savollar</span>
          <span className="text-gray-400 text-xs">Qayta ko‘rish</span>
        </div>
      </div>
      <button onClick={() => openModal("register")} className="mt-8 w-full bg-white text-black font-medium py-3 rounded-xl">
        Platformaga o‘tish →
      </button>
    </div>
  </div>

  {/* Katta statistika */}
  <div className="bg-black/40 backdrop-blur-md py-16">
    <div className="max-w-5xl mx-auto px-6">
      <div className="grid grid-cols-3 gap-6 text-center">
        <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
          <div className="text-5xl font-bold mb-2">1200+</div>
          <div className="text-gray-300">Savollar</div>
        </div>
        <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
          <div className="text-5xl font-bold mb-2">3</div>
          <div className="text-gray-300">Til</div>
        </div>
        <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
          <div className="text-5xl font-bold mb-2">24/7</div>
          <div className="text-gray-300">Onlayn</div>
        </div>
      </div>
    </div>
  </div>

  {/* Nima uchun */}
  <div className="bg-black/50 backdrop-blur-md py-20">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <h2 className="text-4xl font-bold mb-4">Nima uchun RULIX PRO?</h2>
      <p className="text-gray-300 mb-12 max-w-2xl mx-auto">
        Haydovchilik guvohnomasini olish uchun eng qulay va zamonaviy platforma.
      </p>
      <div className="grid md:grid-cols-3 gap-6 text-left">
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-lg mb-2">Real imtihon savollari</h3>
          <p className="text-sm text-gray-400">Aynan imtihonda chiqadigan savollar bilan mashq qiling.</p>
        </div>
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-lg mb-2">Xatolarni tahlil qilish</h3>
          <p className="text-sm text-gray-400">Qayerda xato qilayotganingizni bilib, mustahkamlang.</p>
        </div>
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-lg mb-2">Har qanday qurilmada</h3>
          <p className="text-sm text-gray-400">Telefon, planshet yoki kompyuterdan o‘rganing.</p>
        </div>
      </div>
    </div>
  </div>

  {/* Eng pastki */}
  <div className="bg-[#0F172A] py-20 text-center">
    <h2 className="text-4xl font-bold mb-4">Bugundan test ishlashni boshlang</h2>
    <p className="text-gray-300 mb-8">Prava olish yo‘lingizni bugunoq osonlashtiring.</p>
    <button onClick={() => openModal("register")} className="bg-blue-600 px-10 py-4 rounded-xl text-lg font-medium">
      Hozir boshlash
    </button>
  </div>

  {/* Modal */}
  {showModal && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white text-gray-900 rounded-2xl w-full max-w-md p-8 relative">
        <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-2xl text-gray-400">×</button>
        <h2 className="text-2xl font-bold text-center mb-6">
          {mode === "code" ? "Kodni kiriting" : mode === "login" ? "Tizimga kirish" : "Ro‘yxatdan o‘tish"}
        </h2>
        {message && <div className="text-center text-blue-600 mb-4 text-sm">{message}</div>}
        {mode !== "code" ? (
          <div>
            <label className="block text-sm mb-1">Telefon raqam</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+998" className="w-full border rounded-lg px-4 py-3 mb-4" />
            <button onClick={handleSendCode} className="w-full bg-blue-600 text-white py-3 rounded-lg">Davom etish</button>
            <div className="text-center mt-4 text-sm">
              {mode === "login" ? (
                <span onClick={() => setMode("register")} className="text-blue-600 cursor-pointer">Ro‘yxatdan o‘tish</span>
              ) : (
                <span onClick={() => setMode("login")} className="text-blue-600 cursor-pointer">Kirish</span>
              )}
            </div>
          </div>
        ) : (
          <div>
            <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="4 xonali kod" className="w-full border rounded-lg px-4 py-3 text-center mb-4" />
            <button onClick={handleVerifyCode} className="w-full bg-blue-600 text-white py-3 rounded-lg">Tasdiqlash</button>
          </div>
        )}
      </div>
    </div>
  )}
</div>
);
}