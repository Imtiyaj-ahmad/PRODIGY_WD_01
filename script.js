const slide = document.querySelector('.carousel-slide');
const slides = document.querySelectorAll('.carousel-slide img');

let counter = 0;
const totalSlides = slides.length;
let slideWidth = slides[0].clientWidth; // Initial width of the first image

// Adjust slideWidth on window resize to maintain responsiveness
window.addEventListener('resize', () => {
  slideWidth = slides[0].clientWidth;
});

setInterval(nextSlide, 2000); // Automatically move to next slide every 3 seconds

function nextSlide() {
  counter++;
  if (counter > totalSlides - 1) {
    counter = 0;
  }
  updateSlide();
}

function updateSlide() {
  const offset = -counter * slideWidth;
  slide.style.transition = 'transform 0.5s ease'; // Apply smooth transition
  slide.style.transform = `translateX(${offset}px)`;
}

// Optional: Reset transition style after sliding to prevent transitions during manual interaction
slide.addEventListener('transitionend', () => {
  slide.style.transition = '';
});
