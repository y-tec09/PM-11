const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const zoomables = document.querySelectorAll('.zoomable');

  zoomables.forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modal.classList.add('active');
    });
  });

  modal.addEventListener('click', () => {
    modal.classList.remove('active');
  });