const audiences = new Map([
    ['bac-si', 'Dành cho bác sĩ'],
    ['cong-dong', 'Dành cho cộng đồng']
]);

function filterKnowledge() {
    const audience = location.hash.slice(1);
    const label = audiences.get(audience);
    for (const section of document.querySelectorAll('[data-audience]')) {
        section.style.display = label && section.dataset.audience !== audience ? 'none' : '';
    }
}

window.addEventListener('hashchange', filterKnowledge);
filterKnowledge();
