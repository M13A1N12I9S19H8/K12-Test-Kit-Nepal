import {
  ClassLevel,
  ExamResultRecord,
  GeneratedFormRecord,
  MCQQuestion,
  QuestionHistoryEntry,
  QuestionSection,
  ScienceCertRecord,
  ScienceTrackChoice,
  StudentRecord,
  SubjectDefinition,
} from '../types';
import { SECTION_TITLES } from '../data/questionBank';
import { AuthExpiredError } from './googleAuth';

export const DATABASE_TITLE = 'K12 Test-Kit Nepal — NEB Database';

export const SHEET_TABS = {
  STUDENTS: 'Students',
  EXAM_RESULTS: 'Exam_Results',
  SCIENCE_CERT: 'Science_Cert_700',
  QUESTION_HISTORY: 'Question_History',
  GENERATED_FORMS: 'Generated_Forms',
  QUESTION_BANK: 'Question_Bank',
} as const;

const HEADERS: Record<string, string[]> = {
  [SHEET_TABS.STUDENTS]: [
    'Student_ID',
    'Full_Name',
    'Email',
    'Phone',
    'School',
    'Province',
    'District',
    'Current_Class',
    'Unlocked_Up_To',
    'Stream',
    'Registered_At',
  ],
  [SHEET_TABS.EXAM_RESULTS]: [
    'Attempt_ID',
    'Timestamp',
    'Student_ID',
    'Student_Name',
    'Email',
    'Class',
    'Subject',
    'Subject_Type',
    'Total_Marks',
    'Marks_Obtained',
    'Percentage',
    'Grade',
    'GPA',
    'Status',
    'Question_Set_Seed',
    'Email_Sent',
  ],
  [SHEET_TABS.SCIENCE_CERT]: [
    'Certificate_ID',
    'Issued_At',
    'Student_ID',
    'Student_Name',
    'Email',
    'Track_Choice',
    'Physics_100',
    'Chemistry_100',
    'Math_Bio_100',
    'Computer_100',
    'English_100',
    'Nepali_100',
    'GK_Nepal_100',
    'Total_700',
    'Percentage',
    'GPA',
    'Grade',
    'Status',
    'Email_Sent',
  ],
  [SHEET_TABS.QUESTION_HISTORY]: [
    'Student_ID',
    'Subject_Key',
    'Seen_Question_IDs',
    'Last_Updated',
  ],
  [SHEET_TABS.GENERATED_FORMS]: [
    'Form_ID',
    'Title',
    'Class_Label',
    'Subject_Name',
    'Total_Marks',
    'Form_URL',
    'Responder_URL',
    'Created_At',
  ],
  [SHEET_TABS.QUESTION_BANK]: [
    'Question_ID',
    'Subject_Category',
    'Section',
    'Min_Class',
    'Max_Class',
    'Prompt',
    'Option_A',
    'Option_B',
    'Option_C',
    'Option_D',
    'Correct_Index',
    'Explanation',
  ],
};

async function apiFetch<T>(url: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (res.status === 401) {
    throw new AuthExpiredError();
  }

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    let msg = `Google API error (${res.status})`;
    try {
      const parsed = JSON.parse(body);
      if (parsed?.error?.message) msg = parsed.error.message;
    } catch {
      if (body) msg = body.slice(0, 200);
    }
    throw new Error(msg);
  }

  return res.json() as Promise<T>;
}

export interface DriveSpreadsheetFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export async function listAppSpreadsheets(token: string): Promise<DriveSpreadsheetFile[]> {
  const q = encodeURIComponent(
    "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false"
  );
  const fields = encodeURIComponent('files(id,name,modifiedTime,webViewLink)');
  const data = await apiFetch<{ files?: DriveSpreadsheetFile[] }>(
    `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=20`,
    token
  );
  return data.files ?? [];
}

export async function getSpreadsheetMeta(
  token: string,
  spreadsheetId: string
): Promise<{
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  sheetTitles: string[];
}> {
  const safeId = encodeURIComponent(spreadsheetId.trim());
  const data = await apiFetch<{
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties: { title: string };
    sheets: Array<{ properties: { title: string } }>;
  }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties.title`,
    token
  );

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties.title,
    spreadsheetUrl: data.spreadsheetUrl,
    sheetTitles: data.sheets.map((s) => s.properties.title),
  };
}

export async function createDatabaseSpreadsheet(token: string): Promise<{
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
}> {
  const sheetsPayload = Object.values(SHEET_TABS).map((tabName, idx) => ({
    properties: {
      sheetId: idx + 1,
      title: tabName,
      gridProperties: { frozenRowCount: 1 },
    },
  }));

  const created = await apiFetch<{
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties: { title: string };
  }>('https://sheets.googleapis.com/v4/spreadsheets', token, {
    method: 'POST',
    body: JSON.stringify({
      properties: { title: DATABASE_TITLE },
      sheets: sheetsPayload,
    }),
  });

  const safeId = encodeURIComponent(created.spreadsheetId);

  // Seed header rows across all 5 tabs in one batchUpdate
  const valueData = Object.entries(HEADERS).map(([tabName, cols]) => ({
    range: `'${tabName}'!A1:${String.fromCharCode(64 + cols.length)}1`,
    values: [cols],
  }));

  await apiFetch(`https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values:batchUpdate`, token, {
    method: 'POST',
    body: JSON.stringify({
      valueInputOption: 'USER_ENTERED',
      data: valueData,
    }),
  });

  // Format header rows cleanly (subtle slate background + bold)
  const formatRequests = Object.values(SHEET_TABS).map((_, idx) => ({
    repeatCell: {
      range: {
        sheetId: idx + 1,
        startRowIndex: 0,
        endRowIndex: 1,
        startColumnIndex: 0,
        endColumnIndex: 19,
      },
      cell: {
        userEnteredFormat: {
          backgroundColor: { red: 0.06, green: 0.09, blue: 0.16 },
          textFormat: {
            foregroundColor: { red: 1, green: 1, blue: 1 },
            bold: true,
          },
        },
      },
      fields: 'userEnteredFormat(backgroundColor,textFormat)',
    },
  }));

  await apiFetch(`https://sheets.googleapis.com/v4/spreadsheets/${safeId}:batchUpdate`, token, {
    method: 'POST',
    body: JSON.stringify({ requests: formatRequests }),
  });

  return {
    spreadsheetId: created.spreadsheetId,
    title: created.properties.title,
    spreadsheetUrl: created.spreadsheetUrl,
  };
}

export async function ensureDatabaseTabs(token: string, spreadsheetId: string): Promise<string[]> {
  const meta = await getSpreadsheetMeta(token, spreadsheetId);
  const existing = new Set(meta.sheetTitles);
  const missing = Object.values(SHEET_TABS).filter((name) => !existing.has(name));

  if (missing.length > 0) {
    const safeId = encodeURIComponent(spreadsheetId);
    await apiFetch(`https://sheets.googleapis.com/v4/spreadsheets/${safeId}:batchUpdate`, token, {
      method: 'POST',
      body: JSON.stringify({
        requests: missing.map((title) => ({
          addSheet: {
            properties: {
              title,
              gridProperties: { frozenRowCount: 1 },
            },
          },
        })),
      }),
    });

    await apiFetch(`https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values:batchUpdate`, token, {
      method: 'POST',
      body: JSON.stringify({
        valueInputOption: 'USER_ENTERED',
        data: missing.map((tabName) => ({
          range: `'${tabName}'!A1:${String.fromCharCode(64 + HEADERS[tabName].length)}1`,
          values: [HEADERS[tabName]],
        })),
      }),
    });
  }

  return [...meta.sheetTitles, ...missing];
}

export interface DatabaseSnapshot {
  students: StudentRecord[];
  results: ExamResultRecord[];
  certifications: ScienceCertRecord[];
  questionHistory: QuestionHistoryEntry[];
  generatedForms: GeneratedFormRecord[];
  customQuestions: MCQQuestion[];
  spreadsheetUrl: string;
  spreadsheetTitle: string;
}

export async function loadDatabaseSnapshot(
  token: string,
  spreadsheetId: string
): Promise<DatabaseSnapshot> {
  const meta = await getSpreadsheetMeta(token, spreadsheetId);
  await ensureDatabaseTabs(token, spreadsheetId);

  const safeId = encodeURIComponent(spreadsheetId);
  const ranges = Object.values(SHEET_TABS)
    .map((tab) => `ranges=${encodeURIComponent(`'${tab}'!A1:S1000`)}`)
    .join('&');

  const batch = await apiFetch<{
    valueRanges: Array<{ range: string; values?: string[][] }>;
  }>(`https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values:batchGet?${ranges}`, token);

  const getRows = (idx: number): string[][] => {
    const rows = batch.valueRanges[idx]?.values ?? [];
    return rows.slice(1); // skip header
  };

  const students: StudentRecord[] = getRows(0)
    .filter((r) => r[0])
    .map((r, i) => ({
      studentId: r[0] ?? '',
      fullName: r[1] ?? '',
      email: r[2] ?? '',
      phone: r[3] ?? '',
      school: r[4] ?? '',
      province: r[5] ?? 'Bagmati Province',
      district: r[6] ?? 'Kathmandu',
      currentClass: (Math.min(12, Math.max(1, Number(r[7]) || 8)) as ClassLevel),
      unlockedUpTo: (Math.min(12, Math.max(1, Number(r[8]) || 8)) as ClassLevel),
      stream: (['General', 'Science', 'Management', 'Humanities'].includes(r[9])
        ? r[9]
        : 'General') as StudentRecord['stream'],
      registeredAt: r[10] ?? '',
      rowIndex: i + 2,
    }));

  const results: ExamResultRecord[] = getRows(1)
    .filter((r) => r[0])
    .map((r, i) => ({
      attemptId: r[0] ?? '',
      timestamp: r[1] ?? '',
      studentId: r[2] ?? '',
      studentName: r[3] ?? '',
      email: r[4] ?? '',
      classLevel: (Math.min(12, Math.max(1, Number(r[5]) || 8)) as ClassLevel),
      subjectName: r[6] ?? '',
      subjectType: r[7] === 'minor' ? 'minor' : 'major',
      totalMarks: Number(r[8]) || 100,
      marksObtained: Number(r[9]) || 0,
      percentage: Number(r[10]) || 0,
      grade: r[11] ?? 'NG',
      gpa: Number(r[12]) || 0,
      status: r[13] === 'PASSED' ? 'PASSED' : 'FAILED',
      questionSetSeed: r[14] ?? '',
      emailSent: r[15] === 'YES' ? 'YES' : 'NO',
      rowIndex: i + 2,
    }));

  const certifications: ScienceCertRecord[] = getRows(2)
    .filter((r) => r[0])
    .map((r, i) => ({
      certificateId: r[0] ?? '',
      issuedAt: r[1] ?? '',
      studentId: r[2] ?? '',
      studentName: r[3] ?? '',
      email: r[4] ?? '',
      trackChoice: (r[5] === 'biology' ? 'biology' : 'math') as ScienceTrackChoice,
      physics: Number(r[6]) || 0,
      chemistry: Number(r[7]) || 0,
      mathOrBiology: Number(r[8]) || 0,
      computer: Number(r[9]) || 0,
      english: Number(r[10]) || 0,
      nepali: Number(r[11]) || 0,
      gkNepal: Number(r[12]) || 0,
      totalMarks: Number(r[13]) || 0,
      percentage: Number(r[14]) || 0,
      gpa: Number(r[15]) || 0,
      grade: r[16] ?? 'NG',
      status: r[17] === 'CERTIFIED' ? 'CERTIFIED' : 'NOT CERTIFIED',
      emailSent: r[18] === 'YES' ? 'YES' : 'NO',
      rowIndex: i + 2,
    }));

  const questionHistory: QuestionHistoryEntry[] = getRows(3)
    .filter((r) => r[0] && r[1])
    .map((r, i) => ({
      studentId: r[0],
      subjectKey: r[1],
      seenIds: r[2] ? r[2].split(',').map((s) => s.trim()).filter(Boolean) : [],
      lastUpdated: r[3] ?? '',
      rowIndex: i + 2,
    }));

  const generatedForms: GeneratedFormRecord[] = getRows(4)
    .filter((r) => r[0])
    .map((r) => ({
      formId: r[0] ?? '',
      title: r[1] ?? '',
      classLabel: r[2] ?? '',
      subjectName: r[3] ?? '',
      totalMarks: Number(r[4]) || 100,
      formUrl: r[5] ?? '',
      responderUrl: r[6] ?? '',
      createdAt: r[7] ?? '',
    }));

  const customQuestions: MCQQuestion[] = getRows(5)
    .filter((r) => r[0] && r[5])
    .map((r) => {
      const sec = (['A', 'B', 'C', 'D'].includes(r[2]) ? r[2] : 'A') as QuestionSection;
      const correctIdx = Math.min(3, Math.max(0, Number(r[10]) || 0));
      return {
        id: r[0],
        subjectCategory: (r[1] || 'science') as SubjectDefinition['category'],
        section: sec,
        sectionTitle: SECTION_TITLES[sec],
        minClass: Math.min(12, Math.max(1, Number(r[3]) || 1)) as ClassLevel,
        maxClass: Math.min(12, Math.max(1, Number(r[4]) || 12)) as ClassLevel,
        prompt: r[5] ?? '',
        options: [r[6] ?? 'Option A', r[7] ?? 'Option B', r[8] ?? 'Option C', r[9] ?? 'Option D'],
        correctIndex: correctIdx,
        explanation: r[11] ?? '',
        marks: 1,
      };
    });

  return {
    students,
    results: results.reverse(),
    certifications: certifications.reverse(),
    questionHistory,
    generatedForms: generatedForms.reverse(),
    customQuestions,
    spreadsheetUrl: meta.spreadsheetUrl,
    spreadsheetTitle: meta.title,
  };
}

async function appendRow(
  token: string,
  spreadsheetId: string,
  tabName: string,
  values: Array<string | number>
) {
  const safeId = encodeURIComponent(spreadsheetId);
  const range = encodeURIComponent(`'${tabName}'!A1`);
  await apiFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({ values: [values] }),
    }
  );
}

async function updateCell(
  token: string,
  spreadsheetId: string,
  tabName: string,
  a1Range: string,
  values: Array<Array<string | number>>
) {
  const safeId = encodeURIComponent(spreadsheetId);
  const range = encodeURIComponent(`'${tabName}'!${a1Range}`);
  await apiFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${range}?valueInputOption=USER_ENTERED`,
    token,
    {
      method: 'PUT',
      body: JSON.stringify({ values }),
    }
  );
}

export async function addStudentRow(
  token: string,
  spreadsheetId: string,
  student: StudentRecord
) {
  await appendRow(token, spreadsheetId, SHEET_TABS.STUDENTS, [
    student.studentId,
    student.fullName,
    student.email,
    student.phone,
    student.school,
    student.province,
    student.district,
    student.currentClass,
    student.unlockedUpTo,
    student.stream,
    student.registeredAt,
  ]);
}

export async function updateStudentUnlockedClass(
  token: string,
  spreadsheetId: string,
  rowIndex: number,
  currentClass: ClassLevel,
  unlockedUpTo: ClassLevel
) {
  await updateCell(
    token,
    spreadsheetId,
    SHEET_TABS.STUDENTS,
    `H${rowIndex}:I${rowIndex}`,
    [[currentClass, unlockedUpTo]]
  );
}

export async function appendExamResultRow(
  token: string,
  spreadsheetId: string,
  result: ExamResultRecord
) {
  await appendRow(token, spreadsheetId, SHEET_TABS.EXAM_RESULTS, [
    result.attemptId,
    result.timestamp,
    result.studentId,
    result.studentName,
    result.email,
    result.classLevel,
    result.subjectName,
    result.subjectType,
    result.totalMarks,
    result.marksObtained,
    result.percentage,
    result.grade,
    result.gpa,
    result.status,
    result.questionSetSeed,
    result.emailSent,
  ]);
}

export async function markResultEmailSent(
  token: string,
  spreadsheetId: string,
  rowIndex: number
) {
  await updateCell(
    token,
    spreadsheetId,
    SHEET_TABS.EXAM_RESULTS,
    `P${rowIndex}`,
    [['YES']]
  );
}

export async function appendScienceCertRow(
  token: string,
  spreadsheetId: string,
  cert: ScienceCertRecord
) {
  await appendRow(token, spreadsheetId, SHEET_TABS.SCIENCE_CERT, [
    cert.certificateId,
    cert.issuedAt,
    cert.studentId,
    cert.studentName,
    cert.email,
    cert.trackChoice,
    cert.physics,
    cert.chemistry,
    cert.mathOrBiology,
    cert.computer,
    cert.english,
    cert.nepali,
    cert.gkNepal,
    cert.totalMarks,
    cert.percentage,
    cert.gpa,
    cert.grade,
    cert.status,
    cert.emailSent,
  ]);
}

export async function markCertEmailSent(
  token: string,
  spreadsheetId: string,
  rowIndex: number
) {
  await updateCell(
    token,
    spreadsheetId,
    SHEET_TABS.SCIENCE_CERT,
    `S${rowIndex}`,
    [['YES']]
  );
}

export async function upsertQuestionHistory(
  token: string,
  spreadsheetId: string,
  existing: QuestionHistoryEntry | undefined,
  studentId: string,
  subjectKey: string,
  newIds: string[]
) {
  const merged = Array.from(new Set([...(existing?.seenIds ?? []), ...newIds])).slice(-400);
  const now = new Date().toISOString();
  if (existing?.rowIndex) {
    await updateCell(
      token,
      spreadsheetId,
      SHEET_TABS.QUESTION_HISTORY,
      `C${existing.rowIndex}:D${existing.rowIndex}`,
      [[merged.join(','), now]]
    );
  } else {
    await appendRow(token, spreadsheetId, SHEET_TABS.QUESTION_HISTORY, [
      studentId,
      subjectKey,
      merged.join(','),
      now,
    ]);
  }
}

export async function appendGeneratedFormRow(
  token: string,
  spreadsheetId: string,
  record: GeneratedFormRecord
) {
  await appendRow(token, spreadsheetId, SHEET_TABS.GENERATED_FORMS, [
    record.formId,
    record.title,
    record.classLabel,
    record.subjectName,
    record.totalMarks,
    record.formUrl,
    record.responderUrl,
    record.createdAt,
  ]);
}

export async function appendCustomQuestionRow(
  token: string,
  spreadsheetId: string,
  q: MCQQuestion
) {
  await appendRow(token, spreadsheetId, SHEET_TABS.QUESTION_BANK, [
    q.id,
    q.subjectCategory,
    q.section,
    q.minClass,
    q.maxClass,
    q.prompt,
    q.options[0],
    q.options[1],
    q.options[2],
    q.options[3],
    q.correctIndex,
    q.explanation,
  ]);
}

export async function bulkAppendQuestionsToSheet(
  token: string,
  spreadsheetId: string,
  questions: MCQQuestion[]
) {
  if (questions.length === 0) return;
  const safeId = encodeURIComponent(spreadsheetId);
  const range = encodeURIComponent(`'${SHEET_TABS.QUESTION_BANK}'!A1`);
  const values = questions.map((q) => [
    q.id,
    q.subjectCategory,
    q.section,
    q.minClass,
    q.maxClass,
    q.prompt,
    q.options[0],
    q.options[1],
    q.options[2],
    q.options[3],
    q.correctIndex,
    q.explanation,
  ]);
  await apiFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({ values }),
    }
  );
}
