/**
 * รับฟอร์ม "สนใจแบบประกัน" จากเว็บ แล้วบันทึกลงแท็บ "leads" ของ Google Sheet
 * วิธีติดตั้งดูที่ apps-script/README.md
 */
const SHEET_NAME = 'leads';
const NOTIFY_EMAIL = ''; // ใส่อีเมลถ้าอยากให้แจ้งเตือนทุกครั้งที่มีคนส่งฟอร์ม (เว้นว่าง = ไม่ส่ง)
const HEADERS = ['เวลา', 'ชื่อ-นามสกุล', 'เบอร์โทร', 'ช่วงเวลาที่สะดวก', 'แบบประกันที่สนใจ', 'ข้อความ', 'ยินยอม PDPA', 'สถานะ'];

// กันค่าที่ขึ้นต้นด้วย = + - @ ถูกตีความเป็นสูตรใน Sheet
function clean_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // ช่องดักบอท (ในฟอร์มซ่อนไว้ ถ้ามีค่า = บอท)
    if (d.website) return out_({ ok: true });
    // ต้องมีชื่อ เบอร์ และติ๊กยินยอม PDPA
    const phone = clean_(d.phone, 20);
    if (!clean_(d.name, 100) || !/^[0-9 +\-]{9,20}$/.test(phone) || d.pdpa !== true) {
      return out_({ ok: false, error: 'invalid' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) sh = ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
    }
    const plans = Array.isArray(d.plans) ? d.plans.slice(0, 30).map(p => clean_(p, 80)).join(', ') : '';
    sh.appendRow([
      new Date(),
      clean_(d.name, 100),
      phone,
      clean_(d.time, 40),
      plans,
      clean_(d.note, 500),
      'ยินยอม',
      'ใหม่'
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'มีผู้สนใจประกันใหม่จากเว็บ', 'ดูรายละเอียดในแท็บ "' + SHEET_NAME + '" ของ Google Sheet');
    }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: 'server' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// เปิดลิงก์ในเบราว์เซอร์เพื่อเช็คว่า deploy แล้ว (ไม่เปิดเผยข้อมูลใดๆ)
function doGet() {
  return out_({ ok: true, service: 'leads' });
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
