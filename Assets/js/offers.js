const slider = document.getElementById("slider");
const slides = slider.children;
const total = slides.length;

let index = 0;

// Move slide
function updateSlide() {
  slider.style.transform = `translateX(-${index * 100}%)`;
}

// Next
function nextSlide() {
  index = (index + 1) % total;
  updateSlide();
}

// Prev
function prevSlide() {
  index = (index - 1 + total) % total;
  updateSlide();
}

// Button events
document.getElementById("nextBtn").addEventListener("click", nextSlide);
document.getElementById("prevBtn").addEventListener("click", prevSlide);

// Auto slide
setInterval(nextSlide, 3000);