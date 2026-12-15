// ตั้งค่าเว็บ — แก้ไฟล์นี้ไฟล์เดียวเมื่อเปลี่ยนลิงก์
window.SITE_CONFIG = {
  // แอปสมัครตัวแทน (Google Apps Script)
  AGENT_APP_URL: "https://script.google.com/macros/s/AKfycbwWQb32QemG3bNZpsoP8zMl60cqxEh8ZrAq5UvrIXG1Pqex2iHTfpGipY2QeZbKYtlBSw/exec",
  // ถ้าอยากแก้แบบประกันใน Google Sheet: Publish to web เป็น CSV แล้วใส่ลิงก์ที่นี่ (เว้นว่าง = ใช้ data/plans.json)
  PLANS_CSV_URL: "",
  // ปลายทางรับฟอร์ม "สนใจแบบประกัน" (Apps Script web app ที่เขียนลง Sheet) เว้นว่าง = ยังไม่เปิดรับ
  LEAD_ENDPOINT: "https://script.google.com/macros/s/AKfycbxeVhlxvT0yd0BmOzLlztbwq1872aMt5otfDrv5he7CH-3sAjrMAmiJ6PwESlJHkSRKlA/exec",
  // ลิงก์หลังบ้านผู้สนใจประกัน (เข้ารหัสด้วยรหัสผ่านปุ่ม Admin — สร้างใหม่ด้วย tools/encrypt-admin.js)
  // ลิงก์หลังบ้านผู้สนใจประกัน (เข้ารหัสด้วยรหัสผ่านปุ่ม Admin — สร้างใหม่ด้วย tools/encrypt-admin.js)
  ADMIN_VAULT: {iter:250000,salt:"M6fBzsVAMSR4JKxDxUmH7Q==",iv:"5rSHnkPCBxuwiihq",data:"+nTOS+0PeSL/eHu6NIc+zVGlOl+xf50eoEXCVEICAzTgzT+NmStTyAoglSW+MOMXAJ0lykUG5UNSGfbG6V+5ioXyEaDX2bBG8sX498AthGCQTdDRYrcYB+TBimqIYZneXGBQ5eIlITOmMViKMuKX/SLTzY4wT5hyDtpoF3sT/ICV2kOIpzbZSi2EwDOO1PbcHDADW04sEIXB54JpOXMRVCRMUhcS"},
  // เบอร์ Call Center ของบริษัท (แสดงบนเว็บทางการ)
  COMPANY_HOTLINE: "1159"
};
