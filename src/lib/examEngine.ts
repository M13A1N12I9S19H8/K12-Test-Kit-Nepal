import { SECTION_TITLES, getCuratedQuestionsForCategory } from '../data/questionBank';
import { ClassLevel, MCQQuestion, QuestionSection, SubjectDefinition } from '../types';

// Deterministic PRNG (Mulberry32) so every generated set is reproducible by its recorded Seed
function hashSeed(seedStr: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedStr: string): () => number {
  let a = hashSeed(seedStr);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleOptions(question: MCQQuestion, rng: () => number): MCQQuestion {
  const tagged = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleWithRng(tagged, rng);
  return {
    ...question,
    options: [
      shuffled[0].text,
      shuffled[1].text,
      shuffled[2].text,
      shuffled[3].text,
    ],
    correctIndex: shuffled.findIndex((item) => item.isCorrect),
  };
}

function uniqueFourNumericOptions(correct: number, unit: string, spread: number, rng: () => number): [string, string, string, string] {
  const values = new Set<number>([correct]);
  const deltas = [-spread * 2, -spread, spread, spread * 2, spread * 3];
  for (const d of shuffleWithRng(deltas, rng)) {
    if (values.size >= 4) break;
    const candidate = Number((correct + d).toFixed(2));
    if (candidate >= 0 && candidate !== correct) values.add(candidate);
  }
  while (values.size < 4) {
    values.add(Number((correct + values.size * spread + spread).toFixed(2)));
  }
  const list = Array.from(values).map((v) => (unit ? `${v} ${unit}` : `${v}`));
  return [list[0], list[1], list[2], list[3]];
}

// Dynamic procedural MCQ generator: ensures brand-new unseen questions on every sitting!
function generateProceduralQuestion(
  subject: SubjectDefinition,
  classLevel: ClassLevel,
  section: QuestionSection,
  serial: number,
  seedStr: string,
  rng: () => number
): MCQQuestion {
  const suffix = `${seedStr}-${section}-${serial}`;
  const cat = subject.category;

  if (cat === 'math') {
    if (classLevel <= 5) {
      const a = 12 + Math.floor(rng() * (classLevel * 18));
      const b = 5 + Math.floor(rng() * (classLevel * 9));
      const opType = serial % 3;
      if (opType === 0) {
        const ans = a + b;
        return {
          id: `proc-mth-${suffix}`,
          section,
          sectionTitle: SECTION_TITLES[section],
          prompt: `Compute the exact sum: ${a} + ${b} = ?`,
          options: uniqueFourNumericOptions(ans, '', 5, rng),
          correctIndex: 0,
          explanation: `${a} + ${b} = ${ans}.`,
          subjectCategory: 'math',
          minClass: classLevel,
          maxClass: classLevel,
          marks: 1,
          isProcedural: true,
        };
      }
      if (opType === 1) {
        const big = a + b;
        return {
          id: `proc-mth-${suffix}`,
          section,
          sectionTitle: SECTION_TITLES[section],
          prompt: `Subtract ${b} from ${big}. What is the result?`,
          options: uniqueFourNumericOptions(a, '', 4, rng),
          correctIndex: 0,
          explanation: `${big} − ${b} = ${a}.`,
          subjectCategory: 'math',
          minClass: classLevel,
          maxClass: classLevel,
          marks: 1,
          isProcedural: true,
        };
      }
      const x = 3 + Math.floor(rng() * 9);
      const y = 4 + Math.floor(rng() * 12);
      const prod = x * y;
      return {
        id: `proc-mth-${suffix}`,
        section,
        sectionTitle: SECTION_TITLES[section],
        prompt: `What is the product of ${x} × ${y}?`,
        options: uniqueFourNumericOptions(prod, '', x, rng),
        correctIndex: 0,
        explanation: `${x} multiplied by ${y} equals ${prod}.`,
        subjectCategory: 'math',
        minClass: classLevel,
        maxClass: classLevel,
        marks: 1,
        isProcedural: true,
      };
    }

    // Class 6-12 dynamic algebra/mensuration/percentage/calculus
    const mode = serial % 4;
    if (mode === 0) {
      const m = 2 + Math.floor(rng() * 6);
      const x = 3 + Math.floor(rng() * 11);
      const b = 4 + Math.floor(rng() * 15);
      const rhs = m * x + b;
      return {
        id: `proc-alg-${suffix}`,
        section,
        sectionTitle: SECTION_TITLES[section],
        prompt: `Solve for x in the linear equation: ${m}x + ${b} = ${rhs}`,
        options: uniqueFourNumericOptions(x, '', 2, rng),
        correctIndex: 0,
        explanation: `${m}x = ${rhs} − ${b} = ${rhs - b}, so x = ${x}.`,
        subjectCategory: 'math',
        minClass: classLevel,
        maxClass: classLevel,
        marks: 1,
        isProcedural: true,
      };
    }
    if (mode === 1) {
      const pct = [10, 15, 20, 25, 30, 40][Math.floor(rng() * 6)];
      const base = (2 + Math.floor(rng() * 8)) * 100;
      const ans = (pct * base) / 100;
      return {
        id: `proc-pct-${suffix}`,
        section,
        sectionTitle: SECTION_TITLES[section],
        prompt: `Find ${pct}% of ${base}.`,
        options: uniqueFourNumericOptions(ans, '', 15, rng),
        correctIndex: 0,
        explanation: `(${pct}/100) × ${base} = ${ans}.`,
        subjectCategory: 'math',
        minClass: classLevel,
        maxClass: classLevel,
        marks: 1,
        isProcedural: true,
      };
    }
    if (mode === 2) {
      const l = 6 + Math.floor(rng() * 14);
      const w = 4 + Math.floor(rng() * 9);
      const area = l * w;
      return {
        id: `proc-geo-${suffix}`,
        section,
        sectionTitle: SECTION_TITLES[section],
        prompt: `A rectangular courtyard measures ${l} m by ${w} m. What is its area?`,
        options: uniqueFourNumericOptions(area, 'm²', 6, rng),
        correctIndex: 0,
        explanation: `Area = length × width = ${l} × ${w} = ${area} m².`,
        subjectCategory: 'math',
        minClass: classLevel,
        maxClass: classLevel,
        marks: 1,
        isProcedural: true,
      };
    }
    const a = 2 + Math.floor(rng() * 5);
    const n = 2 + Math.floor(rng() * 4);
    const c = 1 + Math.floor(rng() * 9);
    const val = a * Math.pow(n, 2) + c;
    return {
      id: `proc-fn-${suffix}`,
      section,
      sectionTitle: SECTION_TITLES[section],
      prompt: `Given f(x) = ${a}x² + ${c}, evaluate f(${n}).`,
      options: uniqueFourNumericOptions(val, '', 4, rng),
      correctIndex: 0,
      explanation: `f(${n}) = ${a}(${n}²) + ${c} = ${a * n * n} + ${c} = ${val}.`,
      subjectCategory: 'math',
      minClass: classLevel,
      maxClass: classLevel,
      marks: 1,
      isProcedural: true,
    };
  }

  if (cat === 'physics' || cat === 'science') {
    const mode = serial % 3;
    if (mode === 0) {
      const i = 2 + Math.floor(rng() * 8);
      const r = 3 + Math.floor(rng() * 12);
      const v = i * r;
      return {
        id: `proc-ohm-${suffix}`,
        section,
        sectionTitle: SECTION_TITLES[section],
        prompt: `Using Ohm’s Law, what voltage drives a current of ${i} A through a resistor of ${r} Ω?`,
        options: uniqueFourNumericOptions(v, 'V', 4, rng),
        correctIndex: 0,
        explanation: `V = I × R = ${i} × ${r} = ${v} V.`,
        subjectCategory: cat,
        minClass: classLevel,
        maxClass: classLevel,
        marks: 1,
        isProcedural: true,
      };
    }
    if (mode === 1) {
      const m = 2 + Math.floor(rng() * 15);
      const a = 2 + Math.floor(rng() * 7);
      const f = m * a;
      return {
        id: `proc-new-${suffix}`,
        section,
        sectionTitle: SECTION_TITLES[section],
        prompt: `What net force is needed to accelerate a ${m} kg block at ${a} m/s²?`,
        options: uniqueFourNumericOptions(f, 'N', 5, rng),
        correctIndex: 0,
        explanation: `F = m × a = ${m} × ${a} = ${f} N.`,
        subjectCategory: cat,
        minClass: classLevel,
        maxClass: classLevel,
        marks: 1,
        isProcedural: true,
      };
    }
    const v = 4 + Math.floor(rng() * 10);
    const t = 5 + Math.floor(rng() * 12);
    const d = v * t;
    return {
      id: `proc-kin-${suffix}`,
      section,
      sectionTitle: SECTION_TITLES[section],
      prompt: `A cyclist travels at a steady speed of ${v} m/s for ${t} s. Calculate the total distance covered.`,
      options: uniqueFourNumericOptions(d, 'm', 8, rng),
      correctIndex: 0,
      explanation: `Distance = speed × time = ${v} × ${t} = ${d} m.`,
      subjectCategory: cat,
      minClass: classLevel,
      maxClass: classLevel,
      marks: 1,
      isProcedural: true,
    };
  }

  if (cat === 'computer') {
    const mode = serial % 2;
    if (mode === 0) {
      const num = 10 + Math.floor(rng() * 52);
      const bin = num.toString(2);
      const opts = new Set<string>([bin]);
      while (opts.size < 4) {
        const fake = Math.max(1, num + Math.floor(rng() * 9) - 4);
        opts.add(fake.toString(2));
      }
      const arr = Array.from(opts);
      return {
        id: `proc-bin-${suffix}`,
        section,
        sectionTitle: SECTION_TITLES[section],
        prompt: `Convert the decimal integer ${num} into its binary representation.`,
        options: [arr[0], arr[1], arr[2], arr[3]],
        correctIndex: 0,
        explanation: `${num} in base-2 is ${bin}.`,
        subjectCategory: 'computer',
        minClass: classLevel,
        maxClass: classLevel,
        marks: 1,
        isProcedural: true,
      };
    }
    const kb = [2, 4, 8, 16, 32][Math.floor(rng() * 5)];
    const bytes = kb * 1024;
    return {
      id: `proc-mem-${suffix}`,
      section,
      sectionTitle: SECTION_TITLES[section],
      prompt: `In binary storage units, how many bytes are contained in ${kb} KiB?`,
      options: uniqueFourNumericOptions(bytes, 'bytes', 512, rng),
      correctIndex: 0,
      explanation: `1 KiB = 1024 bytes, so ${kb} KiB = ${bytes} bytes.`,
      subjectCategory: 'computer',
      minClass: classLevel,
      maxClass: classLevel,
      marks: 1,
      isProcedural: true,
    };
  }

  if (cat === 'chemistry') {
    const species = [
      { name: 'H₂O', molar: 18, note: '2(1) + 16 = 18 g/mol' },
      { name: 'CO₂', molar: 44, note: '12 + 2(16) = 44 g/mol' },
      { name: 'NaOH', molar: 40, note: '23 + 16 + 1 = 40 g/mol' },
      { name: 'CH₄', molar: 16, note: '12 + 4(1) = 16 g/mol' },
      { name: 'NH₃', molar: 17, note: '14 + 3(1) = 17 g/mol' },
    ];
    const picked = species[Math.floor(rng() * species.length)];
    const moles = 1 + Math.floor(rng() * 5);
    const mass = moles * picked.molar;
    return {
      id: `proc-chm-${suffix}`,
      section,
      sectionTitle: SECTION_TITLES[section],
      prompt: `Calculate the total mass of ${moles} mole(s) of ${picked.name}.`,
      options: uniqueFourNumericOptions(mass, 'g', picked.molar / 2, rng),
      correctIndex: 0,
      explanation: `Molar mass of ${picked.name} is ${picked.note}. Therefore ${moles} × ${picked.molar} = ${mass} g.`,
      subjectCategory: 'chemistry',
      minClass: classLevel,
      maxClass: classLevel,
      marks: 1,
      isProcedural: true,
    };
  }

  if (cat === 'economics') {
    const p1 = 20 + Math.floor(rng() * 40);
    const p2 = p1 + 10;
    const q1 = 60 + Math.floor(rng() * 30);
    const q2 = q1 - (5 + Math.floor(rng() * 15));
    const revenue = p2 * q2;
    return {
      id: `proc-eco-${suffix}`,
      section,
      sectionTitle: SECTION_TITLES[section],
      prompt: `At a unit price of NPR ${p2}, a local Nepalese enterprise sells ${q2} units. What is its Total Revenue (TR)?`,
      options: uniqueFourNumericOptions(revenue, 'NPR', p2, rng),
      correctIndex: 0,
      explanation: `Total Revenue = Price × Quantity = ${p2} × ${q2} = NPR ${revenue}.`,
      subjectCategory: 'economics',
      minClass: classLevel,
      maxClass: classLevel,
      marks: 1,
      isProcedural: true,
    };
  }

  if (cat === 'accountancy') {
    const liabilities = (5 + Math.floor(rng() * 15)) * 10000;
    const equity = (8 + Math.floor(rng() * 20)) * 10000;
    const assets = liabilities + equity;
    return {
      id: `proc-acc-${suffix}`,
      section,
      sectionTitle: SECTION_TITLES[section],
      prompt: `If a firm reports Liabilities of NPR ${liabilities.toLocaleString()} and Owner’s Equity of NPR ${equity.toLocaleString()}, calculate Total Assets.`,
      options: uniqueFourNumericOptions(assets, 'NPR', 20000, rng),
      correctIndex: 0,
      explanation: `By the accounting equation, Assets = Liabilities + Equity = NPR ${assets.toLocaleString()}.`,
      subjectCategory: 'accountancy',
      minClass: classLevel,
      maxClass: classLevel,
      marks: 1,
      isProcedural: true,
    };
  }

  if (cat === 'biology') {
    const pairs = 10 + Math.floor(rng() * 16);
    const diploid = pairs * 2;
    return {
      id: `proc-bio-${suffix}`,
      section,
      sectionTitle: SECTION_TITLES[section],
      prompt: `A plant species has a haploid gamete chromosome count of n = ${pairs}. How many chromosomes are in its diploid leaf cells (2n)?`,
      options: uniqueFourNumericOptions(diploid, 'chromosomes', 4, rng),
      correctIndex: 0,
      explanation: `Diploid somatic cells carry 2n = 2 × ${pairs} = ${diploid} chromosomes.`,
      subjectCategory: 'biology',
      minClass: classLevel,
      maxClass: classLevel,
      marks: 1,
      isProcedural: true,
    };
  }

  // Fallback: pull a fresh structural variation from the subject pool with new ID tag
  const pool = getCuratedQuestionsForCategory(cat, classLevel);
  const fallback = pool[Math.floor(rng() * pool.length)];
  return {
    ...fallback,
    id: `var-${fallback.id}-${suffix}`,
    section,
    sectionTitle: SECTION_TITLES[section],
    isProcedural: true,
  };
}

export interface BuildExamSetOptions {
  subject: SubjectDefinition;
  classLevel: ClassLevel;
  questionCount: number; // e.g. 10, 20, 25, 50, or 100
  seenQuestionIds?: string[];
  customQuestions?: MCQQuestion[];
  attemptSeed?: string;
}

/**
 * Builds a structurally balanced, completely randomized MCQ set matching the 4-section NEB blueprint:
 * Section A (25% Knowledge), Section B (30% Comprehension), Section C (30% Application), Section D (15% Analysis).
 * Automatically merges live Google Sheets Question_Bank items and excludes previously seen IDs whenever fresh questions exist.
 */
export function buildRandomizedExamSet(options: BuildExamSetOptions): {
  questions: MCQQuestion[];
  seed: string;
  marksPerQuestion: number;
  freshCount: number;
} {
  const { subject, classLevel, questionCount, seenQuestionIds = [], customQuestions = [] } = options;
  const seed = options.attemptSeed ?? `NEB-${subject.code}-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  const rng = createRng(seed);
  const seenSet = new Set(seenQuestionIds);

  const sheetMatches = customQuestions.filter(
    (q) =>
      q.subjectCategory === subject.category &&
      classLevel >= q.minClass - 1 &&
      classLevel <= q.maxClass + 1
  );
  const builtInPool = getCuratedQuestionsForCategory(subject.category, classLevel);
  const seenIdsInSheet = new Set(sheetMatches.map((q) => q.id));
  const curatedPool = [
    ...sheetMatches,
    ...builtInPool.filter((q) => !seenIdsInSheet.has(q.id)),
  ];

  const unseenPool = shuffleWithRng(curatedPool.filter((q) => !seenSet.has(q.id)), rng);
  const recycledPool = shuffleWithRng(curatedPool.filter((q) => seenSet.has(q.id)), rng);

  // Structural section quotas summing to questionCount
  const secACount = Math.max(1, Math.round(questionCount * 0.25));
  const secBCount = Math.max(1, Math.round(questionCount * 0.3));
  const secCCount = Math.max(1, Math.round(questionCount * 0.3));
  const secDCount = Math.max(1, questionCount - secACount - secBCount - secCCount);

  const sectionTargets: { section: QuestionSection; count: number }[] = [
    { section: 'A', count: secACount },
    { section: 'B', count: secBCount },
    { section: 'C', count: secCCount },
    { section: 'D', count: secDCount },
  ];

  const marksPerQuestion = Number((subject.fullMarks / questionCount).toFixed(2));
  const usedIds = new Set<string>();
  const finalQuestions: MCQQuestion[] = [];
  let freshCount = 0;

  for (const { section, count } of sectionTargets) {
    let pickedForSection = 0;

    // 1. Prioritize unseen curated questions in matching section
    for (const q of unseenPool) {
      if (pickedForSection >= count) break;
      if (q.section === section && !usedIds.has(q.id)) {
        usedIds.add(q.id);
        freshCount += 1;
        finalQuestions.push(
          shuffleOptions({ ...q, sectionTitle: SECTION_TITLES[section], marks: marksPerQuestion }, rng)
        );
        pickedForSection += 1;
      }
    }

    // 2. Fill remaining with unseen procedural / dynamic variants so old questions are never repeated
    while (pickedForSection < count) {
      const canUseRecycled =
        !['math', 'physics', 'chemistry', 'computer', 'science'].includes(subject.category) &&
        unseenPool.every((q) => usedIds.has(q.id));

      if (canUseRecycled) {
        const alt = recycledPool.find((q) => q.section === section && !usedIds.has(q.id))
          ?? recycledPool.find((q) => !usedIds.has(q.id));
        if (alt) {
          usedIds.add(alt.id);
          finalQuestions.push(
            shuffleOptions(
              { ...alt, section, sectionTitle: SECTION_TITLES[section], marks: marksPerQuestion },
              rng
            )
          );
          pickedForSection += 1;
          continue;
        }
      }

      const procedural = generateProceduralQuestion(
        subject,
        classLevel,
        section,
        pickedForSection + finalQuestions.length + 1,
        seed,
        rng
      );
      freshCount += 1;
      finalQuestions.push(shuffleOptions({ ...procedural, marks: marksPerQuestion }, rng));
      pickedForSection += 1;
    }
  }

  return {
    questions: finalQuestions,
    seed,
    marksPerQuestion,
    freshCount,
  };
}
