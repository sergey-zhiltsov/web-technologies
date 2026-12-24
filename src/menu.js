const header = document.querySelector('.header');
const burger = header.querySelector('.burger');

function setMenu(open) {
    header.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
        header.scrollTop = 0;
        header.querySelector('nav a').focus({preventScroll: true});
    }
}

burger.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
header.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Tab' && header.classList.contains('is-open')) {
        const first = header.querySelector('.header__logo');
        const last = header.querySelector('a[href^="mailto:"]');
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        burger.focus();
    }
});
document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenu(false);
});
window.matchMedia('(max-width: 992px)').addEventListener('change', () => setMenu(false));
