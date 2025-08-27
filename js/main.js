const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');
const indicatorsContainer = document.querySelector('.carousel-indicators');

let currentIndex = 0;

// Crear indicadores
slides.forEach((_, index) => {
  const indicator = document.createElement('div');
  indicator.classList.add('indicator');
  if (index === 0) indicator.classList.add('active');
  indicator.dataset.index = index;
  indicatorsContainer.appendChild(indicator);
});

const indicators = Array.from(indicatorsContainer.children);

function updateCarousel(index) {
  track.style.transform = `translateX(-${index * 100}%)`;
  indicators.forEach((ind) => ind.classList.remove('active'));
  indicators[index].classList.add('active');
}

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel(currentIndex);
});

prevButton.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateCarousel(currentIndex);
});

indicators.forEach((ind) => {
  ind.addEventListener('click', () => {
    currentIndex = parseInt(ind.dataset.index);
    updateCarousel(currentIndex);
  });
});

// Auto-play cada 5 segundos
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel(currentIndex);
}, 5000);

document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('header nav');
  menuToggle.addEventListener('click', function () {
    nav.classList.toggle('active');
  });
});
