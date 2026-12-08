
"use client";

import { useState, useEffect } from "react";
import "./ogohlantiruvchi-belgilar.css";
import { recordRulixAnswer } from "../../rulix-stats";

type Option = {
  key: string;
  text: string;
};

type Question = {
  id: number;
  image: string;
  text: string;
  options: Option[];
  correctAnswer?: string;
};


const firstQuestions: Question[] = [
  {
    id: 1,
    image: "/ogohlantiruvchi-belgilar/q01.jpg",
    text: "Mazkur yo‘l belgisi nimani bildiradi?",
    options: [
      { key: "F1", text: "Yo‘lning piyodalar o‘tish joyi bo‘lgan qismini" },
      { key: "F2", text: "Yo‘lning trotuar yoki piyodalar yo‘lkasi bo‘lgan qismini" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 2,
    image: "/ogohlantiruvchi-belgilar/q02.jpg",
    text: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "Shlagbaum bilan jihozlanmagan ikki izli temir yo‘l kesishmasi borligidan" },
      { key: "F2", text: "Bir izli temir yo‘l kesishmasiga yaqinlashayotganligi haqida" },
      { key: "F3", text: "Shlagbaum bilan jihozlanmagan bir izli temir yo‘l kesishmasi borligidan" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 3,
    image: "/ogohlantiruvchi-belgilar/q03.jpg",
    text: "Bu belgilar aholi yashaydigan joylarda xavfli yo‘l qismi boshlanishidan qancha masofada o‘rnatiladi?",
    options: [
      { key: "F1", text: "25–50 m" },
      { key: "F2", text: "150–300 m" },
      { key: "F3", text: "50–100 m" },
      { key: "F4", text: "100–150 m" },
      { key: "F5", text: "15–25 m" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 4,
    image: "/ogohlantiruvchi-belgilar/q04.jpg",
    text: "Qaysi belgi «T» simon chorrahada harakatlanish yo‘nalishini ko‘rsatadi?",
    options: [
      { key: "F1", text: "2" },
      { key: "F2", text: "3" },
      { key: "F3", text: "5" },
      { key: "F4", text: "1" },
      { key: "F5", text: "4" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 5,
    image: "/ogohlantiruvchi-belgilar/q05.jpg",
    text: "Qaysi belgi teng ahamiyatli yo‘llar kesishish chorrahasiga yaqinlashib kelayotganlik haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "3" },
      { key: "F2", text: "2" },
      { key: "F3", text: "1" },
      { key: "F4", text: "4" },
      { key: "F5", text: "5" },
    ],
  correctAnswer: "F5",
  },
  {
    id: 6,
    image: "/ogohlantiruvchi-belgilar/q06.jpg",
    text: "Quyidagi qaysi belgilar ogohlantiruvchi belgilar jumlasiga kiradi?",
    options: [
      { key: "F1", text: "Hammasi" },
      { key: "F2", text: "Ikkinchidan boshqa barchasi" },
      { key: "F3", text: "Uchinchidan boshqa barchasi" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 7,
    image: "/ogohlantiruvchi-belgilar/q07.jpg",
    text: "Aholi punktlaridan tashqarida qaysi belgi takrorlanadi?",
    options: [
      { key: "F1", text: "5" },
      { key: "F2", text: "3" },
      { key: "F3", text: "2" },
      { key: "F4", text: "4" },
      { key: "F5", text: "1" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 8,
    image: "/ogohlantiruvchi-belgilar/q08.jpg",
    text: "Qaysi belgi «Velosiped yo‘lkasi bilan kesishuv»ni bildiradi?",
    options: [
      { key: "F1", text: "2" },
      { key: "F2", text: "1" },
      { key: "F3", text: "5" },
      { key: "F4", text: "4" },
      { key: "F5", text: "3" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 9,
    image: "/ogohlantiruvchi-belgilar/q09.jpg",
    text: "Qaysi belgi yo‘lning xavfli burilishiga yaqinlashayotgani haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "4" },
      { key: "F2", text: "5" },
      { key: "F3", text: "3" },
      { key: "F4", text: "2" },
      { key: "F5", text: "1" },
    ],
  correctAnswer: "F4",
  },
  {
    id: 10,
    image: "/ogohlantiruvchi-belgilar/q10.jpg",
    text: "Qaysi yo‘ldan harakatlanishga ruxsat etilgan?",
    options: [
      { key: "F1", text: "A" },
      { key: "F2", text: "A va B" },
      { key: "F3", text: "B" },
    ],
  correctAnswer: "F2",
  },

  {
    id: 11,
    image: "/ogohlantiruvchi-belgilar/q11.jpg",
    text: "Bu yo‘l belgisi oldinda nima borligidan ogohlantiradi?",
    options: [
      {
        key: "F1",
        text: "Yo‘l anhor yoqasiga yoki biror-bir suv havzasining qirg‘og‘iga chiqiladigan joyi borligidan",
      },
      {
        key: "F2",
        text: "Suv to‘siqli yo‘l qismida ochib qo‘yiladigan ko‘prik borligidan",
      },
      {
        key: "F3",
        text: "Ko‘prik yoki solda kechimi bo‘lmagan suv to‘siqli yo‘l qismi borligidan",
      },
    ],
  correctAnswer: "F1",
  },
  {
    id: 12,
    image: "/ogohlantiruvchi-belgilar/q12.jpg",
    text: "Bu yo‘l belgisi nimani bildiradi?",
    options: [
      {
        key: "F1",
        text: "Shlagbaum bilan jihozlanmagan ikki va undan ko‘p izli temir yo‘l kesishmasini",
      },
      {
        key: "F2",
        text: "Shlagbaum bilan jihozlangan bir izli temir yo‘l kesishmasini",
      },
      {
        key: "F3",
        text: "Shlagbaum bilan jihozlanmagan bir izli temir yo‘l kesishmasini",
      },
    ],
  correctAnswer: "F1",
  },
  
  {
    id: 13,
    image: "/ogohlantiruvchi-belgilar/q13.jpg",
    text: "Belgilardan qaysi biri bevosita yo‘lning xavfli qismi oldiga o‘rnatiladi?",
    options: [
      { key: "F1", text: "1" },
      { key: "F2", text: "2" },
      { key: "F3", text: "3" },
      { key: "F4", text: "4" },
      { key: "F5", text: "5" },
    ],
  correctAnswer: "F5",
  },
  {
    id: 14,
    image: "/ogohlantiruvchi-belgilar/q14.jpg",
    text: "Qaysi belgi shlagbaumli temir yo‘l kesishmasiga yaqinlashganlik haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "3" },
      { key: "F2", text: "5" },
      { key: "F3", text: "2" },
      { key: "F4", text: "1" },
      { key: "F5", text: "4" },
    ],
  correctAnswer: "F5",
  },

  {
    id: 15,
    image: "/ogohlantiruvchi-belgilar/q15.jpg",
    text: "Ushbu yo‘l belgisi chorrahaga yaqinlashayotganlik to‘g‘risida ogohlantiradi, bunda Siz:",
    options: [
      {
        key: "F1",
        text: "Kesib o‘tayotgan yo‘ldagi transport vositalariga yo‘l berishingiz kerak",
      },
      {
        key: "F2",
        text: "Birinchi bo‘lib o‘tish huquqiga egasiz",
      },
      {
        key: "F3",
        text: "Faqatgina o‘ng tomondan yaqinlashib kelayotgan transport vositalariga yo‘l berishingiz kerak",
      },
    ],
  correctAnswer: "F3",
  },
  {
    id: 16,
    image: "/ogohlantiruvchi-belgilar/q16.jpg",
    text: "Ushbu belgi nimadan ogohlantiradi?",
    options: [
      {
        key: "F1",
        text: "Oldinda transport vositalarining tirbandligi haqida ogohlantiradi",
      },
      {
        key: "F2",
        text: "Oldinda transport vositalari orasida xavfsiz oraliqni ta’minlash lozimligi haqida ogohlantiradi",
      },
      {
        key: "F3",
        text: "Oldinda harakatlanish serqatnovligi haqida ogohlantiradi",
      },
    ],
  correctAnswer: "F1",
  },
  {
    id: 17,
    image: "/ogohlantiruvchi-belgilar/q17.jpg",
    text: "Quyidagi belgilardan qaysi biri haydovchini boshqa xavf-xatarlar to‘g‘risida ogohlantiradi?",
    options: [
      { key: "F1", text: "Б" },
      { key: "F2", text: "А" },
      { key: "F3", text: "В" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 18,
    image: "/ogohlantiruvchi-belgilar/q18.jpg",
    text: "Qaysi belgi tartibga solinmagan piyodalar o‘tish joyiga yaqinlashayotganlik haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "Faqat A" },
      { key: "F2", text: "Hammasi" },
      { key: "F3", text: "A va B" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 19,
    image: "/ogohlantiruvchi-belgilar/q19.jpg",
    text: "Ko‘rsatilgan qaysi belgi yo‘lning o‘ta sirpanchiq bo‘lgan qismini bildiradi?",
    options: [
      { key: "F1", text: "A" },
      { key: "F2", text: "A va Б" },
      { key: "F3", text: "В" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 20,
    image: "/ogohlantiruvchi-belgilar/q20.jpg",
    text: "Qaysi belgi oldinda boshqariladigan to‘suvchi qurilma bilan jihozlanganligi haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "C" },
      { key: "F2", text: "D" },
      { key: "F3", text: "B" },
      { key: "F4", text: "A" },
    ],
  correctAnswer: "F1",
  },

  {
    id: 21,
    image: "/ogohlantiruvchi-belgilar/q21.jpg",
    text: "Ushbu belgi nimani bildiradi?",
    options: [
      { key: "F1", text: "Sun’iy yo‘l notekisligini" },
      { key: "F2", text: "Oldinda tik balandlik borligini" },
      { key: "F3", text: "Oldinda ko‘tarma ko‘prik borligini" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 22,
    image: "/ogohlantiruvchi-belgilar/q22.jpg",
    text: "Ushbu belgilardan qaysi biri «Notekis yo‘l» deb ataladi?",
    options: [
      { key: "F1", text: "C" },
      { key: "F2", text: "A" },
      { key: "F3", text: "B" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 23,
    image: "/ogohlantiruvchi-belgilar/q23.jpg",
    text: "Ushbu belgilardan qaysi biri oldinda yo‘l qoplamasi ustida sun’iy notekislik borligi haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "A va C" },
      { key: "F2", text: "A" },
      { key: "F3", text: "B" },
      { key: "F4", text: "C" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 24,
    image: "/ogohlantiruvchi-belgilar/q24.jpg",
    text: "Ushbu yo‘l belgisi qanday maqsadda qo‘llaniladi?",
    options: [
      { key: "F1", text: "Ehtiyot choralarini ko‘rish uchun" },
      { key: "F2", text: "Majburiy tarzda tezlikni kamaytirish uchun" },
      { key: "F3", text: "Keskin tormoz berish uchun" },
    ],
  correctAnswer: "F2",
  },
  {
    id: 25,
    image: "/ogohlantiruvchi-belgilar/q25.jpg",
    text: "Qaysi belgi yo‘lning kichik radiusli burilish joyiga yaqinlashayotganlik haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "3" },
      { key: "F2", text: "1" },
      { key: "F3", text: "5" },
      { key: "F4", text: "2" },
      { key: "F5", text: "4" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 26,
    image: "/ogohlantiruvchi-belgilar/q26.jpg",
    text: "Ushbu yo‘l belgisi:",
    options: [
      { key: "F1", text: "Oldinda boshqariladigan to‘suvchi qurilma borligini bildiradi" },
      { key: "F2", text: "Qatnov qismida to‘suvchi qurilma borligini bildiradi" },
      { key: "F3", text: "Chorraha oldida to‘suvchi qurilma borligini bildiradi" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 27,
    image: "/ogohlantiruvchi-belgilar/q27.jpg",
    text: "Qaysi belgi tartibga solinmagan piyodalar o‘tish joyiga yaqinlashayotganlik haqida ogohlantiradi?",
    options: [
      { key: "F1", text: "Faqat A" },
      { key: "F2", text: "Hammasi" },
      { key: "F3", text: "A va B" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 28,
    image: "/ogohlantiruvchi-belgilar/q28.jpg",
    text: "Ushbu yo‘l belgisi qanday nomlanadi?",
    options: [
      { key: "F1", text: "Bir izli temir yo‘l kesishmasi" },
      { key: "F2", text: "Temir yo‘l kesishmasiga yaqinlashuv" },
      { key: "F3", text: "Shlagbaumli temir yo‘l kesishmasi" },
    ],
  correctAnswer: "F2",
  },
  {
    id: 29,
    image: "/ogohlantiruvchi-belgilar/q29.jpg",
    text: "Bu belgilardan qaysi biri maktab va maktabgacha ta’lim tashkilotlari oldida o‘rnatiladi?",
    options: [
      { key: "F1", text: "B" },
      { key: "F2", text: "Б" },
      { key: "F3", text: "A" },
    ],
  correctAnswer: "F2",
  },
  {
    id: 30,
    image: "/ogohlantiruvchi-belgilar/q30.jpg",
    text: "Bu belgi qayerlardan oldin o‘rnatiladi?",
    options: [
      { key: "F1", text: "Maktab va bolalarning dam olish maskanlari oldidan" },
      { key: "F2", text: "Bozorlar oldidan" },
      { key: "F3", text: "Vokzal oldidan" },
    ],
  correctAnswer: "F1",
  },

  {
    id: 31,
    image: "/ogohlantiruvchi-belgilar/q31.jpg",
    text: "Belgilardan qaysi biri qatnov qismi kesishmasi hududini bildiradi?",
    options: [
      { key: "F1", text: "B" },
      { key: "F2", text: "Б" },
      { key: "F3", text: "A" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 32,
    image: "/ogohlantiruvchi-belgilar/q32.jpg",
    text: "Bu yo‘l belgisi qanday nomlanadi?",
    options: [
      { key: "F1", text: "Piyodalarning yo‘l yoqasidan yurishi mumkin bo‘lgan hudud" },
      { key: "F2", text: "Piyodalarning trotuardan yurishi mumkin bo‘lgan hudud" },
      { key: "F3", text: "Piyodalarning qatnov qismidan yurishi mumkin bo‘lgan hudud" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 33,
    image: "/ogohlantiruvchi-belgilar/q33.jpg",
    text: "Ko‘rsatilgan belgilardan qaysi biri «Bolalar» deb nomlanadi?",
    options: [
      { key: "F1", text: "1" },
      { key: "F2", text: "3" },
      { key: "F3", text: "2" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 34,
    image: "/ogohlantiruvchi-belgilar/q34.jpg",
    text: "Yovvoyi hayvonlar belgisini ko‘rsating:",
    options: [
      { key: "F1", text: "2 va 4" },
      { key: "F2", text: "2" },
      { key: "F3", text: "3" },
      { key: "F4", text: "4" },
      { key: "F5", text: "1" },
    ],
  correctAnswer: "F2",
  },
  {
    id: 35,
    image: "/ogohlantiruvchi-belgilar/q35.jpg",
    text: "Kemiruvchi va sudralib yuruvchi hayvonlar qaysi javobda ko‘rsatilgan?",
    options: [
      { key: "F1", text: "1" },
      { key: "F2", text: "2" },
      { key: "F3", text: "3" },
      { key: "F4", text: "4" },
      { key: "F5", text: "1 va 3" },
    ],
  correctAnswer: "F3",
  },
  {
  id: 36,
  image: "/ogohlantiruvchi-belgilar/q36.jpg",
  text: "Ogohlantiruvchi belgilarni toping",
  options: [
    { key: "F1", text: "Hammasi" },
    { key: "F2", text: "1, 2, 4, 5" },
    { key: "F3", text: "4, 5" },
  ],
  correctAnswer: "F3",
},
  {
    id: 37,
    image: "/ogohlantiruvchi-belgilar/q37.jpg",
    text: "Ushbu belgi aholi punktlarida xavfli yo‘l qismi boshlanishidan qancha masofa oldin o‘rnatiladi?",
    options: [
      { key: "F1", text: "50–100 m" },
      { key: "F2", text: "Xavfli yo‘l qismi oldiga o‘rnatiladi" },
      { key: "F3", text: "150–300 m" },
    ],
  correctAnswer: "F1",
  },
  {
    id: 38,
    image: "/ogohlantiruvchi-belgilar/q38.jpg",
    text: "Harakatlanish vaqtida velosipedchi bilan avtomobil yo‘llari kesishganda kim yo‘l berishi kerak?",
    options: [
      { key: "F1", text: "Avtomobil" },
      { key: "F2", text: "O‘zaro kelishib o‘tishadi" },
      { key: "F3", text: "Velosipedchilar" },
    ],
  correctAnswer: "F3",
  },
  {
    id: 39,
    image: "/ogohlantiruvchi-belgilar/q39.jpg",
    text: "Ushbu belgi nimani bildiradi?",
    options: [
      { key: "F1", text: "Tik balandlik" },
      { key: "F2", text: "Tik nishablik" },
    ],
  correctAnswer: "F1",
  },

];

const questions: Question[] = firstQuestions;

export default function OgohlantiruvchiBelgilarPage() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
const [savedQuestions, setSavedQuestions] = useState<Question[]>([]);
const [savedLoaded, setSavedLoaded] = useState(false);

useEffect(() => {
  const saved = localStorage.getItem("rulix-saved-questions");

  if (saved) {
    setSavedQuestions(JSON.parse(saved));
  }

  setSavedLoaded(true);
}, []);

useEffect(() => {
  if (savedLoaded) {
    localStorage.setItem(
      "rulix-saved-questions",
      JSON.stringify(savedQuestions)
    );
  }
}, [savedQuestions, savedLoaded]);

function toggleSavedQuestion() {
  setSavedQuestions((old) => {
    const exists = old.some((q) => q.id === question.id);

    if (exists) {
      return old.filter((q) => q.id !== question.id);
    }

    return [...old, question];
  });
}

  const question = questions[current];
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / 39) * 100);
const correctCount = questions.filter(
  (q) => answers[q.id] === q.correctAnswer
).length;

const wrongCount = answeredCount - correctCount;

const percentage = Math.round(
  (correctCount / questions.length) * 100
);
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (finished) return;

      if (question.options.some((option) => option.key === event.key)) {
        event.preventDefault();
        setAnswers((old) => ({
          ...old,
          [question.id]: event.key,
        }));
      }

      if (event.key === "ArrowRight" && current < 38) {
        setCurrent((n) => n + 1);
      }

      if (event.key === "ArrowLeft" && current > 0) {
        setCurrent((n) => n - 1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [current, finished, question]);

  function finishTest() {
  if (window.confirm("Testni yakunlamoqchimisiz?")) {
    questions.forEach((q) => {
      const answer = answers[q.id];

      if (answer) {
        recordRulixAnswer(answer === q.correctAnswer);
      }
    });

    setFinished(true);
  }
}

  if (finished) {
    return (
      <main className="warning-page">
        <section className="warning-card warning-result">
          <h1>Test yakunlandi!</h1>
          <h2>Natijangiz</h2>
          <p>Jami savollar: 39</p>
          <p>Javob berilgan: {answeredCount}</p>
          <p>Javobsiz: {39 - answeredCount}</p>

          <button onClick={() => {
            setCurrent(0);
            setAnswers({});
            setFinished(false);
          }}>
            Qayta boshlash
          </button>

          <p><a href="/mavzular">Mavzularga qaytish</a></p>
        </section>
      </main>
    );
  }

  return (
    <main className="warning-page">
      <header className="warning-header">
        <a href="/mavzular">← Mavzularga qaytish</a>
        <h1>Ogohlantiruvchi belgilar</h1>
        <p>RULIX PRO • TEST SINOVI</p>
      </header>

      <section className="warning-card">
        <div className="warning-top">
          <span>Savol {current + 1} / 39</span>
          <span>{progress}% bajarildi</span>
        </div>

        <div className="warning-progress">
          <div style={{ width: `${progress}%` }} />
        </div>

        

<div className="warning-content">

  {/* Savol yuqorida, o'rtada */}
  <div className="warning-question-title">
  <span>{question.text}</span>

  <button
    type="button"
    className={`save-question-btn ${
      savedQuestions.some((item) => item.id === question.id)
        ? "saved"
        : ""
    }`}
    onClick={toggleSavedQuestion}
    title="Saralanganlarga saqlash"
  >
    {savedQuestions.some((item) => item.id === question.id) ? "★" : "☆"}
  </button>
</div>

  {/* Javob chapda, rasm o'ngda */}
  <div className="warning-main-grid">

    <div className="warning-question-panel">
      <div className="warning-answers">
        {question.options.map((option) => {
          const selected = answers[question.id];
          const isSelected = selected === option.key;
          const isCorrect =
            option.key === question.correctAnswer;

          let answerClass = "answer";

          if (selected && isCorrect) {
            answerClass += " correct";
          } else if (isSelected && !isCorrect) {
            answerClass += " wrong";
          }

          return (
            <button
              key={option.key}
              className={answerClass}
              disabled={!!selected}
              onClick={() =>
                setAnswers((old) => ({
                  ...old,
                  [question.id]: option.key,
                }))
              }
            >
              <b>{option.key}</b>
              <span>{option.text}</span>

              {isSelected && isCorrect && (
                <span>✓ To‘g‘ri</span>
              )}

              {isSelected && !isCorrect && (
                <span>✕ Noto‘g‘ri</span>
              )}
            </button>
          );
        })}
      </div>
    </div>

    <div className="warning-image-box">
      <img
        className="warning-image"
        src={question.image}
        alt={`${question.id}-savol rasmi`}
      />
    </div>

  </div>
</div>

      
        <div className="warning-actions">
          <button
            disabled={current === 0}
            onClick={() => setCurrent((n) => n - 1)}
          >
            ← Oldingi
          </button>

          {current < 38 ? (
            <button onClick={() => setCurrent((n) => n + 1)}>
              Keyingi →
            </button>
          ) : (
            <button onClick={finishTest}>
              Yakunlash
            </button>
          )}
        </div>

        <div className="warning-numbers">
          {questions.map((q, index) => (
            <button
              key={q.id}
              className={[
                current === index ? "active" : "",
                answers[q.id] ? "answered" : "",
              ].join(" ")}
              onClick={() => setCurrent(index)}
            >
              {q.id}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
