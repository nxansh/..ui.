const cursor = document.querySelector('.cursor');
const blur = document.querySelector('.cursor-blur');

window.addEventListener('mousemove', (e) => {

  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

  blur.style.left = e.clientX + 'px';
  blur.style.top = e.clientY + 'px';

});

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

  card.addEventListener('mousemove', (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background =
      `radial-gradient(circle at ${x}px ${y}px,
      rgba(255,255,255,0.15),
      rgba(255,255,255,0.05))`;

  });

  card.addEventListener('mouseleave', () => {

    card.style.background = 'rgba(255,255,255,0.08)';

  });

});

const themeButtons = document.querySelectorAll('.theme-btn');

const themes = {

  default: '#7a7cff',
  blue: '#3b82f6',
  purple: '#8b5cf6',
  red: '#ef4444'

};

themeButtons.forEach(btn => {

  btn.addEventListener('click', () => {

    const theme = btn.dataset.theme;

    document.documentElement
      .style
      .setProperty('--accent', themes[theme]);

  });

});

window.addEventListener('scroll', () => {

  const scrollY = window.scrollY;

  document.querySelector('.nebula').style.transform =
    `translateY(${scrollY * 0.2}px)`;

});