const SHEET_ID = '1M7F5tG2V6fGlg-EOxpPaD2x2F32Q6Pvp9FSXB3im7JE';
const NOTIFY_EMAIL = 'btechdynamics@gmail.com';

function doPost(e) {
  const data = JSON.parse(e.postData.contents || '{}');
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  sheet.appendRow([
    new Date(),
    data.name || '',
    data.contact || '',
    data.link || '',
    data.message || '',
    data.route || '',
    'New'
  ]);
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'New BALOTECH website lead: ' + (data.name || 'Unknown'),
    body: [
      'Name: ' + (data.name || ''),
      'Email or WhatsApp: ' + (data.contact || ''),
      'Link: ' + (data.link || ''),
      'Preferred route: ' + (data.route || ''),
      '',
      data.message || ''
    ].join('\n')
  });
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
