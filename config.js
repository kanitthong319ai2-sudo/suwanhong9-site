// ตั้งค่าเว็บ — แก้ไฟล์นี้ไฟล์เดียวเมื่อเปลี่ยนลิงก์
window.SITE_CONFIG = {
  // แอปสมัครตัวแทน (Google Apps Script)
  AGENT_APP_URL: "https://script.google.com/macros/s/AKfycbwWQb32QemG3bNZpsoP8zMl60cqxEh8ZrAq5UvrIXG1Pqex2iHTfpGipY2QeZbKYtlBSw/exec",
  // ถ้าอยากแก้แบบประกันใน Google Sheet: Publish to web เป็น CSV แล้วใส่ลิงก์ที่นี่ (เว้นว่าง = ใช้ data/plans.json)
  PLANS_CSV_URL: "",
  // ปลายทางรับฟอร์ม "สนใจแบบประกัน" (Apps Script web app ที่เขียนลง Sheet) เว้นว่าง = ยังไม่เปิดรับ
  LEAD_ENDPOINT: "https://script.google.com/macros/s/AKfycbxeVhlxvT0yd0BmOzLlztbwq1872aMt5otfDrv5he7CH-3sAjrMAmiJ6PwESlJHkSRKlA/exec",
  // ลิงก์หลังบ้านผู้สนใจประกัน (เข้ารหัสด้วยรหัสผ่านปุ่ม Admin — สร้างใหม่ด้วย tools/encrypt-admin.js)
  ADMIN_VAULT: {iter:250000,salt:"1uGwo3jHIps8Ik9JpiiYRQ==",iv:"bjV1S5VnhpnSm4Zm",data:"FYVBmXksMoewt8ZeVjXUEPM19FxtMQ49jE3S2sohizeEx2DZlRHIGZrGauyhqRlDEcJki0aj2GxCkOCXR5eVSkcazVXi409/vL9w2y++z+H8LVR+6xuPq03WkPrAVv7LJ1uwOnnza+Qd6s/f5R7n8D1T1KCDbGoxoKPNc8rmQFiAY8H4rFa7OYYaX1UCNC2iajubxMnjPTaEpSyXHRkyESployVU"},
  // เบอร์ Call Center ของบริษัท (แสดงบนเว็บทางการ)
  COMPANY_HOTLINE: "1159"
};
