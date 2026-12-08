export type RulixStats = {
  correct: number;
  wrong: number;
  days: number;
};

const CORRECT_KEY = "rulixCorrect";
const WRONG_KEY = "rulixWrong";
const START_KEY = "rulixStartDate";

function getStartDate(): string {
  let start = localStorage.getItem(START_KEY);

  if (!start) {
    start = new Date().toLocaleDateString("en-CA");
    localStorage.setItem(START_KEY, start);
  }

  return start;
}

export function getRulixStats(): RulixStats {
  const correct = Number(localStorage.getItem(CORRECT_KEY) || 0);
  const wrong = Number(localStorage.getItem(WRONG_KEY) || 0);

  const start = new Date(getStartDate() + "T00:00:00");
  const today = new Date();

  const todayDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const startDate = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate()
  );

  const days = Math.max(
    1,
    Math.floor(
      (todayDate.getTime() - startDate.getTime()) / 86400000
    ) + 1
  );

  return {
    correct,
    wrong,
    days,
  };
}

export function recordRulixAnswer(isCorrect: boolean) {
  const key = isCorrect ? CORRECT_KEY : WRONG_KEY;

  const current = Number(localStorage.getItem(key) || 0);

  localStorage.setItem(key, String(current + 1));

  window.dispatchEvent(new Event("rulix-stats-updated"));
}