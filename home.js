const foldText = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('đ','d');
document.querySelector('#lookup').addEventListener('submit', event => {
    event.preventDefault();
    const query = foldText(event.target.querySelector('input').value.trim());
    const results = document.createElement('div');
    const seen = new Set();
    for (const link of document.querySelectorAll('header nav a, main a')) {
        if (link.getAttribute('href') === '#' || seen.has(link.href)) continue;
        if (!foldText(link.textContent).includes(query)) continue;
        seen.add(link.href);
        const item = document.createElement('a');
        item.href = link.href;
        item.textContent = link.textContent.trim();
        item.onclick = () => modal.close();
        results.append(item, document.createElement('br'));
    }
    show('Kết quả tìm kiếm', results.innerHTML || 'Không tìm thấy nội dung phù hợp.');
    document.querySelectorAll('#mc a').forEach(item => item.onclick = () => modal.close());
});
const subscribeDialog = document.getElementById('subscribe-dialog');
const toEmbedUrl = rawUrl => {
    const url = new URL(rawUrl, location.href);
    url.searchParams.set('embedded', 'true');
    return url.toString();
};

document.querySelectorAll('.js-form-popup, #subscribe-link').forEach(link => {
    link.addEventListener('click', event => {
        if (!subscribeDialog?.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        const frame = subscribeDialog.querySelector('iframe');
        const titleEl = subscribeDialog.querySelector('h2, h3, .modal-title, form span, form strong');
        const nextSrc = toEmbedUrl(event.currentTarget.href);
        if (frame && frame.src !== nextSrc) frame.src = nextSrc;
        if (titleEl && event.currentTarget.dataset.title) titleEl.textContent = event.currentTarget.dataset.title;
        subscribeDialog.querySelector('form a').href = link.href;
        subscribeDialog.setAttribute('aria-label', link.dataset.title);
        frame.title = link.dataset.title;
        subscribeDialog.showModal();
    });
});
    
async function updateGalleryPhoto() {
    const photo = document.querySelector('.shortcuts a[href="thu-vien/anh.html"] img');
    if (!photo) return;
    try {
        const response = await fetch(photo.parentElement.href, {cache: 'no-cache'});
        if (!response.ok) return;
        const gallery = new DOMParser().parseFromString(await response.text(), 'text/html');
        const cards = [...gallery.querySelectorAll('main .news-card')];
        cards.sort((a,b) => (b.dataset.date || '').localeCompare(a.dataset.date || ''));
        const source = cards[0]?.querySelector('img')?.getAttribute('src');
        if (source) photo.src = new URL(source, response.url).href;
    } catch (error) {
        console.warn(error);
    }
}
updateGalleryPhoto();
