const modal = document.getElementById('modal');

function show(t, c) {
    document.getElementById('mt').textContent = t;
    document.getElementById('mc').innerHTML = c;
    modal.showModal();
}

function member(t) {
    show(t, `<p>Giao diện minh họa, chưa kết nối hệ thống hội viên.</p><form onsubmit="event.preventDefault();alert('Chưa kết nối hệ thống hội viên.')"><label>Email<input type="email" required></label><label>Mật khẩu<input type="password" required></label><button class="btn primary">Tiếp tục</button></form>`);
}

document.querySelectorAll('.drop a,.preview').forEach(a => {
    a.addEventListener('click', e => {
        const href = (a.getAttribute('href') || '').trim();
        if (href && href !== '#') return;
        e.preventDefault();
        show(a.textContent, '<p>Trang nội dung sẽ được bổ sung trong phiên bản tiếp theo.</p>');
    });
});

document.querySelectorAll('.navitem>button').forEach(b => {
    b.addEventListener('click', () => b.parentElement.classList.toggle('open'));
});
