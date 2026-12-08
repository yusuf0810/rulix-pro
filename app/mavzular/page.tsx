 "use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import "./mavzular.css";

const groups = [
{
title: "YO‘L BELGILARI",
topics: [
"Ogohlantiruvchi belgilar",
"Imtiyoz belgilari",
"Taqiqlovchi belgilar",
"Buyuruvchi belgilar",
"Axborot-ko‘rsatkich belgilari",
"Servis belgilari",
"Qo‘shimcha axborot belgilari",
],
},
{
title: "CHORRAHALAR",
topics: [
"Chorrahalarda harakatlanish",
"Tartibga solingan chorrahalar",
"Tartibga solinmagan teng ahamiyatli chorrahalar",
"Tartibga solinmagan chorrahalar (asosiy yo‘l to‘g‘ri yo‘nalishda)",
"Tartibga solinmagan chorrahalar (asosiy yo‘l yo‘nalishi o‘zgarishi)",
],
},
{
title: "ISHORALAR VA CHIZIQLAR",
topics: [
"Svetofor ishoralari",
"Tartibga soluvchining ishoralari",
"Ogohlantiruvchi va avariya ishoralari",
"Yotiq chiziqlar",
"Tik chiziqlar",
],
},
{
title: "ASOSIY MANYOVRLAR",
topics: [
"Harakatlanishni boshlash, manyovr qilish",
"Yo‘lning qatnov qismida transport vositalarining joylashuvi",
"Harakatlanish tezligi",
"Quvib o‘tish",
"To‘xtash va to‘xtab turish",
],
},
{
title: "MAXSUS VAZIYATLAR",
topics: [
"Piyodalar o‘tish joylari va yo‘nalishli transport vositalari bekatlari",
"Temir yo‘l kesishmalari orqali harakatlanish",
"Avtomagistrallarda harakatlanish",
"Turar joy dahalarida harakatlanish",
"Tik balandlik va nishabliklarda harakatlanish",
"Yo‘nalishli transport vositalarining imtiyozlari",
"Maxsus transport vositalarining imtiyozlari",
"Tashqi yoritish asboblaridan foydalanish",
],
},
{
title: "UMUMIY QOIDALAR",
topics: [
"Umumiy qoidalar",
"Haydovchilarning umumiy vazifalari",
"Piyodalarning umumiy vazifalari",
],
},
{
title: "MAXSUS HOLATLAR VA TASHISH",
topics: [
"Mexanik transport vositalarini shatakka olish",
"Transport vositalarini boshqarishni o‘rgatish",
"Odam tashish",
"Yuk tashish",
"Velosiped, moped va aravalar harakatlanishiga hamda hayvonlarni haydab o‘tishga doir qo‘shimcha talablar",
],
},
{
title: "XAVFSIZLIK VA YAKUNIY",
topics: [
"Birinchi tibbiy yordam",
"Harakat xavfsizligi asoslari",
"Transport vositalaridan foydalanishni taqiqlovchi shartlar",
"Taniqli belgilar",
],
},
{
  title: "SARALANGANLAR",
  topics: [
    "Saqlangan savollar",
  ],
},
];

export default function MavzularPage() {
    const router = useRouter();
const [search, setSearch] = useState("");
const [selected, setSelected] = useState("");
const [openGroups, setOpenGroups] = useState<string[]>(
    groups.map((group) => group.title)
);

const totalTopics = groups.reduce(
(sum, group) => sum + group.topics.length,
0
);

const filteredGroups = useMemo(() => {
return groups
.map((group) => ({
...group,
topics: group.topics.filter((topic) =>
topic.toLowerCase().includes(search.toLowerCase())
),
}))
.filter((group) => group.topics.length > 0);
}, [search]);

function toggleGroup(title: string) {
setOpenGroups((previous) =>
previous.includes(title)
? previous.filter((item) => item !== title)
: [...previous, title]
);
}

return (
<main className="topics-page">
<header className="topics-header">
<a href="/dashboard" className="topics-back">
←
</a>

    <div className="topics-heading">
      <span>RULIX PRO / PLATFORMА</span>
      <h1>Mavzular</h1>
      <p>Haydovchilik imtihoniga mavzular bo‘yicha tayyorlaning</p>
    </div>
  </header>

  <section className="topics-overview">
    <div className="topics-overview-top">
      <div>
        <span>UMUMIY TAYYORGARLIK</span>
        <strong>0%</strong>
      </div>

      <div className="topics-total">
        <strong>{totalTopics}</strong>
        <span>ta mavzu</span>
      </div>
    </div>

    <div className="topics-progress">
      <div style={{ width: "0%" }} />
    </div>

    <p>O‘qishni boshlang va natijalaringizni kuzatib boring!</p>
  </section>

  <section className="topics-search-area">
    <div className="topics-search">
      <span>⌕</span>
      <input
        type="search"
        placeholder="Mavzu qidirish..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search && (
        <button onClick={() => setSearch("")}>✕</button>
      )}
    </div>

    <span className="topics-result">
      {filteredGroups.reduce<number>(
  (sum, group) => sum + group.topics.length,
  0
)} ta mavzu
    </span>
  </section>

  {filteredGroups.map((group) => (
    <section className="topic-group" key={group.title}>
      <button
        className="topic-group-heading"
        onClick={() => toggleGroup(group.title)}
      >
        <span>{group.title}</span>
        <span className="topic-group-count">
          {group.topics.length} ta mavzu
          <b>
            {openGroups.includes(group.title) ? "−" : "+"}
          </b>
        </span>
      </button>

      {openGroups.includes(group.title) && (
        <div className="topic-grid">
          {group.topics.map((topic, index) => (
            <button
              key={topic}
              className={`topic-card ${
                selected === topic ? "topic-selected" : ""
              }`}
          
onClick={() => {
  if (topic === "Ogohlantiruvchi belgilar") {
    router.push("/mavzular/ogohlantiruvchi-belgilar");
  } else if (topic === "Saqlangan savollar") {
    router.push("/saralanganlar");
  } else {
    setSelected(selected === topic ? "" : topic);
  }
}}

            >
              <div className="topic-card-top">
                <div className="topic-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <span className="topic-chevron">
                  {selected === topic ? "⌃" : "›"}
                </span>
              </div>

              <strong>{topic}</strong>

              <div className="topic-card-bottom">
                <span>Savollar bazasi ulanmoqda</span>
                <span className="topic-status">0%</span>
              </div>

              <div className="topic-progress">
                <div style={{ width: "0%" }} />
              </div>

              {selected === topic && (
                <div className="topic-expanded">
                  <p>
                    Ushbu mavzuning test savollari bazasi
                    hali ulanmagan.
                  </p>
                  <span>Testlar keyingi bosqichda qo‘shiladi.</span>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  ))}

  {filteredGroups.length === 0 && (
    <div className="topics-empty">
      <span>⌕</span>
      <strong>Mavzu topilmadi</strong>
      <p>Boshqa nom bilan qidirib ko‘ring.</p>
    </div>
  )}

  <footer className="topics-footer">
    © 2026 RULIX PRO. Barcha huquqlar himoyalangan.
  </footer>
</main>
);
}