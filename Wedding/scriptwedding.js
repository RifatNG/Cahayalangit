
// CAROUSEL FOTO//

const tombol = document.querySelectorAll('.tombol-foto');
    const isiSlide = document.querySelector('#slide .carousel-inner');
    const jendela = new bootstrap.Modal('#jendela');
    const slide = new bootstrap.Carousel('#slide', { interval: false });

    tombol.forEach(function (btn, nomor) {
      // salin setiap foto ke dalam slide
      const item = document.createElement('div');
      item.className = 'carousel-item' + (nomor === 0 ? ' active' : '');
      item.appendChild(btn.querySelector('img').cloneNode()).className = '';
      isiSlide.appendChild(item);

      // saat diklik, buka jendela pada foto tersebut
      btn.addEventListener('click', function () {
        isiSlide.querySelector('.active').classList.remove('active');
        isiSlide.children[nomor].classList.add('active');
        jendela.show();
      });
    });

    // tombol panah keyboard
    document.getElementById('jendela').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') slide.prev();
      if (e.key === 'ArrowRight') slide.next();
    });

    // POTRAIT PHOTO
    