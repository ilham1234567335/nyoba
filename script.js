// Smooth scrolling navigation
function smoothScroll(id) {
    const el = document.getElementById(id);
    if(el) {
        window.scrollTo({
          top: el.offsetTop - 60, // offset for sticky navbar
          behavior: 'smooth'
        });
    }
}

// Optional: Highlight current section in navbar when scrolling
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 65;
        const sectionHeight = section.offsetHeight;
        if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Tambahkan class CSS 'active' untuk highlight link yang sedang aktif