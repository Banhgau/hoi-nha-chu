(() => {
 const root = document.querySelector('.conference-section'); if (!root) return;
 const tabs = [...root.querySelectorAll('[role="tab"]')];
 function activate(tab){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});}
 tabs.forEach((tab,i)=>{tab.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')activate(tab);});tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+1)%tabs.length];activate(next);next.focus();}});});
})();
