import { MCQQuestion } from '../types';
import { AuthExpiredError } from './googleAuth';

export interface CreatedGoogleFormResult {
  formId: string;
  title: string;
  editUrl: string;
  responderUrl: string;
}

export async function createGoogleFormQuiz(
  token: string,
  options: {
    title: string;
    description: string;
    questions: MCQQuestion[];
    pointsPerQuestion: number;
  }
): Promise<CreatedGoogleFormResult> {
  // 1. Create empty form
  const createRes = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title: options.title,
        documentTitle: options.title,
      },
    }),
  });

  if (createRes.status === 401) throw new AuthExpiredError();
  if (!createRes.ok) {
    const errText = await createRes.text().catch(() => '');
    throw new Error(`Could not create Google Form (${createRes.status}): ${errText.slice(0, 180)}`);
  }

  const form = (await createRes.json()) as {
    formId: string;
    responderUri?: string;
  };

  const safeFormId = encodeURIComponent(form.formId.trim());

  // 2. Enable quiz mode, add description, student identification fields, and MCQ items
  const requests: Record<string, unknown>[] = [
    {
      updateSettings: {
        settings: {
          quizSettings: { isQuiz: true },
        },
        updateMask: 'quizSettings.isQuiz',
      },
    },
    {
      updateFormInfo: {
        info: {
          description: options.description,
        },
        updateMask: 'description',
      },
    },
    {
      createItem: {
        item: {
          title: 'Student Full Name',
          questionItem: {
            question: {
              required: true,
              textQuestion: { paragraph: false },
            },
          },
        },
        location: { index: 0 },
      },
    },
    {
      createItem: {
        item: {
          title: 'Student Email Address (for score report)',
          questionItem: {
            question: {
              required: true,
              textQuestion: { paragraph: false },
            },
          },
        },
        location: { index: 1 },
      },
    },
    {
      createItem: {
        item: {
          title: 'School Name & District',
          questionItem: {
            question: {
              required: true,
              textQuestion: { paragraph: false },
            },
          },
        },
        location: { index: 2 },
      },
    },
  ];

  // Google Forms API accepts integer pointValue >= 1
  const intPoints = Math.max(1, Math.round(options.pointsPerQuestion));

  options.questions.forEach((q, idx) => {
    const uniqueOpts: string[] = [];
    const seen = new Set<string>();
    q.options.forEach((raw) => {
      const cleaned = raw.trim() || `Option ${uniqueOpts.length + 1}`;
      let val = cleaned;
      let counter = 2;
      while (seen.has(val)) {
        val = `${cleaned} (${counter++})`;
      }
      seen.add(val);
      uniqueOpts.push(val);
    });

    const correctValue = uniqueOpts[q.correctIndex] ?? uniqueOpts[0];

    requests.push({
      createItem: {
        item: {
          title: `[${q.section}] ${q.prompt}`,
          questionItem: {
            question: {
              required: true,
              grading: {
                pointValue: intPoints,
                correctAnswers: {
                  answers: [{ value: correctValue }],
                },
              },
              choiceQuestion: {
                type: 'RADIO',
                options: uniqueOpts.map((value) => ({ value })),
                shuffle: false, // already shuffled by our deterministic seed
              },
            },
          },
        },
        location: { index: idx + 3 },
      },
    });
  });

  const batchRes = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (batchRes.status === 401) throw new AuthExpiredError();
  if (!batchRes.ok) {
    const errText = await batchRes.text().catch(() => '');
    throw new Error(`Form created, but adding questions failed (${batchRes.status}): ${errText.slice(0, 180)}`);
  }

  return {
    formId: form.formId,
    title: options.title,
    editUrl: `https://docs.google.com/forms/d/${safeFormId}/edit`,
    responderUrl:
      form.responderUri ?? `https://docs.google.com/forms/d/${safeFormId}/viewform`,
  };
}
