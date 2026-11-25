/**
 * Admission Helpline - Google Drive Auto-Sync Web App
 * ---------------------------------------------------
 * Deployment Steps:
 * 1. Go to https://script.google.com/ and create a New Project.
 * 2. Paste this entire file into Code.gs.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Execute as: Me | Who has access: Anyone.
 * 5. Authorize Google Drive permissions and copy the Web App URL (/exec).
 * 6. Paste the URL inside Admission Helpline Admin (?site=admin -> Drive Sync).
 */

var ROOT_FOLDER_NAME = 'Admission Helpline Student Records';

function getOrCreateFolder_(parent, name) {
  var it = parent ? parent.getFoldersByName(name) : DriveApp.getFoldersByName(name);
  if (it.hasNext()) return it.next();
  return parent ? parent.createFolder(name) : DriveApp.createFolder(name);
}

function saveBase64Image_(folder, dataUrl, fileName) {
  if (!dataUrl || typeof dataUrl !== 'string' || dataUrl.indexOf('base64,') === -1) return null;
  var parts = dataUrl.split(',');
  var mimeMatch = parts[0].match(/data:([^;]+);/);
  var mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  var bytes = Utilities.base64Decode(parts[1]);
  var blob = Utilities.newBlob(bytes, mimeType, fileName);

  // Replace existing file with same name in student folder
  var existing = folder.getFilesByName(fileName);
  while (existing.hasNext()) {
    existing.next().setTrashed(true);
  }
  return folder.createFile(blob);
}

function saveJsonFile_(folder, fileName, data) {
  var existing = folder.getFilesByName(fileName);
  while (existing.hasNext()) {
    existing.next().setTrashed(true);
  }
  var jsonStr = JSON.stringify(data, null, 2);
  return folder.createFile(fileName, jsonStr, MimeType.PLAIN_TEXT);
}

function safeAccountKey_(rawId) {
  return String(rawId || 'default').trim().toLowerCase().replace(/[^a-z0-9_.@-]/g, '_');
}

function readJsonFile_(folder, fileName) {
  var it = folder.getFilesByName(fileName);
  if (!it.hasNext()) return null;
  var text = it.next().getBlob().getDataAsString('UTF-8');
  return JSON.parse(text);
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      service: 'Admission Helpline Drive Sync Webhook',
      timestamp: new Date().toISOString()
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var payload = JSON.parse(raw);
    var rootFolder = getOrCreateFolder_(null, ROOT_FOLDER_NAME);

    var type = payload.type || 'student_sync';
    if (type === 'student_login') {
      var accountsFolder = getOrCreateFolder_(rootFolder, '_Accounts');
      var acctFileName = safeAccountKey_(payload.accountId) + '.json';
      var savedAcct = readJsonFile_(accountsFolder, acctFileName);
      if (!savedAcct) {
        return ContentService.createTextOutput(
          JSON.stringify({ ok: false, found: false, reason: 'not_found' })
        ).setMimeType(ContentService.MimeType.JSON);
      }
      if (!payload.pinHash || savedAcct.pinHash !== payload.pinHash) {
        return ContentService.createTextOutput(
          JSON.stringify({ ok: false, found: true, reason: 'invalid_credentials' })
        ).setMimeType(ContentService.MimeType.JSON);
      }
      return ContentService.createTextOutput(
        JSON.stringify({
          ok: true,
          found: true,
          account: {
            id: savedAcct.accountId,
            identifier: savedAcct.identifier || savedAcct.accountId,
            displayName: savedAcct.displayName || '',
            pinHash: savedAcct.pinHash,
            syncedAt: savedAcct.syncedAt || '',
            studentProfile: savedAcct.studentProfile || {},
            myTracker: savedAcct.myTracker || {},
            customEvents: savedAcct.customEvents || [],
            studyLogs: savedAcct.studyLogs || []
          }
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (type === 'student_sync') {
      var student = payload.student || {};
      var safeRoll = (student.hscRoll || student.sscRoll || payload.recordId || 'no_roll').toString().replace(/[^a-zA-Z0-9_-]/g, '');
      var safeName = (student.nameEn || student.nameBn || payload.displayName || 'student').toString().trim().replace(/[^a-zA-Z0-9_\- ]/g, '').replace(/\s+/g, '_');
      var folderName = safeRoll + '_' + (safeName || 'candidate');

      var studentFolder = getOrCreateFolder_(rootFolder, folderName);
      saveJsonFile_(studentFolder, 'student_data.json', payload);
      saveBase64Image_(studentFolder, payload.photo300x300, 'photo_300x300.jpg');
      saveBase64Image_(studentFolder, payload.signature300x80, 'signature_300x80.jpg');

      if (payload.accountId && payload.pinHash) {
        var accFolder = getOrCreateFolder_(rootFolder, '_Accounts');
        var accountSnapshot = {
          accountId: safeAccountKey_(payload.accountId),
          identifier: payload.identifier || payload.accountId,
          displayName: payload.displayName || student.nameEn || student.nameBn || '',
          pinHash: payload.pinHash,
          syncedAt: payload.syncedAt || new Date().toISOString(),
          studentProfile: Object.assign({}, student, {
            photo300x300: payload.photo300x300 || '',
            signature300x80: payload.signature300x80 || ''
          }),
          myTracker: payload.myTracker || {},
          customEvents: payload.customEvents || [],
          studyLogs: payload.studyLogs || []
        };
        saveJsonFile_(accFolder, safeAccountKey_(payload.accountId) + '.json', accountSnapshot);
      }

      return ContentService.createTextOutput(
        JSON.stringify({
          ok: true,
          message: 'Student JSON, account backup, 300x300 Photo, and 300x80 Signature saved to Google Drive.',
          folderName: folderName,
          folderUrl: studentFolder.getUrl(),
          syncedAt: new Date().toISOString()
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var logsFolder = getOrCreateFolder_(rootFolder, '_Logs_' + type);
    var stamp = new Date().toISOString().replace(/[:.]/g, '-');
    saveJsonFile_(logsFolder, type + '_' + stamp + '.json', payload);

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        message: 'Log recorded in Google Drive.',
        syncedAt: new Date().toISOString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({
        ok: false,
        error: err && err.message ? err.message : String(err)
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
