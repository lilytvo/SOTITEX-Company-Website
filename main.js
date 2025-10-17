
// Smooth scroll is handled by CSS scroll-behavior. Here we add back-to-top visibility and mobile menu.
const topBtn = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 240) topBtn.classList.add('show');
  else topBtn.classList.remove('show');
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => {
    // collapse any mobile menu in future if added
  });
});
