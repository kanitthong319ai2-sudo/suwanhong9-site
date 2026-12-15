const C = window.SITE_CONFIG;
const $ = s => document.querySelector(s);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chosen = new Set();
let plans = [], cat = 'ทั้งหมด', query = '';

const svg = p => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICONS = {
  'สุขภาพ': svg('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
  'โรคร้ายแรง': svg('<path d="M12 3 4 6v6c0 4.5 3.2 7.7 8 9 4.8-1.3 8-4.5 8-9V6l-8-3z"/><path d="M12 9v6M9 12h6"/>'),
  'ตลอดชีพ': svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  'สะสมทรัพย์': svg('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>'),
  'ควบการลงทุน': svg('<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
  'บำนาญ': svg('<path d="M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.100-5 3 2.200 2.800 5 3.500 5 1.600 5 3.500-2.200 3-5 3-5-1.100-5-3"/>'),
  'อุบัติเหตุ': svg('<path d="M12 2 3 20h18L12 2z"/><path d="M12 9v5M12 17.500v.01"/>'),
  _: svg('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12h8"/>')
};
const icon = c => ICONS[c] || ICONS._;
const ACCENT = {'สุขภาพ':'#2ee6a6','โรคร้ายแรง':'#ff5fa2','ตลอดชีพ':'#4aa8ff','สะสมทรัพย์':'#ffc531','ควบการลงทุน':'#b58cff','บำนาญ':'#ff9b45','อุบัติเหตุ':'#ff6b6b'};
const accent = c => ACCENT[c] || '#4aa8ff';
const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>';
const CONTACT_ICONS = {
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2z"/>'),
  line: svg('<path d="M21 11.500a8.400 8.400 0 0 1-9 8.400 8.500 8.500 0 0 1-3.700-.8L3 21l1.900-5.300A8.400 8.400 0 1 1 21 11.500z"/>'),
  facebook: svg('<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'),
  address: svg('<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
  hours: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')
};

function csv(text){
  const rows=[];let r=[],f='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){ if(c=='"'&&text[i+1]=='"'){f+='"';i++} else if(c=='"') q=false; else f+=c }
    else if(c=='"') q=true; else if(c==','){r.push(f);f=''}
    else if(c=='\n'){r.push(f);rows.push(r);r=[];f=''} else if(c!='\r') f+=c }
  if(f||r.length){r.push(f);rows.push(r)}
  const h=rows.shift().map(x=>x.trim());
  return rows.filter(x=>x.some(Boolean)).map(x=>Object.fromEntries(h.map((k,i)=>[k,(x[i]||'').trim()])));
}
async function loadPlans(){
  if(C.PLANS_CSV_URL){
    try{ const t=await (await fetch(C.PLANS_CSV_URL)).text();
      return csv(t).filter(p=>String(p.show).toUpperCase()!=='FALSE'); }catch(e){console.warn('โหลด Sheet ไม่ได้ ใช้ plans.json แทน')}
  }
  return (await (await fetch('data/plans.json')).json()).filter(p=>p.show!==false);
}

function renderPlans(){
  const cats=['ทั้งหมด',...new Set(plans.map(p=>p.category))];
  $('#filters').innerHTML=cats.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  const q=query.trim().toLowerCase();
  const list=plans.filter(p=>(cat==='ทั้งหมด'||p.category===cat)&&(!q||(p.name+' '+p.highlight+' '+p.category).toLowerCase().includes(q)));
  $('#empty').hidden=list.length>0;
  $('#grid').innerHTML=list.map(p=>`
   <article class="card ${chosen.has(p.name)?'sel':''}" style="--a:${accent(p.category)}">
     <div class="top"><span class="ico">${icon(p.category)}</span><span class="tag">${esc(p.category)}</span></div>
     <h3>${esc(p.name)}</h3>
     <p>${esc(p.highlight)}</p>
     <div class="row"><label class="pick"><input type="checkbox" data-n="${esc(p.name)}" ${chosen.has(p.name)?'checked':''}> สนใจแบบนี้</label>
     ${p.url?`<a class="more" href="${esc(p.url)}" target="_blank" rel="noopener">รายละเอียดทางการ ›</a>`:''}</div>
   </article>`).join('');
}
function renderCats(){
  const cats=[...new Set(plans.map(p=>p.category))];
  $('#cats-grid').innerHTML=cats.map(c=>{
    const ps=plans.filter(p=>p.category===c);
    return `<button class="tile reveal" data-c="${esc(c)}" style="--a:${accent(c)}">
      <span class="ico">${icon(c)}</span><strong>${esc(c)}</strong><small>${ps.length} แบบ</small>
      <ul>${ps.slice(0,3).map(p=>`<li>${CHECK}<span>${esc(p.name)}</span></li>`).join('')}</ul>
      <em>ดูทั้งหมด ›</em></button>`}).join('');
}
function renderPicked(){
  const names=[...chosen];
  $('#picked').innerHTML=names.length?names.map(n=>`<span class="pill">${esc(n)}</span>`).join(''):'ยังไม่ได้เลือก';
  $('#pickbar').hidden=!names.length;
  $('#pickcount').textContent=`เลือกแล้ว ${names.length} แบบ`;
}
document.addEventListener('click',e=>{
  const c=e.target.closest('.chip');if(c){cat=c.dataset.c;renderPlans()}
  const t=e.target.closest('.tile');if(t){cat=t.dataset.c;query='';$('#q').value='';renderPlans();$('#plans').scrollIntoView({behavior:'smooth'})}
});
document.addEventListener('change',e=>{
  const n=e.target.dataset&&e.target.dataset.n;
  if(n){e.target.checked?chosen.add(n):chosen.delete(n);e.target.closest('.card').classList.toggle('sel',e.target.checked);renderPicked()}
});
$('#q').addEventListener('input',e=>{query=e.target.value;renderPlans()});

// mobile menu
const burger=$('#burger'),nav=$('#nav');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}});

// form
$('#leadForm').addEventListener('submit',async e=>{
  e.preventDefault();const m=$('#msg');
  if(!C.LEAD_ENDPOINT){m.textContent='ระบบรับข้อมูลยังไม่เปิดใช้งาน กรุณาติดต่อทีมงานตามช่องทางด้านล่าง';return}
  m.textContent='กำลังส่ง...';
  try{
    await fetch(C.LEAD_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({
      name:$('#fName').value,phone:$('#fPhone').value,time:$('#fTime').value,note:$('#fNote').value,plans:[...chosen],website:$('#fWeb').value,pdpa:true,at:new Date().toISOString()})});
    m.textContent='ส่งเรียบร้อย ทีมงานจะติดต่อกลับค่ะ/ครับ';e.target.reset();chosen.clear();renderPicked();renderPlans();
  }catch(err){m.textContent='ส่งไม่สำเร็จ กรุณาลองใหม่หรือติดต่อทีมงานโดยตรง'}
});

// reveal on scroll
function reveal(){
  const els=document.querySelectorAll('.reveal:not(.in)');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
  els.forEach(e=>io.observe(e));
}

(async()=>{
  const u=await (await fetch('data/unit.json')).json();
  document.title=`${u.name} | ${u.company}`;
  $('#brand').textContent=u.name;$('#heroTitle').textContent=u.name;$('#company').textContent=u.company;$('#tagline').textContent=u.tagline;
  $('#aboutText').textContent=u.about;
  if(u.aboutImage){$('#aboutImg').src=u.aboutImage;$('#aboutPhoto').hidden=false}else{$('.about-grid').classList.add('no-photo')}
  const SIL=`<svg viewBox="0 0 100 125" aria-hidden="true"><circle cx="50" cy="46" r="20"/><path d="M12 125c0-27 17-44 38-44s38 17 38 44z"/></svg>`;
  $('#team').innerHTML=u.team.map((t,i)=>`<div class="member reveal ${i===0?'lead':''}"><div class="frame">${t.photo?`<img src="${esc(t.photo)}" alt="${esc(t.name)}" loading="lazy">`:`<div class="ph">${SIL}<span>รอรูปภาพ</span></div>`}</div><div class="info"><b>${esc(t.name)}</b><span class="role">${esc(t.role)}</span><br><span class="note">โทร: ${esc(t.phone)}${t.email?`<br>อีเมล: ${esc(t.email)}`:''}<br>ใบอนุญาต: ${esc(t.license)}</span></div></div>`).join('');
  $('#agentTitle').textContent=u.agentRecruit.title;$('#agentText').textContent=u.agentRecruit.text;$('#agentBtn').href=C.AGENT_APP_URL;
  const k=u.contact,isNum=v=>/^[0-9 +\-]{8,}$/.test(v||'');
  const items=[['phone','โทรศัพท์',isNum(k.phone)?`<a href="tel:${esc(k.phone.replace(/[^0-9+]/g,''))}">${esc(k.phone)}</a>`:esc(k.phone)],
    ...(k.officePhone?[['phone','โทรศัพท์สำนักงาน',isNum(k.officePhone)?`<a href="tel:${esc(k.officePhone.replace(/[^0-9+]/g,''))}">${esc(k.officePhone)}</a>`:esc(k.officePhone)]]:[]),
    ['line','LINE',esc(k.line)],['facebook','Facebook',esc(k.facebook)],['address','ที่อยู่',esc(k.address)],['hours','เวลาทำการ',esc(k.hours)]];
  $('#contactBox').innerHTML=items.map(([i,l,v])=>`<div class="c-card reveal"><span class="ico">${CONTACT_ICONS[i]}</span><div><small>${l}</small><strong>${v}</strong></div></div>`).join('');
  if(u.awardsTitle)$('#awardsTitle').textContent=u.awardsTitle;
  // เรียงใหม่สุดก่อนตามช่อง date (YYYY-MM) รายการที่ไม่มี date ไว้ท้ายสุด
  const aw=[...(u.awards||[])].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  if(!aw.length)$('#awards').hidden=true;
  $('#awards-grid').innerHTML=aw.map((a,i)=>`<button class="award reveal" data-i="${i}" aria-label="ดูภาพขนาดใหญ่: ${esc(a.title)}">
    <span class="award-img"><img src="${esc(a.image)}" alt="${esc(a.alt||a.title)}" loading="lazy"></span>
    <span class="award-body"><span class="badge">${esc(a.badge)}</span><strong>${esc(a.title)}</strong><small>${esc(a.subtitle)}</small></span></button>`).join('');
  window.__awards=aw;
  plans=await loadPlans();renderCats();renderPlans();renderPicked();reveal();
})();

// lightbox
(function(){
  const lb=document.getElementById('lightbox'),img=document.getElementById('lbImg');let last=null;
  const close=()=>{lb.hidden=true;img.src='';document.body.style.overflow='';last&&last.focus()};
  document.addEventListener('click',e=>{
    const a=e.target.closest('.award');
    if(a){const d=(window.__awards||[])[a.dataset.i];if(!d)return;last=a;img.src=d.image;img.alt=d.alt||d.title;lb.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbClose').focus();return}
    if(e.target===lb||e.target.id==='lbClose')close();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)close()});
})();

// ปุ่ม Admin: ต้องใส่รหัสผ่านก่อน ลิงก์หลังบ้านถูกเข้ารหัส (AES-GCM) ถอดได้เมื่อรหัสผ่านถูกเท่านั้น
(function(){
  const m=document.getElementById('adminModal'),gate=document.getElementById('adminGate'),links=document.getElementById('adminLinks'),
    pass=document.getElementById('adminPass'),msg=document.getElementById('adminMsg'),pf=document.getElementById('pwForm');let opener=null,cur=null;
  const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  async function unlock(pw){
    const V=C.ADMIN_VAULT;if(!V)throw new Error('novault');
    const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(V.salt),iterations:V.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
    const buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(V.iv)},key,b64(V.data));
    return new TextDecoder().decode(buf);
  }
  const reset=()=>{cur=null;pf.hidden=true;pf.reset();document.getElementById('pwOut').hidden=true;document.getElementById('pwMsg').textContent='';gate.hidden=false;links.hidden=true;pass.value='';msg.textContent='';document.getElementById('adminLeads').removeAttribute('href')};
  const open=e=>{opener=e.currentTarget;reset();m.hidden=false;document.body.style.overflow='hidden';pass.focus()};
  const close=()=>{m.hidden=true;reset();document.body.style.overflow='';opener&&opener.focus()};
  ['adminBtn','adminBtn2'].forEach(id=>document.getElementById(id).addEventListener('click',open));
  document.getElementById('adminClose').addEventListener('click',close);
  m.addEventListener('click',e=>{if(e.target===m)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)close()});
  gate.addEventListener('submit',async e=>{
    e.preventDefault();const pw=pass.value;if(!pw){msg.textContent='กรุณาใส่รหัสผ่าน';return}
    msg.textContent='กำลังตรวจสอบ...';
    try{const url=await unlock(pw);cur=url;
      document.getElementById('adminLeads').href=url;
      document.getElementById('adminAgent').href=C.AGENT_APP_URL+'?page=admin';
      gate.hidden=true;links.hidden=false;pass.value='';msg.textContent='';
    }catch(_){msg.textContent='รหัสผ่านไม่ถูกต้อง';pass.select()}
  });
  // เปลี่ยนรหัสผ่าน: เข้ารหัสลิงก์ใหม่ในเบราว์เซอร์นี้ ไม่ส่งรหัสไปที่ใด
  const b64e=u=>btoa(String.fromCharCode(...new Uint8Array(u)));
  document.getElementById('pwToggle').addEventListener('click',()=>{pf.hidden=!pf.hidden;if(!pf.hidden)document.getElementById('pwNew').focus()});
  pf.addEventListener('submit',async e=>{
    e.preventDefault();const p1=document.getElementById('pwNew').value,p2=document.getElementById('pwNew2').value,pm=document.getElementById('pwMsg');
    if(!cur){pm.textContent='กรุณาปลดล็อกด้วยรหัสเดิมก่อน';return}
    if(p1.length<12){pm.textContent='รหัสผ่านต้องยาวอย่างน้อย 12 ตัว';return}
    if(p1!==p2){pm.textContent='รหัสผ่านสองช่องไม่ตรงกัน';return}
    pm.textContent='กำลังสร้าง...';
    const iter=250000,salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
    const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(p1),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt']);
    const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(cur));
    const V={iter,salt:b64e(salt),iv:b64e(iv),data:b64e(data)};
    const old=C.ADMIN_VAULT;C.ADMIN_VAULT=V;let ok=false;try{ok=(await unlock(p1))===cur}catch(_){}C.ADMIN_VAULT=old;
    if(!ok){pm.textContent='สร้างไม่สำเร็จ ลองใหม่อีกครั้ง';return}
    document.getElementById('pwLine').value=`  ADMIN_VAULT: {iter:${iter},salt:"${V.salt}",iv:"${V.iv}",data:"${V.data}"},`;
    document.getElementById('pwOut').hidden=false;pm.textContent='สร้างแล้ว (รหัสเดิมยังใช้ได้จนกว่าจะบันทึกไฟล์)';
    document.getElementById('pwNew').value='';document.getElementById('pwNew2').value='';
  });
  document.getElementById('pwCopy').addEventListener('click',async()=>{const t=document.getElementById('pwLine');
    try{await navigator.clipboard.writeText(t.value)}catch(_){t.select();document.execCommand('copy')}
    document.getElementById('pwMsg').textContent='คัดลอกแล้ว'});
})();
