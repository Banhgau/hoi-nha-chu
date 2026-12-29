(() => {
const base = new URL('./', document.currentScript.src);
const tabs = [...document.querySelectorAll('.event-tab')];
function activate(tab) { tabs.forEach(t => { const active=t===tab; t.setAttribute('aria-selected',String(active)); t.tabIndex=active?0:-1; document.getElementById(t.getAttribute('aria-controls')).hidden=!active; }); }
tabs.forEach((t,i)=>{t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')activate(t)});t.addEventListener('click',()=>activate(t));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+1)%tabs.length];activate(next);next.focus();}})});
const lists=[...document.querySelectorAll('[data-events]')]; if(!lists.length)return;
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;};
const link=(url,txt,cls)=>{const a=el('a',txt,cls);a.href=new URL(url,base);return a;};
function eventDate(item) {
    const date = String(item.date || '').trim();
    const match = date.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (match) return Date.UTC(+match[3], +match[2] - 1, +match[1]);
    return Date.parse(date);
}
fetch(new URL('events.json',base)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(data=>{
const thumbnails = document.querySelectorAll('#latest-conference, .shortcuts a[href="events/all.html"] img');
if (thumbnails.length) {
    const latest = data.filter(item => item.category === 'past' && item.image &&
        /hội nghị/i.test(item.title) && Number.isFinite(eventDate(item)))
        .sort((a,b) => eventDate(b) - eventDate(a))[0];
    if (latest) thumbnails.forEach(img => img.src = new URL(latest.image,base).href);
}
lists.forEach(list=>{
const upcoming = list.dataset.events === 'upcoming';
let items = data.filter(item => item.category === list.dataset.events).sort((a,b) => {
    const first = eventDate(a);
    const second = eventDate(b);
    if (!Number.isFinite(first) || !Number.isFinite(second)) return Number.isFinite(second) - Number.isFinite(first);
    return upcoming ? first - second : second - first;
});
if (list.dataset.limit) items = items.slice(0,Number(list.dataset.limit));
if(!items.length){list.append(el('p','Hiện chưa có sự kiện.'));return;}
items.forEach(x=>{const card=el('article',null,upcoming?'event-upcoming':'event-card');const photo=link(x.url);const img=el('img');img.src=new URL(x.image,base);img.alt=x.title;photo.append(img);const body=el('div',null,'event-body');const h=el('h3');h.append(link(x.url,x.title));body.append(h,el('p',x.description));if(upcoming){body.append(el('p','Thời gian: '+(x.date||'Đang cập nhật')),el('p','Địa điểm: '+(x.location||'Đang cập nhật')));}body.append(link(x.url,'Xem chi tiết →','event-link'));if(upcoming&&x.registration)body.append(link(x.registration,'Đăng ký tham dự →','event-register'));card.append(photo,body);list.append(card);});
});
}).catch(e=>{console.error(e);lists.forEach(l=>l.textContent='Không tải được sự kiện. Vui lòng kiểm tra Live Server và events.json.');});
})();
