(() => {
const base = new URL('.', document.currentScript.src);
const section = document.querySelector('#partners'); if (!section) return;
const track = section.querySelector('.partners-track'), note = section.querySelector('.partners-note');
const prev = section.querySelector('[data-partner-prev]'), next = section.querySelector('[data-partner-next]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function move(dir) { const end = track.scrollWidth-track.clientWidth; if(end<2)return; const step=(track.firstElementChild?.getBoundingClientRect().width||0)+18; const x=dir>0&&track.scrollLeft>=end-2?0:dir<0&&track.scrollLeft<=2?end:track.scrollLeft+dir*step; track.scrollTo({left:x,behavior:reduced.matches?'auto':'smooth'}); }
function update(){prev.disabled=next.disabled=track.scrollWidth-track.clientWidth<2;}
prev.onclick=()=>move(-1); next.onclick=()=>move(1);
fetch(new URL('partners.json',base)).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(items=>{for(const item of items){const url=item.url?new URL(item.url,base):null; const linked=url&&['http:','https:'].includes(url.protocol);const el=document.createElement(linked?'a':'div');el.className='partner-logo';if(linked){el.href=url.href;el.target='_blank';el.rel='noopener noreferrer';}const img=document.createElement('img');img.src=new URL(item.image,base);img.alt=item.name;const name=document.createElement('span');name.textContent=item.name;el.append(img,name);track.append(el);}note.textContent=items.length?'':'Danh sách đối tác đang được cập nhật.';update();new ResizeObserver(update).observe(track);setInterval(()=>{if(!reduced.matches&&!section.matches(':hover')&&!section.contains(document.activeElement)&&!document.hidden)move(1);},3500);}).catch(()=>{note.textContent='Chưa tải được danh sách đối tác. Hãy chạy website bằng Live Server.';update();});
})();