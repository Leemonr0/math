const STORAGE_KEY = "math_prep_progress_v1";
const MODE_KEY = "math_prep_mode_v1";

const TOPICS = [
  {
    id: "1.1",
    et: "Hulgad",
    ru: "Множества",
    initialSolved: [],
    ruleHtml: `
      <p>Множество (<span class="math">hulk</span>) — это набор элементов, записанный в фигурных скобках <span class="math">{1, 2, 3}</span>.</p>
      <ol class="rule-steps">
        <li><strong>Пересечение</strong> (<span class="math">A ∩ B</span>, <em>ühisosa</em>) — берём только те элементы, которые есть <strong>одновременно в обоих</strong> множествах.</li>
        <li><strong>Объединение</strong> (<span class="math">A ∪ B</span>, <em>ühend</em>) — собираем <strong>все</strong> элементы из <span class="math">A</span> и из <span class="math">B</span> вместе, без повторов.</li>
      </ol>
      <div class="formula-box">A ∩ B — общие элементы (И там, И там)<br>A ∪ B — все элементы вместе</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">A = {1, 2, 3, 4}, B = {3, 4, 5}</div>
        <div class="example-solution">
          1) Ищем общие числа: 3 и 4 есть в обоих множествах.<br>
          Ответ: <span class="math">A ∩ B = {3, 4}</span><br><br>
          2) Собираем все числа без повторов.<br>
          Ответ: <span class="math">A ∪ B = {1, 2, 3, 4, 5}</span>
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.1-a",
        type: "choice",
        question: "Даны C = {2, 4, 6} и D = {4, 6, 8}. Чему равно пересечение C ∩ D?",
        options: ["{4, 6}", "{2, 4, 6, 8}", "{2, 8}", "{4}"],
        answer: "{4, 6}",
        examAnswers: ["{4,6}", "4,6"],
        hint: "Выбери только те числа, которые есть и в C, и в D."
      },
      {
        id: "1.1-b",
        type: "choice",
        question: "Даны C = {2, 4, 6} и D = {4, 6, 8}. Чему равно объединение C ∪ D?",
        options: ["{4, 6}", "{2, 4, 6, 8}", "{2, 6, 8}", "{2, 4, 4, 6, 6, 8}"],
        answer: "{2, 4, 6, 8}",
        examAnswers: ["{2,4,6,8}", "2,4,6,8"],
        hint: "Собери все числа вместе и убери повторы."
      }
    ]
  },
  {
    id: "1.2",
    et: "Arvuhulgad",
    ru: "Числовые множества",
    initialSolved: [],
    ruleHtml: `
      <p>Числовые множества вложены друг в друга, как матрёшка:</p>
      <ol class="rule-steps">
        <li><span class="math">ℕ</span> (<em>naturaalarvud</em>) — числа для счёта предметов: <span class="math">1, 2, 3, 4, …</span></li>
        <li><span class="math">ℤ</span> (<em>täisarvud</em>) — натуральные, ноль и отрицательные целые: <span class="math">…, -2, -1, 0, 1, 2, …</span></li>
        <li><span class="math">ℚ</span> (<em>ratsionaalarvud</em>) — все целые числа плюс любые дроби (обыкновенные и десятичные, с плюсом и минусом).</li>
      </ol>
      <div class="formula-box">ℕ ⊂ ℤ ⊂ ℚ<br>Каждое натуральное — целое, каждое целое — рациональное.</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Определить множества для чисел: -5 и 2,5</div>
        <div class="example-solution">
          • Число <span class="math">-5</span> целое (есть минус, нет дробной части) → входит в <span class="math">ℤ</span> и <span class="math">ℚ</span>.<br>
          • Число <span class="math">2,5</span> дробное → входит только в <span class="math">ℚ</span>.
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.2-a",
        type: "choice",
        question: "К каким множествам относится число 7?",
        options: ["Только ℕ", "ℕ, ℤ и ℚ", "ℤ и ℚ", "Только ℚ"],
        answer: "ℕ, ℤ и ℚ",
        examAnswers: ["N,Z,Q", "N Z Q", "ℕ,ℤ,ℚ", "ℕ, ℤ и ℚ"],
        hint: "7 — натуральное, а значит автоматически целое и рациональное."
      },
      {
        id: "1.2-b",
        type: "choice",
        question: "К какому множеству относится число -1/2?",
        options: ["ℕ", "ℤ", "ℚ", "Ни к одному"],
        answer: "ℚ",
        examAnswers: ["Q", "ℚ"],
        hint: "Дроби (в том числе отрицательные) лежат в множестве ℚ."
      }
    ]
  },
  {
    id: "1.3",
    et: "Arvu absoluutväärtus",
    ru: "Модуль (абсолютное значение) числа",
    initialSolved: ["1.3-a", "1.3-b"],
    ruleHtml: `
      <p>Модуль числа <span class="math">|a|</span> — это расстояние от числа до нуля на числовой прямой.</p>
      <ol class="rule-steps">
        <li>Расстояние не бывает отрицательным, поэтому модуль всегда <span class="math">≥ 0</span>.</li>
        <li>Модуль положительного числа и нуля равен самому числу.</li>
        <li>Модуль отрицательного числа равен тому же числу, но без знака минус.</li>
      </ol>
      <div class="formula-box">|-7| = 7 &nbsp;&nbsp;|&nbsp;&nbsp; |7| = 7 &nbsp;&nbsp;|&nbsp;&nbsp; |0| = 0</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Вычислить: |-14| + |5|</div>
        <div class="example-solution">
          1) <span class="math">|-14| = 14</span><br>
          2) <span class="math">|5| = 5</span><br>
          3) <span class="math">14 + 5 = 19</span>
        </div>
      </div>
    `,
    numberLine: {
      caption: "Расстояние от -4 и от 4 до нуля одинаково и равно 4",
      points: [
        { val: -4, label: "-4", accent: true },
        { val: 0, label: "0", accent: false },
        { val: 4, label: "4", accent: true }
      ],
      range: [-5, 5]
    },
    tasks: [
      {
        id: "1.3-a",
        type: "input",
        question: "Чему равно |-7|?",
        answers: ["7"],
        hint: "Убери знак минус — расстояние всегда положительное."
      },
      {
        id: "1.3-b",
        type: "input",
        question: "Чему равно |-3,5| + |2|?",
        answers: ["5.5", "5,5"],
        hint: "|-3,5| = 3,5 и |2| = 2. Сложи их."
      }
    ]
  },
  {
    id: "1.4",
    et: "Vastandarvud",
    ru: "Противоположные числа",
    initialSolved: [],
    ruleHtml: `
      <p>Противоположные числа (<span class="math">vastandarvud</span>) — это два числа, которые отличаются только знаком.</p>
      <ol class="rule-steps">
        <li>Чтобы найти противоположное число, просто <strong>поменяй знак</strong> на обратный (<span class="math">+</span> на <span class="math">-</span>, или <span class="math">-</span> на <span class="math">+</span>).</li>
        <li>Ноль противоположен сам себе.</li>
        <li>Сумма двух противоположных чисел всегда равна <span class="math">0</span>.</li>
      </ol>
      <div class="formula-box">a + (-a) = 0 &nbsp;&nbsp;|&nbsp;&nbsp; Для -12 противоположное 12</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Найти vastandarv для -12 и 0,4</div>
        <div class="example-solution">
          • Для <span class="math">-12</span> меняем минус на плюс → <span class="math">12</span>.<br>
          • Для <span class="math">0,4</span> дописываем минус → <span class="math">-0,4</span>.
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.4-a",
        type: "input",
        question: "Напиши vastandarv для числа 9",
        answers: ["-9"],
        hint: "Просто поставь перед числом минус."
      },
      {
        id: "1.4-b",
        type: "input",
        question: "Напиши vastandarv для числа -3,1",
        answers: ["3.1", "3,1"],
        hint: "Убери минус — знак меняется на противоположный."
      }
    ]
  },
  {
    id: "1.5",
    et: "Arvude järjestamine",
    ru: "Сравнение и упорядочивание чисел",
    initialSolved: [],
    ruleHtml: `
      <p>На числовой прямой больше то число, которое стоит <strong>правее</strong>.</p>
      <ol class="rule-steps">
        <li>Любое положительное число больше нуля и больше любого отрицательного.</li>
        <li>Ноль больше любого отрицательного числа.</li>
        <li>Из двух отрицательных чисел <strong>больше то, которое ближе к нулю</strong> (как температура: <span class="math">-3°C</span> теплее, чем <span class="math">-8°C</span>).</li>
      </ol>
      <div class="formula-box">-3 > -8 &nbsp;&nbsp;|&nbsp;&nbsp; -1,2 > -1,5 &nbsp;&nbsp;|&nbsp;&nbsp; 0 > -100</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Сравнить: -1,5 и -1,2</div>
        <div class="example-solution">
          Представим градусник: <span class="math">-1,2°</span> теплее, чем <span class="math">-1,5°</span> (ближе к нулю).<br>
          Ответ: <span class="math">-1,2 > -1,5</span> (знак минуса сохраняем).
        </div>
      </div>
    `,
    numberLine: {
      caption: "Чем правее число на прямой, тем оно больше: -8 < -3 < 0",
      points: [
        { val: -8, label: "-8", accent: false },
        { val: -3, label: "-3", accent: true },
        { val: 0, label: "0", accent: false }
      ],
      range: [-9, 2]
    },
    tasks: [
      {
        id: "1.5-a",
        type: "choice",
        question: "Какое число больше: -10 или -2?",
        options: ["-10", "-2"],
        answer: "-2",
        hint: "-2 ближе к нулю (теплее на градуснике)."
      },
      {
        id: "1.5-b",
        type: "input",
        question: "Какое число больше: -0,5 или -0,9? (напиши со знаком)",
        answers: ["-0.5", "-0,5"],
        hint: "Не забудь знак минус перед числом."
      }
    ]
  },
  {
    id: "1.6",
    et: "Negatiivsete arvude liitmine",
    ru: "Сложение отрицательных чисел",
    initialSolved: [],
    ruleHtml: `
      <p>Когда складываем два отрицательных числа, мы складываем два «долга» или два похолодания.</p>
      <ol class="rule-steps">
        <li>Сложи их модули (числа без минусов).</li>
        <li>Перед ответом поставь знак <strong>минус</strong>.</li>
      </ol>
      <div class="formula-box">-a + (-b) = -(a + b)</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Вычислить: -4 + (-7)</div>
        <div class="example-solution">
          1) Складываем модули: <span class="math">4 + 7 = 11</span>.<br>
          2) Ставим общий минус.<br>
          Ответ: <span class="math">-11</span>
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.6-a",
        type: "input",
        question: "Вычисли: -6 + (-9)",
        answers: ["-15"],
        hint: "Сложи 6 и 9, затем поставь минус."
      },
      {
        id: "1.6-b",
        type: "input",
        question: "Вычисли: -2,5 + (-1,5)",
        answers: ["-4", "-4.0", "-4,0"],
        hint: "2,5 + 1,5 = 4. Не забудь минус."
      }
    ]
  },
  {
    id: "1.7",
    et: "Positiivsete arvude vahe. Erimärgiliste arvude liitmine",
    ru: "Сложение чисел с разными знаками",
    initialSolved: [],
    ruleHtml: `
      <p>Когда знаки разные (одно число с плюсом, другое с минусом):</p>
      <ol class="rule-steps">
        <li>Из <strong>большего</strong> модуля вычти <strong>меньший</strong> модуль.</li>
        <li>В ответе поставь знак того числа, у которого модуль был <strong>больше</strong>.</li>
      </ol>
      <div class="formula-box">-9 + 4 = -(9 - 4) = -5 &nbsp;&nbsp;|&nbsp;&nbsp; 4 - 9 = -5</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Вычислить: -12 + 5 и 3 - 10</div>
        <div class="example-solution">
          • <span class="math">-12 + 5</span>: из 12 вычитаем 5 → 7. Больше модуль у -12, значит ответ <span class="math">-7</span>.<br>
          • <span class="math">3 - 10</span>: из 10 вычитаем 3 → 7. Минус у большего числа → <span class="math">-7</span>.
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.7-a",
        type: "input",
        question: "Вычисли: -8 + 3",
        answers: ["-5"],
        hint: "8 - 3 = 5. Знак берём от большего по модулю (-8)."
      },
      {
        id: "1.7-b",
        type: "input",
        question: "Вычисли: 4 - 11",
        answers: ["-7"],
        hint: "Это то же самое, что 4 + (-11)."
      }
    ]
  },
  {
    id: "1.8",
    et: "Negatiivse arvu lahutamine",
    ru: "Вычитание отрицательного числа",
    initialSolved: [],
    ruleHtml: `
      <p>Главное правило: <strong>два минуса подряд превращаются в плюс</strong>.</p>
      <ol class="rule-steps">
        <li>Если видишь <span class="math">- (-b)</span>, замени это на <span class="math">+ b</span>.</li>
        <li>Дальше решай как обычное сложение.</li>
      </ol>
      <div class="formula-box">a - (-b) = a + b</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Вычислить: 5 - (-3) и -4 - (-10)</div>
        <div class="example-solution">
          • <span class="math">5 - (-3) = 5 + 3 = 8</span><br>
          • <span class="math">-4 - (-10) = -4 + 10 = 6</span>
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.8-a",
        type: "input",
        question: "Вычисли: 7 - (-2)",
        answers: ["9"],
        hint: "Два минуса рядом дают плюс: 7 + 2."
      },
      {
        id: "1.8-b",
        type: "input",
        question: "Вычисли: -5 - (-8)",
        answers: ["3"],
        hint: "Замени -(-8) на +8: получится -5 + 8."
      }
    ]
  },
  {
    id: "1.9",
    et: "Lõigu pikkus",
    ru: "Длина отрезка на числовой прямой",
    initialSolved: [],
    ruleHtml: `
      <p>Чтобы найти длину отрезка между точками <span class="math">A(a)</span> и <span class="math">B(b)</span>:</p>
      <ol class="rule-steps">
        <li>Вычти из <strong>правой</strong> (большей) координаты <strong>левую</strong> (меньшую).</li>
        <li>Либо возьми разность в любом порядке по модулю: <span class="math">|a - b|</span>. Длина всегда положительная.</li>
      </ol>
      <div class="formula-box">AB = |b - a| = правая - левая</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Найти длину отрезка между A(-3) и B(4)</div>
        <div class="example-solution">
          Правая точка 4, левая -3.<br>
          <span class="math">AB = 4 - (-3) = 4 + 3 = 7</span>
        </div>
      </div>
    `,
    numberLine: {
      caption: "От -3 до 0 три шага, и от 0 до 4 ещё четыре шага — всего 7",
      points: [
        { val: -3, label: "A(-3)", accent: true },
        { val: 0, label: "0", accent: false },
        { val: 4, label: "B(4)", accent: true }
      ],
      range: [-5, 6]
    },
    tasks: [
      {
        id: "1.9-a",
        type: "input",
        question: "Найди длину отрезка между точками A(-5) и B(2)",
        answers: ["7"],
        hint: "2 - (-5) = 2 + 5."
      },
      {
        id: "1.9-b",
        type: "input",
        question: "Найди длину отрезка между точками C(-9) и D(-2)",
        answers: ["7"],
        hint: "Правая точка -2, левая -9: -2 - (-9)."
      }
    ]
  },
  {
    id: "1.10",
    et: "Liitmise seadused",
    ru: "Законы сложения",
    initialSolved: [],
    ruleHtml: `
      <p>Законы сложения работают и для отрицательных чисел — они помогают считать быстрее:</p>
      <ol class="rule-steps">
        <li><strong>Переместительный закон</strong> (<em>vahetuvuse seadus</em>): слагаемые можно менять местами.</li>
        <li><strong>Сочетательный закон</strong> (<em>ühenduvuse seadus</em>): слагаемые можно группировать как удобно.</li>
        <li>Удобный приём: сначала сократи противоположные числа (<span class="math">a + (-a) = 0</span>) и сгруппируй числа с одинаковыми знаками.</li>
      </ol>
      <div class="formula-box">a + b = b + a<br>(a + b) + c = a + (b + c)</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Вычислить удобно: -17 + 8 + 17 + (-3)</div>
        <div class="example-solution">
          1) Противоположные <span class="math">-17 + 17 = 0</span>.<br>
          2) Остаётся <span class="math">8 + (-3) = 5</span>.
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.10-a",
        type: "input",
        question: "Вычисли удобно: -24 + 13 + 24",
        answers: ["13"],
        hint: "-24 и 24 противоположны, в сумме дают 0."
      },
      {
        id: "1.10-b",
        type: "input",
        question: "Вычисли удобно: -6 + 15 + (-4)",
        answers: ["5"],
        hint: "Сгруппируй -6 и -4 (получится -10), потом прибавь 15."
      }
    ]
  },
  {
    id: "1.11",
    et: "Ratsionaalarvude liitmine ja lahutamine",
    ru: "Сложение и вычитание рациональных чисел",
    initialSolved: [],
    ruleHtml: `
      <p>Рациональные числа — это дроби и десятичные числа с плюсами и минусами. Правила знаков те же:</p>
      <ol class="rule-steps">
        <li>Для обыкновенных дробей сначала приведи их к <strong>общему знаменателю</strong>.</li>
        <li>Для десятичных дробей записывай запятую под запятой.</li>
        <li>Одинаковые знаки — складываем модули и оставляем знак. Разные знаки — вычитаем и берём знак большего модуля.</li>
      </ol>
      <div class="formula-box">-1/2 + 1/4 = -2/4 + 1/4 = -1/4</div>
    `,
    examplesHtml: `
      <div class="example-step">
        <div class="example-task">Вычислить: -1,2 - (-0,7)</div>
        <div class="example-solution">
          1) Два минуса дают плюс: <span class="math">-1,2 + 0,7</span>.<br>
          2) Знаки разные: <span class="math">1,2 - 0,7 = 0,5</span>. Больше модуль у -1,2.<br>
          Ответ: <span class="math">-0,5</span>
        </div>
      </div>
    `,
    tasks: [
      {
        id: "1.11-a",
        type: "input",
        question: "Вычисли: -2,5 + 1,2",
        answers: ["-1.3", "-1,3"],
        hint: "2,5 - 1,2 = 1,3. Знак берём от -2,5."
      },
      {
        id: "1.11-b",
        type: "input",
        question: "Вычисли: -1/2 + 1 (ответ запиши десятичной дробью или обыкновенной, например 0.5 или 1/2)",
        answers: ["0.5", "0,5", "1/2"],
        hint: "1 - 0,5 = 0,5."
      }
    ]
  }
];

function loadSolvedSet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed);
    }
  } catch (_) {}
  const initial = new Set();
  TOPICS.forEach((t) => t.initialSolved.forEach((id) => initial.add(id)));
  return initial;
}

function saveSolvedSet(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch (_) {}
}

let solvedSet = loadSolvedSet();
let activeTopicIndex = 0;
let currentMode = (() => {
  try {
    const saved = localStorage.getItem(MODE_KEY);
    if (saved === "guided" || saved === "no-hints" || saved === "exam") return saved;
  } catch (_) {}
  return "guided";
})();

const lessonGridEl = document.getElementById("lesson-grid");
const modeBannerEl = document.getElementById("mode-banner");
const modeBtns = document.querySelectorAll(".mode-btn");

const topicNavEl = document.getElementById("topic-nav");
const overallPctEl = document.getElementById("overall-pct");
const overallBarEl = document.getElementById("overall-bar");
const overallBarWrap = document.getElementById("overall-bar-wrap");
const overallMetaEl = document.getElementById("overall-meta");

const topbarMetaEl = document.getElementById("topbar-meta");
const prevBtn = document.getElementById("prev-topic");
const nextBtn = document.getElementById("next-topic");

const topicEtEl = document.getElementById("topic-et");
const topicTitleEl = document.getElementById("topic-title");
const topicPctEl = document.getElementById("topic-pct");
const topicBarEl = document.getElementById("topic-bar");

const ruleBodyEl = document.getElementById("rule-body");
const exampleBodyEl = document.getElementById("example-body");
const practiceListEl = document.getElementById("practice-list");

const sidebarEl = document.getElementById("sidebar");
const mobileBackdropEl = document.getElementById("mobile-backdrop");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileCloseBtn = document.getElementById("mobile-close");
const resetBtn = document.getElementById("reset-btn");

function getTopicPct(topic) {
  if (!topic.tasks.length) return 0;
  const done = topic.tasks.filter((t) => solvedSet.has(t.id)).length;
  return Math.round((done / topic.tasks.length) * 100);
}

function getOverallStats() {
  const totalTasks = TOPICS.reduce((acc, t) => acc + t.tasks.length, 0);
  const doneTasks = TOPICS.reduce(
    (acc, t) => acc + t.tasks.filter((task) => solvedSet.has(task.id)).length,
    0
  );
  const completedTopics = TOPICS.filter((t) => getTopicPct(t) === 100).length;
  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
  return { pct, completedTopics };
}

function renderNumberLine(cfg) {
  const [min, max] = cfg.range;
  const width = 480;
  const height = 72;
  const pad = 28;
  const span = max - min;
  const toX = (val) => pad + ((val - min) / span) * (width - pad * 2);

  let ticks = "";
  for (let v = min; v <= max; v++) {
    const x = toX(v);
    const isZero = v === 0;
    ticks += `<line x1="${x}" y1="28" x2="${x}" y2="${isZero ? 44 : 38}" stroke="${isZero ? "#1f1b16" : "rgba(31,27,22,0.25)"}" stroke-width="${isZero ? 1.5 : 1}"/>`;
    if (v === min || v === max || isZero) {
      ticks += `<text x="${x}" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#7b7266">${v}</text>`;
    }
  }

  let dots = "";
  cfg.points.forEach((p) => {
    const x = toX(p.val);
    const color = p.accent ? "#1e40af" : "#5e554a";
    dots += `
      <circle cx="${x}" cy="33" r="4.5" fill="${color}"/>
      <text x="${x}" y="18" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="500" fill="${color}">${p.label}</text>
    `;
  });

  return `
    <div class="number-line-wrap">
      <div class="number-line-caption">${cfg.caption}</div>
      <svg class="number-line-svg" viewBox="0 0 ${width} ${height}" aria-label="${cfg.caption}">
        <line x1="${pad - 12}" y1="33" x2="${width - pad + 12}" y2="33" stroke="rgba(31,27,22,0.28)" stroke-width="1.5"/>
        ${ticks}
        ${dots}
      </svg>
    </div>
  `;
}

function renderSidebar() {
  const { pct, completedTopics } = getOverallStats();
  overallPctEl.textContent = `${pct}%`;
  overallBarEl.style.width = `${pct}%`;
  overallBarWrap.setAttribute("aria-valuenow", String(pct));
  overallMetaEl.textContent = `Изучено тем: ${completedTopics} из ${TOPICS.length}`;

  topicNavEl.innerHTML = "";
  TOPICS.forEach((topic, idx) => {
    const tPct = getTopicPct(topic);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `topic-nav-btn${idx === activeTopicIndex ? " is-active" : ""}`;
    btn.innerHTML = `
      <span class="topic-nav-left">
        <span class="topic-num">${topic.id}</span>
        <span class="topic-nav-name">${topic.et}</span>
      </span>
      <span class="topic-nav-pct${tPct === 100 ? " is-done" : ""}">${tPct}%</span>
    `;
    btn.addEventListener("click", () => {
      activeTopicIndex = idx;
      closeMobileMenu();
      modeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentMode = btn.dataset.mode;
    try {
      localStorage.setItem(MODE_KEY, currentMode);
    } catch (_) {}
    renderTopic();
  });
});

renderAll();
    });
    topicNavEl.appendChild(btn);
  });
}

function normalizeAnswer(str) {
  return str.trim().replace(/\s+/g, "").replace(",", ".").toLowerCase();
}

function renderTopic() {
  const topic = TOPICS[activeTopicIndex];
  const pct = getTopicPct(topic);

  topbarMetaEl.textContent = `Тема ${topic.id} из 1.11`;
  prevBtn.disabled = activeTopicIndex === 0;
  nextBtn.disabled = activeTopicIndex === TOPICS.length - 1;

  topicEtEl.textContent = `${topic.id} · ${topic.et}`;
  topicTitleEl.textContent = topic.ru;
  topicPctEl.textContent = `${pct}%`;
  topicBarEl.style.width = `${pct}%`;

  modeBtns.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === currentMode);
  });

  const hideTheory = currentMode !== "guided";
  lessonGridEl.hidden = hideTheory;
  modeBannerEl.hidden = !hideTheory;
  if (currentMode === "no-hints") {
    modeBannerEl.textContent = "Режим без подсказок: правила, примеры и подсказки при ошибке скрыты.";
  } else if (currentMode === "exam") {
    modeBannerEl.textContent = "Режим экзамена: теория, подсказки и готовые варианты скрыты — вводи ответ сам.";
  }

  ruleBodyEl.innerHTML = topic.ruleHtml;
  exampleBodyEl.innerHTML =
    topic.examplesHtml + (topic.numberLine ? renderNumberLine(topic.numberLine) : "");

  practiceListEl.innerHTML = "";
  topic.tasks.forEach((task) => {
    const isSolved = solvedSet.has(task.id);
    const item = document.createElement("div");
    item.className = `practice-item${isSolved ? " is-solved" : ""}`;

    const qEl = document.createElement("div");
    qEl.className = "practice-q";
    qEl.textContent = task.question;
    item.appendChild(qEl);

    const feedback = document.createElement("div");
    feedback.className = `feedback-line${isSolved ? " is-ok" : ""}`;
    feedback.textContent = isSolved ? "Верно, засчитано в прогресс." : "";

    const wrongText =
      currentMode === "guided"
        ? `Не совсем. Подсказка: ${task.hint}`
        : "Неверно, попробуй ещё раз.";

    if (task.type === "choice" && currentMode !== "exam") {
      const group = document.createElement("div");
      group.className = "option-group";
      task.options.forEach((opt) => {
        const optBtn = document.createElement("button");
        optBtn.type = "button";
        optBtn.className = "option-btn";
        if (isSolved && opt === task.answer) {
          optBtn.classList.add("is-correct");
        }
        optBtn.textContent = opt;
        optBtn.addEventListener("click", () => {
          group.querySelectorAll(".option-btn").forEach((b) => {
            b.classList.remove("is-correct", "is-wrong");
          });
          if (opt === task.answer) {
            optBtn.classList.add("is-correct");
            solvedSet.add(task.id);
            saveSolvedSet(solvedSet);
            item.classList.add("is-solved");
            feedback.className = "feedback-line is-ok";
            feedback.textContent = "Верно, засчитано в прогресс.";
            updateProgressDisplayOnly();
          } else {
            optBtn.classList.add("is-wrong");
            feedback.className = "feedback-line is-err";
            feedback.textContent = wrongText;
          }
        });
        group.appendChild(optBtn);
      });
      item.appendChild(group);
    } else {
      const controls = document.createElement("div");
      controls.className = "practice-controls";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "practice-input";
      input.placeholder = "Ответ";
      const acceptedAnswers = task.answers || task.examAnswers || [task.answer];
      if (isSolved) {
        input.value = acceptedAnswers[0];
      }

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "check-btn";
      checkBtn.textContent = "Проверить";

      const check = () => {
        const val = normalizeAnswer(input.value);
        const ok = acceptedAnswers.some((a) => normalizeAnswer(a) === val);
        if (ok) {
          solvedSet.add(task.id);
          saveSolvedSet(solvedSet);
          item.classList.add("is-solved");
          feedback.className = "feedback-line is-ok";
          feedback.textContent = "Верно, засчитано в прогресс.";
          updateProgressDisplayOnly();
        } else {
          feedback.className = "feedback-line is-err";
          feedback.textContent = wrongText;
        }
      };

      checkBtn.addEventListener("click", check);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") check();
      });

      controls.appendChild(input);
      controls.appendChild(checkBtn);
      item.appendChild(controls);
    }

    item.appendChild(feedback);
    practiceListEl.appendChild(item);
  });
}

function updateProgressDisplayOnly() {
  const topic = TOPICS[activeTopicIndex];
  const pct = getTopicPct(topic);
  topicPctEl.textContent = `${pct}%`;
  topicBarEl.style.width = `${pct}%`;
  renderSidebar();
}

function renderAll() {
  renderSidebar();
  renderTopic();
}

prevBtn.addEventListener("click", () => {
  if (activeTopicIndex > 0) {
    activeTopicIndex--;
    renderAll();
  }
});

nextBtn.addEventListener("click", () => {
  if (activeTopicIndex < TOPICS.length - 1) {
    activeTopicIndex++;
    renderAll();
  }
});

resetBtn.addEventListener("click", () => {
  solvedSet = new Set();
  saveSolvedSet(solvedSet);
  renderAll();
});

function openMobileMenu() {
  sidebarEl.classList.add("is-open");
  mobileBackdropEl.classList.add("is-open");
}

function closeMobileMenu() {
  sidebarEl.classList.remove("is-open");
  mobileBackdropEl.classList.remove("is-open");
}

mobileMenuBtn.addEventListener("click", openMobileMenu);
mobileCloseBtn.addEventListener("click", closeMobileMenu);
mobileBackdropEl.addEventListener("click", closeMobileMenu);

modeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentMode = btn.dataset.mode;
    try {
      localStorage.setItem(MODE_KEY, currentMode);
    } catch (_) {}
    renderTopic();
  });
});

renderAll();
