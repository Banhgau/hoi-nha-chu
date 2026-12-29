(() => {
const base = new URL('./', document.currentScript.src);
const tabs = [...document.querySelectorAll('.event-tab')];
function activate(tab) { tabs.forEach(t => { const active=t===tab; t.setAttribute('aria-selected',String(active)); t.tabIndex=active?0:-1; document.getElementById(t.getAttribute('aria-controls')).hidden=!active; }); }
tabs.forEach((t,i)=>{t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')activate(t)});t.addEventListener('click',()=>activate(t));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+1)%tabs.length];activate(next);next.focus();}})});
const lists=[...document.querySelectorAll('[data-events]')]; if(!lists.length)return;
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;};
const link=(url,txt,cls)=>{const a=el('a',txt,cls);a.href=new URL(url,base);return a;};
fetch(new URL('events.json',base)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(data=>lists.forEach(list=>{
const upcoming=list.dataset.events==='upcoming';let items=data.filter(x=>x.category===list.dataset.events).sort((a,b)=>upcoming?String(a.date).localeCompare(String(b.date)):String(b.date).localeCompare(String(a.date)));if(list.dataset.limit)items=items.slice(0,Number(list.dataset.limit));
if(!items.length){list.append(el('p','Hiện chưa có sự kiện.'));return;}
items.forEach(x=>{const card=el('article',null,upcoming?'event-upcoming':'event-card');const photo=link(x.url);const img=el('img');img.src=new URL(x.image,base);img.alt=x.title;photo.append(img);const body=el('div',null,'event-body');const h=el('h3');h.append(link(x.url,x.title));body.append(h,el('p',x.description));if(upcoming){body.append(el('p','Thời gian: '+(x.date||'Đang cập nhật')),el('p','Địa điểm: '+(x.location||'Đang cập nhật')));}body.append(link(x.url,'Xem chi tiết →','event-link'));if(upcoming&&x.registration)body.append(link(x.registration,'Đăng ký tham dự →','event-register'));card.append(photo,body);list.append(card);});
})).catch(e=>{console.error(e);lists.forEach(l=>l.textContent='Không tải được sự kiện. Vui lòng kiểm tra Live Server và events.json.');});
})();