(function () {
    const script = document.currentScript;
    const root = new URL('.', script.src).href; // folder utama

    // DAFTAR KONTEN: tambah atau ubah di sini saja
    const daftar = [
        {
            judul: 'Rina &amp; Budi',
            info: 'Wedding / Sidoarjo',
            foto: 'https://ik.imagekit.io/Najihan8989/BSH00755.jpg',
            link: 'Wedding/rina-budi/rina-budi.html'
        },
        {
            judul: 'Rina &amp; Budi',
            info: 'Wedding / Sidoarjo',
            foto: 'https://picsum.photos/seed/kita2/950/684',
            link: ''
        },
        {
            judul: 'Rina &amp; Budi',
            info: 'Wedding / Sidoarjo',
            foto: 'https://picsum.photos/seed/kita3/950/684',
            link: ''
        }
    ];

    // data-jumlah="3" membatasi berapa konten yang tampil
    const jumlah = Number(script.dataset.jumlah) || daftar.length;

    const html = daftar.slice(0, jumlah).map(function (item) {
        const alamat = item.link ? root + item.link : '#';
        return /*html*/ `
      <div class="col-12 col-sm-6 col-lg-4">
        <a class="photo" href="${alamat}"><img src="${item.foto}" alt="${item.judul}" loading="lazy"></a>
        <div class="keterangan">
          <h3>${item.judul}</h3>
          <p>${item.info}</p>
        </div>
      </div>`;
    }).join('');

    script.insertAdjacentHTML('beforebegin', html);
})();