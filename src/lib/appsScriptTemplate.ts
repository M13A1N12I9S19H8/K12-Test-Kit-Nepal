/**
 * Generates a ready-to-paste Google Apps Script bound to the user's connected
 * K12 Test-Kit Nepal Google Spreadsheet so standalone Google Form submissions
 * automatically grade, append records, and email score/certificate reports.
 */
export function buildAppsScriptTemplate(spreadsheetId: string): string {
  const safeSheetId = spreadsheetId || 'YOUR_SPREADSHEET_ID_HERE';
  return `/**
 * K12 Test-Kit Nepal — Automated Email Report & Certificate Script
 * Paste into Extensions > Apps Script inside your Google Sheet,
 * then add an Installable Trigger: onFormSubmit -> From spreadsheet -> On form submit.
 */
const SPREADSHEET_ID = '${safeSheetId}';

function sendLatestExamReportEmail() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName('Exam_Results');
  if (!sheet) throw new Error('Exam_Results tab not found.');

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  const row = sheet.getRange(lastRow, 1, 1, 16).getValues()[0];
  const [
    attemptId, timestamp, studentId, studentName, email,
    classLevel, subject, subjectType, totalMarks, marksObtained,
    percentage, grade, gpa, status, seed, emailSent
  ] = row;

  if (!email || String(emailSent).toUpperCase() === 'YES') return;

  const html = \`
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
      <div style="background:#0f172a;color:#fff;padding:20px;">
        <p style="margin:0;font-size:11px;letter-spacing:0.08em;color:#cbd5e1;">K12 TEST-KIT NEPAL · AUTOMATED REPORT</p>
        <h2 style="margin:4px 0 0;">Class \${classLevel} — \${subject}</h2>
      </div>
      <div style="padding:20px;color:#0f172a;">
        <p>Dear <strong>\${studentName}</strong> (\${studentId}),</p>
        <p>Your examination score has been recorded in Google Sheets:</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0;">
          <tr><td style="padding:6px;border-bottom:1px solid #e2e8f0;">Attempt ID</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;">\${attemptId}</td></tr>
          <tr><td style="padding:6px;border-bottom:1px solid #e2e8f0;">Marks Obtained</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;"><strong>\${marksObtained} / \${totalMarks}</strong></td></tr>
          <tr><td style="padding:6px;border-bottom:1px solid #e2e8f0;">Percentage</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;">\${percentage}%</td></tr>
          <tr><td style="padding:6px;border-bottom:1px solid #e2e8f0;">NEB Grade / GPA</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;">\${grade} (\${gpa})</td></tr>
          <tr><td style="padding:6px;">Outcome</td><td style="padding:6px;text-align:right;"><strong>\${status}</strong></td></tr>
        </table>
        <p style="font-size:12px;color:#64748b;">Question Set Seed: \${seed}</p>
      </div>
    </div>\`;

  MailApp.sendEmail({
    to: String(email),
    subject: \`NEB Exam Report: Class \${classLevel} \${subject} (\${grade})\`,
    htmlBody: html
  });

  sheet.getRange(lastRow, 16).setValue('YES');
}

function sendPendingScienceCertificates() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName('Science_Cert_700');
  if (!sheet) throw new Error('Science_Cert_700 tab not found.');

  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const [
      certId, issuedAt, studentId, studentName, email, track,
      phy, chm, mthBio, cmp, eng, nep, gk, total, pct, gpa, grade, status, emailSent
    ] = row;

    if (!email || String(emailSent).toUpperCase() === 'YES') continue;

    const html = \`
      <div style="font-family:Georgia,serif;max-width:640px;margin:0 auto;border:2px solid #991b1b;padding:28px;text-align:center;">
        <p style="font-size:11px;letter-spacing:0.15em;color:#991b1b;margin:0;">K12 TEST-KIT NEPAL · CERTIFICATION BOARD</p>
        <h1 style="margin:12px 0;color:#0f172a;">Science Stream Certificate</h1>
        <p>Awarded to <strong>\${studentName}</strong> (\${studentId})</p>
        <p>Aggregate Score: <strong>\${total} / 700 (\${pct}% · Grade \${grade} · GPA \${gpa})</strong></p>
        <p style="font-size:13px;color:#475569;">
          Physics: \${phy} · Chemistry: \${chm} · \${track === 'biology' ? 'Biology' : 'Math'}: \${mthBio} ·
          Computer: \${cmp} · English: \${eng} · Nepali: \${nep} · GK Nepal: \${gk}
        </p>
        <p style="font-size:12px;color:#64748b;margin-top:20px;">Certificate ID: \${certId} · Issued: \${issuedAt} · Status: \${status}</p>
      </div>\`;

    MailApp.sendEmail({
      to: String(email),
      subject: \`Science Stream 700-Mark Certificate — \${certId}\`,
      htmlBody: html
    });

    sheet.getRange(i + 1, 19).setValue('YES');
  }
}

function onFormSubmit() {
  sendLatestExamReportEmail();
  sendPendingScienceCertificates();
}
`;
}

export function exportRowsToCsv(filename: string, headers: string[], rows: Array<Array<string | number>>) {
  const escape = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
