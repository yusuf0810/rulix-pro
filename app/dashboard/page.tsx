"use client";

import Link from "next/link";

export default function Dashboard() {
const menuItems = [
{ title: "Darslik", desc: "Noldan imtihondan o‘tgungacha", color: "bg-blue-500", href: "/darslik" },
{ title: "Test yechish", desc: "Sizga mos savollar", color: "bg-blue-600", href: "/test" },
{ title: "Oktagon", desc: "Birga bir jang", color: "bg-slate-600", href: "/oktagon" },
{ title: "Mavzular", desc: "", color: "bg-indigo-600", href: "/mavzular" },
{ title: "Biletlar", desc: "", color: "bg-blue-700", href: "/biletlar" },
{ title: "50/100 talik", desc: "", color: "bg-cyan-600", href: "/50-100" },
{ title: "Real imtihon", desc: "", color: "bg-sky-600", href: "/real-imtihon" },
{ title: "Saqlanganlar", desc: "", color: "bg-blue-800", href: "/saqlangan" },
{ title: "Yo‘l belgilari", desc: "", color: "bg-teal-600", href: "/belgilar" },
{ title: "Raqamli savollar", desc: "", color: "bg-indigo-700", href: "/raqamli" },
];

return (
<div className="min-h-screen bg-[#0F172A] text-white">
{/* Navbar */}
<div className="bg-[#1E293B] border-b border-white/10 px-6 py-3 flex items-center justify-between">
<div className="flex items-center gap-3">
<img src="/logo.png" alt="RULIX PRO" className="h-9" />
<span className="font-bold text-lg">RULIX PRO</span>
</div>
<div className="flex items-center gap-6 text-sm">
<span>Bosh sahifa</span>
<span>Mavzular</span>
<span>Biletlar</span>
<span>Barcha testlar</span>
</div>
<div className="flex items-center gap-4">
<span className="text-sm">Yusuf</span>
<div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center font-bold">Y</div>
</div>
</div>

  <div className="max-w-6xl mx-auto p-6">
    {/* Progress - ko‘k rang */}
    <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-5 mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm">1 kun qoldi</span>
        <span className="text-sm">33 kun</span>
      </div>
      <div className="text-4xl font-bold mb-2">94%</div>
      <div className="w-full bg-black/20 rounded-full h-3">
        <div className="bg-white h-3 rounded-full" style={{ width: "94%" }}></div>
      </div>
    </div>

    {/* Quick buttons */}
    <div className="grid grid-cols-2 gap-4 mb-6">
      <Link href="/test" className="bg-[#1E293B] rounded-2xl p-5 hover:bg-[#273548] transition">
        Barcha testlar
      </Link>
      <Link href="/xatolar" className="bg-[#1E293B] rounded-2xl p-5 hover:bg-[#273548] transition flex justify-between items-center">
        Xatolarni tuzatish
        <span className="bg-red-500 text-xs px-2 py-1 rounded-full">30</span>
      </Link>
    </div>

    {/* Menu grid */}
    <div className="grid grid-cols-3 gap-4">
      {menuItems.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className={`${item.color} rounded-2xl p-5 hover:opacity-90 transition block`}
        >
          <div className="font-semibold">{item.title}</div>
          {item.desc && <div className="text-sm opacity-80 mt-1">{item.desc}</div>}
        </Link>
      ))}
    </div>
  </div>
</div>
);
}