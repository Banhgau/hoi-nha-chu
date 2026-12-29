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
document.querySelector('.subscribe')?.addEventListener('submit', event => {
    event.preventDefault();
    event.target.querySelector('output').textContent = 'Hội chưa mở đăng ký nhận tin qua email.';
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
