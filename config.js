// ตั้งค่าเว็บ — แก้ไฟล์นี้ไฟล์เดียวเมื่อเปลี่ยนลิงก์
window.SITE_CONFIG = {
  // แอปสมัครตัวแทน (Google Apps Script)
  AGENT_APP_URL: "https://script.google.com/macros/s/AKfycbwWQb32QemG3bNZpsoP8zMl60cqxEh8ZrAq5UvrIXG1Pqex2iHTfpGipY2QeZbKYtlBSw/exec",
  // ถ้าอยากแก้แบบประกันใน Google Sheet: Publish to web เป็น CSV แล้วใส่ลิงก์ที่นี่ (เว้นว่าง = ใช้ data/plans.json)
  PLANS_CSV_URL: "",
  // ปลายทางรับฟอร์ม "สนใจแบบประกัน" (Apps Script web app ที่เขียนลง Sheet) เว้นว่าง = ยังไม่เปิดรับ
  LEAD_ENDPOINT: "https://script.google.com/macros/s/AKfycbxeVhlxvT0yd0BmOzLlztbwq1872aMt5otfDrv5he7CH-3sAjrMAmiJ6PwESlJHkSRKlA/exec",
  // หลังบ้านผู้สนใจประกัน (ตามที่เจ้าของสั่งให้ใช้ลิงก์นี้ — หน้ามีช่องรหัสของตัวเองอีกชั้น)
  LEADS_ADMIN_URL: "https://script.google.com/macros/s/AKfycbxeVhlxvT0yd0BmOzLlztbwq1872aMt5otfDrv5he7CH-3sAjrMAmiJ6PwESlJHkSRKlA/exec?admin=fxVhYZDVSWje525viJRxWMbQUe4v",
  // เบอร์ Call Center ของบริษัท (แสดงบนเว็บทางการ)
  COMPANY_HOTLINE: "1159"
};
