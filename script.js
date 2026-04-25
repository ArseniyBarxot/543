const el = document.querySelector('.container3');
const el4 = document.querySelector('.container4');
const el5 = document.querySelector('.container5');
const links = document.querySelectorAll('.contlinck');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3
});

observer.observe(el);
observer.observe(el4);
observer.observe(el5);

links.forEach(link => observer.observe(link));