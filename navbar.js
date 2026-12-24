(function () {
    const script = document.currentScript;
    // alamat folder utama (tempat navbar.js berada)
    const root = new URL('.', script.src).href;
    

    script.insertAdjacentHTML('beforebegin', /*html*/ `
<nav class="navbar navbar-expand-lg sticky-top">
    <div class="container-fluid">
      <a class="brand order-lg-2" href="${root}index.html">CAHAYA LANGIT</a>
      <button class="navbar-toggler border-0 ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#menu"
        aria-label="Buka menu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse order-lg-1" id="menu">
        <ul class="navbar-nav gap-lg-2">
          <li class="nav-item"><a class="nav-link" href="${root}index.html">Beranda</a></li>
          <li class="nav-item"><a class="nav-link" href="${root}Wedding/indexwedding.html">Wedding</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Pre-Wedding</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Graduation</a></li>
          <li class="nav-item dropdown mx-1">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Other</a>
            <ul class="dropdown-menu dropdown-menu-dark">
              <li><a class="dropdown-item" href="#">Foto 1</a></li>
              <li><a class="dropdown-item" href="#">Foto 2</a></li>
              <li><a class="dropdown-item" href="#">Foto 3</a></li>
              <li><a class="dropdown-item" href="#">Foto 4</a></li>
            </ul>
          </li>
        </ul>
        <div class="social ms-auto py-2">
          <a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/cahayalangit.id" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
          <a target="_blank" rel="noopener noreferrer" href="https://www.tiktok.com/@cahayalangit_id" aria-label="YouTube"><i class="bi bi-tiktok"></i></a>
        </div>
      </div>
    </div>
  </nav>
  `);

    // warnai menu sesuai halaman yang sedang dibuka
    const nav = script.previousElementSibling;
    let halaman = location.pathname;
    if (halaman.endsWith('/')) halaman += 'index.html';
    const folderUtama = new URL(root).pathname;

    nav.querySelectorAll('.nav-link, .dropdown-item').forEach(function (link) {
    if (link.getAttribute('href') === '#' || link.hash) return;

    const folder = new URL('.', link.href).pathname;
    const halamanSama = link.pathname === halaman;
    const didalamFolder = folder !== folderUtama && halaman.startsWith(folder);

    if (halamanSama || didalamFolder) {
      link.classList.add('active');
    }
    });
})();