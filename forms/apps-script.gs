/**
 * Running sheet for Alex Affas's website inquiries (AFFIRE + AZ Schools For Sale).
 *
 * Setup in Alex's own Google account (about 3 minutes):
 * 1. Make a blank Google Sheet, for example "Website inquiries".
 * 2. In the sheet: Extensions > Apps Script. Delete what is there, paste this whole file, click Save.
 * 3. Deploy > New deployment > gear icon > Web app.
 *    Execute as: Me.  Who has access: Anyone.  Click Deploy, then Authorize access and allow.
 *    (Google may say the app isn't verified: click Advanced, then Go to the project. It's his own script.)
 * 4. Copy the Web app URL (it ends in /exec). That is the SHEET_URL value for both sites.
 *
 * The header row writes itself on the first inquiry. Nothing is emailed from here; Web3Forms does the email.
 */
var HEADERS = ['Received', 'Site', 'Form', 'Name', 'First name', 'Last name', 'Email', 'Phone',
  'Company or school', 'Looking at it as', 'Topic', 'Message', 'Page'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = {};
    try { d = JSON.parse((e.postData && e.postData.contents) || '{}'); } catch (_) { d = e.parameter || {}; }
    var v = function (k) { return String(d[k] == null ? '' : d[k]).slice(0, 5000); };
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    sh.appendRow([
      new Date(),
      v('site'),
      v('form'),
      v('name'),
      v('first'),
      v('last'),
      v('email'),
      v('phone'),
      v('org') || v('company'),
      v('as'),
      v('topic'),
      v('msg') || v('message'),
      v('page')
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
