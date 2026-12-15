// เข้ารหัสลิงก์หลังบ้านด้วยรหัสผ่าน แล้วเขียน ADMIN_VAULT ลง config.js
// ใช้: node tools/encrypt-admin.js "<รหัสผ่านเข้าปุ่ม Admin>" "<ลิงก์หลังบ้านที่มี ?admin=...>"
// อย่าเก็บรหัสผ่านหรือลิงก์จริงไว้ในไฟล์ใดๆ ของ repo
const c=require('crypto'),fs=require('fs');
const [pw,url]=process.argv.slice(2);if(!pw||!url){console.error('ต้องระบุรหัสผ่านและลิงก์');process.exit(1)}
const iter=250000,salt=c.randomBytes(16),iv=c.randomBytes(12);
const key=c.pbkdf2Sync(pw,salt,iter,32,'sha256');
const ci=c.createCipheriv('aes-256-gcm',key,iv);
const enc=Buffer.concat([ci.update(url,'utf8'),ci.final(),ci.getAuthTag()]);
const b=x=>x.toString('base64');
const vault=`  ADMIN_VAULT: {iter:${iter},salt:"${b(salt)}",iv:"${b(iv)}",data:"${b(enc)}"},`;
let t=fs.readFileSync('config.js','utf8');
t=t.replace(/  \/\/ หลังบ้านผู้สนใจประกัน[^\n]*\n  LEADS_ADMIN_URL:[^\n]*\n/,'').replace(/  ADMIN_VAULT:[^\n]*\n/,'');
t=t.replace('  // เบอร์ Call Center','  // ลิงก์หลังบ้านผู้สนใจประกัน (เข้ารหัสด้วยรหัสผ่านปุ่ม Admin — สร้างใหม่ด้วย tools/encrypt-admin.js)\n'+vault+'\n  // เบอร์ Call Center');
fs.writeFileSync('config.js',t);console.log('เขียน ADMIN_VAULT แล้ว');
