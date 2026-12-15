const C = window.SITE_CONFIG;
const $ = s => document.querySelector(s);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chosen = new Set();
let plans = [], cat = 'ทั้งหมด';

function csv(text){ // CSV parser รองรับเครื่องหมายคำพูด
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
  $('#grid').innerHTML=plans.filter(p=>cat==='ทั้งหมด'||p.category===cat).map(p=>`
   <div class="card"><span class="tag">${esc(p.category)}</span><h3>${esc(p.name)}</h3>
   <p>${esc(p.highlight)}</p>
   <div class="row"><label><input type="checkbox" data-n="${esc(p.name)}" ${chosen.has(p.name)?'checked':''}> สนใจแบบนี้</label>
   ${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">รายละเอียดทางการ</a>`:''}</div></div>`).join('');
}
document.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c){cat=c.dataset.c;renderPlans()}});
document.addEventListener('change',e=>{const n=e.target.dataset&&e.target.dataset.n;if(n){e.target.checked?chosen.add(n):chosen.delete(n);$('#picked').textContent=chosen.size?[...chosen].join(', '):'ยังไม่ได้เลือก'}});

$('#leadForm').addEventListener('submit',async e=>{
  e.preventDefault();const m=$('#msg');
  if(!C.LEAD_ENDPOINT){m.textContent='ระบบรับข้อมูลยังไม่เปิดใช้งาน กรุณาติดต่อทีมงานตามช่องทางด้านล่าง';return}
  m.textContent='กำลังส่ง...';
  try{
    await fetch(C.LEAD_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({
      name:$('#fName').value,phone:$('#fPhone').value,time:$('#fTime').value,note:$('#fNote').value,plans:[...chosen],website:$('#fWeb').value,pdpa:true,at:new Date().toISOString()})});
    m.textContent='ส่งเรียบร้อย ทีมงานจะติดต่อกลับค่ะ/ครับ';e.target.reset();chosen.clear();$('#picked').textContent='ยังไม่ได้เลือก';renderPlans();
  }catch(err){m.textContent='ส่งไม่สำเร็จ กรุณาลองใหม่หรือติดต่อทีมงานโดยตรง'}
});

(async()=>{
  const u=await (await fetch('data/unit.json')).json();
  document.title=`${u.name} | ${u.company}`;
  $('#brand').textContent=u.name;$('#heroTitle').textContent=`${u.name} · ${u.company}`;$('#tagline').textContent=u.tagline;
  $('#aboutText').textContent=u.about;
  $('#team').innerHTML=u.team.map((t,i)=>`<div class="member ${i===0?'lead':''}">${t.photo?`<img src="${esc(t.photo)}" alt="${esc(t.name)}">`:`<div class="avatar">${esc((t.role||'').slice(0,1))}</div>`}<div><b>${esc(t.name)}</b><br>${esc(t.role)}<br><span class="note">โทร: ${esc(t.phone)} · ใบอนุญาต: ${esc(t.license)}</span></div></div>`).join('');
  $('#agentTitle').textContent=u.agentRecruit.title;$('#agentText').textContent=u.agentRecruit.text;$('#agentBtn').href=C.AGENT_APP_URL;
  const k=u.contact;
  $('#contactBox').innerHTML=`<p>โทร: ${esc(k.phone)}<br>LINE: ${esc(k.line)}<br>Facebook: ${esc(k.facebook)}<br>ที่อยู่: ${esc(k.address)}<br>เวลาทำการ: ${esc(k.hours)}</p>
   <p class="note">Call Center บริษัท: <a href="tel:${esc(C.COMPANY_HOTLINE)}">${esc(C.COMPANY_HOTLINE)}</a></p>`;
  plans=await loadPlans();renderPlans();
})();
