import { ExamResultRecord, ScienceCertRecord } from '../types';
import { AuthExpiredError } from './googleAuth';

function utf8ToBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function encodeMimeHeader(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `=?UTF-8?B?${btoa(binary)}?=`;
}

async function sendHtmlEmail(
  token: string,
  to: string,
  subject: string,
  htmlBody: string
): Promise<void> {
  const rawMessage = [
    `To: ${to}`,
    `Subject: ${encodeMimeHeader(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    htmlBody,
  ].join('\r\n');

  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw: utf8ToBase64Url(rawMessage) }),
  });

  if (res.status === 401) throw new AuthExpiredError();
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gmail send failed (${res.status}): ${errText.slice(0, 180)}`);
  }
}

export async function sendExamScoreReportEmail(
  token: string,
  result: ExamResultRecord,
  unlockedNextClass: number | null,
  spreadsheetUrl?: string
): Promise<void> {
  const subject = `NEB Exam Report: Class ${result.classLevel} ${result.subjectName} — ${result.grade} (${result.percentage.toFixed(1)}%)`;
  const statusColor = result.status === 'PASSED' ? '#047857' : '#b91c1c';
  const unlockHtml = unlockedNextClass
    ? `<p style="margin:16px 0;padding:12px 16px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:6px;color:#065f46;"><strong>Class Progression Unlocked:</strong> Class ${unlockedNextClass} is now unlocked for ${escapeHtml(result.studentName)}.</p>`
    : '';

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#0f172a;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
    <div style="background:#0f172a;color:#ffffff;padding:24px;">
      <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.06em;color:#cbd5e1;">K12 TEST-KIT NEPAL · NEB ASSESSMENT REPORT</p>
      <h1 style="margin:0;font-size:22px;">Official Exam Result Slip</h1>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 16px;">Dear <strong>${escapeHtml(result.studentName)}</strong>,</p>
      <p style="margin:0 0 20px;color:#475569;">Here is the summary of your randomized NEB MCQ examination recorded in the Google Sheets database.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
        <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b;">Attempt ID</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:monospace;">${escapeHtml(result.attemptId)}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b;">Class &amp; Subject</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">Class ${result.classLevel} · ${escapeHtml(result.subjectName)}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b;">Marks Obtained</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:bold;">${result.marksObtained} / ${result.totalMarks}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b;">Percentage</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">${result.percentage.toFixed(1)}%</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b;">NEB Grade / GPA</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:bold;">${escapeHtml(result.grade)} (${result.gpa.toFixed(1)})</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;color:#64748b;">Outcome</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:bold;color:${statusColor};">${result.status}</td></tr>
        <tr><td style="padding:8px;color:#64748b;">Question Set Seed</td><td style="padding:8px;text-align:right;font-family:monospace;font-size:12px;">${escapeHtml(result.questionSetSeed)}</td></tr>
      </table>
      ${unlockHtml}
      ${spreadsheetUrl ? `<p style="margin:16px 0 0;font-size:12px;color:#64748b;">Record archived in <a href="${escapeHtml(spreadsheetUrl)}" style="color:#1e3a8a;">Google Sheets Database</a>.</p>` : ''}
    </div>
  </div>`;

  await sendHtmlEmail(token, result.email, subject, html);
}

export async function sendScienceCertificationEmail(
  token: string,
  cert: ScienceCertRecord,
  spreadsheetUrl?: string
): Promise<void> {
  const trackLabel = cert.trackChoice === 'math' ? 'Mathematics' : 'Biology';
  const subject = `Science Stream Certification (700 Marks) — ${cert.certificateId} · ${cert.status}`;

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;border:2px solid #991b1b;border-radius:8px;overflow:hidden;">
    <div style="background:#991b1b;color:#ffffff;padding:24px;text-align:center;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.12em;">K12 TEST-KIT NEPAL · CERTIFICATION BOARD</p>
      <h1 style="margin:0;font-size:24px;">Science Stream 700-Mark Examination Report</h1>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 12px;">Dear <strong>${escapeHtml(cert.studentName)}</strong> (${escapeHtml(cert.studentId)}),</p>
      <p style="margin:0 0 20px;color:#475569;">Your 7-paper Science Stream certification results have been recorded directly in Google Sheets.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
        <thead>
          <tr style="background:#f8fafc;">
            <th style="padding:8px;text-align:left;border-bottom:1px solid #cbd5e1;">Paper</th>
            <th style="padding:8px;text-align:right;border-bottom:1px solid #cbd5e1;">Marks (Out of 100)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">Paper I · Physics</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e2e8f0;">${cert.physics}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">Paper II · Chemistry</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e2e8f0;">${cert.chemistry}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">Paper III · ${trackLabel}</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e2e8f0;">${cert.mathOrBiology}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">Paper IV · Computer Science</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e2e8f0;">${cert.computer}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">Paper V · English</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e2e8f0;">${cert.english}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">Paper VI · Nepali</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e2e8f0;">${cert.nepali}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">Paper VII · GK &amp; History of Nepal</td><td style="padding:8px;text-align:right;border-bottom:1px solid #e2e8f0;">${cert.gkNepal}</td></tr>
          <tr style="background:#f8fafc;font-weight:bold;">
            <td style="padding:10px 8px;">Total Aggregate</td>
            <td style="padding:10px 8px;text-align:right;">${cert.totalMarks} / 700 (${cert.percentage.toFixed(1)}% · Grade ${escapeHtml(cert.grade)} · GPA ${cert.gpa.toFixed(1)})</td>
          </tr>
        </tbody>
      </table>
      <p style="margin:0;font-size:13px;color:#334155;">Certificate ID: <strong style="font-family:monospace;">${escapeHtml(cert.certificateId)}</strong> · Status: <strong>${cert.status}</strong></p>
      ${spreadsheetUrl ? `<p style="margin:12px 0 0;font-size:12px;color:#64748b;">Verified in <a href="${escapeHtml(spreadsheetUrl)}" style="color:#1e3a8a;">Google Sheets Certification Registry</a>.</p>` : ''}
    </div>
  </div>`;

  await sendHtmlEmail(token, cert.email, subject, html);
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
