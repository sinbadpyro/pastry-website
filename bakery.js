
  const images = [
    'images/slide1.jpg',
    'images/slide2.jpg',
    'images/slide3.jpg'
  ];

  let current = 0;
  const slider = document.getElementById('slider-image');

  if (slider) {
    setInterval(() => {
      current = (current + 1) % images.length;
      slider.src = images[current];
    }, 3000);
  }

  document.querySelector('.hamburger').addEventListener('click', function () {
    this.closest('nav').classList.toggle('active');
  });

