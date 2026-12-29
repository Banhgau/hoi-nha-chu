(() => {
    const root = new URL('../', document.currentScript.src);
    async function loadNews() {
        const container = document.getElementById('news-list');
        if (!container) return;
        try {
            const response = await fetch(new URL('news/news.json', root), {cache: 'no-cache'});
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const entries = await response.json();
            const articles = entries.filter(item => item.category !== 'knowledge');
            articles.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
            const limit = Number(container.dataset.limit);
            const items = limit > 0 ? articles.slice(0, limit) : articles;
            container.replaceChildren();
            for (const item of items) {
                const card = document.createElement('article');
                card.className = 'news-card';
                card.innerHTML = '<a><img></a><div class="news-content"><span class="news-date"></span><h3><a></a></h3><p></p><a class="news-link">Xem chi tiết →</a></div>';
                const url = new URL(item.url, root).href;
                card.querySelectorAll('a').forEach(a => a.href = url);
                const img = card.querySelector('img');
                img.src = new URL(item.image, root).href;
                img.alt = item.title;
                card.querySelector('h3 a').textContent = item.title;
                card.querySelector('p').textContent = item.description;
                card.querySelector('.news-date').textContent = item.date ? item.date.split('-').reverse().join('/') : 'Ngày đăng: cập nhật sau';
                container.append(card);
            }
        } catch (error) {
            console.error(error);
            container.textContent = 'Không tải được tin tức. Hãy kiểm tra news.json và chạy bằng Live Server.';
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadNews);
    else loadNews();
})();
