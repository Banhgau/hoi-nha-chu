const audiences = new Map([
    ['bac-si', 'Dành cho bác sĩ'],
    ['cong-dong', 'Dành cho cộng đồng']
]);

function filterKnowledge() {
    const audience = location.hash.slice(1);
    const label = audiences.get(audience);
    document.getElementById('knowledge-title').textContent = label ? 'Kiến thức – ' + label : 'Kiến thức';
    for (const card of document.querySelectorAll('[data-audience]')) {
        card.hidden = Boolean(label) && card.dataset.audience !== audience;
    }
}

window.addEventListener('hashchange', filterKnowledge);
filterKnowledge();
