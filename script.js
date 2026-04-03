const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

// mở menu
if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

// đóng menu
if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}
// 🔥 ĐÓNG MENU + SCROLL MƯỢT khi bấm link
const menuLinks = nav.querySelectorAll('a[href^="#"]');
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Ngăn scroll mặc định
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // ĐÓNG MENU
            nav.classList.remove('active');
            
            // SCROLL MƯỢT
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Đóng menu khi click bên ngoài (optional)
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !bar.contains(e.target)) {
        nav.classList.remove('active');
    }
});