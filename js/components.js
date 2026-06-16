/* ============================================================
   BABILON STUDIO — components.js
   Inyección del header y footer compartidos en todas las páginas.
   Se llama desde cada HTML con: injectComponents('../../');
   ============================================================ */

function injectComponents(base) {
  base = base || '';

  /* ── HEADER ──────────────────────────────────────────────── */
  const header = `
  <header class="site-header is-transparent" id="site-header">
    <div class="header-inner">
      <a href="${base}index.html" class="site-logo" aria-label="Babilon Studio – Inicio">
        Babilon <span>Studio</span>
      </a>

      <nav class="nav-links" aria-label="Navegación principal">
        <div class="nav-dropdown">
          <a href="#" aria-haspopup="true" aria-expanded="false">Servicios ▾</a>
          <div class="dropdown-menu" role="menu">
            <a href="${base}alisado-brasileno-keratina/index.html" role="menuitem">✨ Alisado Brasileño &amp; Keratina</a>
            <a href="${base}botox-capilar/index.html" role="menuitem">💧 Botox Capilar</a>
            <a href="${base}spa-capilar/index.html" role="menuitem">🌸 Spa Capilar Japonés</a>
            <a href="${base}extensiones/index.html" role="menuitem">💇 Extensiones</a>
            <a href="${base}color/index.html" role="menuitem">🎨 Color &amp; Balayage</a>
            <a href="${base}micropigmentacion/index.html" role="menuitem">💄 Micropigmentación</a>
          </div>
        </div>
        <a href="${base}sobre-nosotras/index.html">Nosotras</a>
        <a href="${base}resenas/index.html">Reseñas</a>
        <a href="${base}blog/index.html">Blog</a>
        <a href="${base}contacto/index.html">Contacto</a>
        <a href="https://wa.me/34604808239?text=Hola%20Babilon%20Studio%2C%20me%20gustar%C3%ADa%20pedir%20cita" class="btn btn--wa" target="_blank" rel="noopener" style="padding:.55rem 1.2rem;font-size:.82rem;">
          📱 Pedir Cita
        </a>
      </nav>

      <button class="nav-toggle" id="nav-toggle" aria-label="Abrir menú" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <!-- Menú móvil overlay -->
  <nav class="mobile-nav" id="mobile-nav" aria-label="Menú móvil" hidden>
    <button class="mobile-nav-close" id="mobile-nav-close" aria-label="Cerrar menú">✕</button>
    <a href="${base}index.html">Inicio</a>
    <div class="mobile-subnav">
      <a href="${base}alisado-brasileno-keratina/index.html">Alisado &amp; Keratina</a>
      <a href="${base}botox-capilar/index.html">Botox Capilar</a>
      <a href="${base}spa-capilar/index.html">Spa Capilar</a>
      <a href="${base}extensiones/index.html">Extensiones</a>
      <a href="${base}color/index.html">Color</a>
      <a href="${base}micropigmentacion/index.html">Micropigmentación</a>
    </div>
    <a href="${base}sobre-nosotras/index.html">Nosotras</a>
    <a href="${base}resenas/index.html">Reseñas</a>
    <a href="${base}blog/index.html">Blog</a>
    <a href="${base}contacto/index.html">Contacto</a>
    <a href="https://wa.me/34604808239?text=Hola%20Babilon%20Studio%2C%20me%20gustar%C3%ADa%20pedir%20cita" class="btn btn--wa mt-2" target="_blank" rel="noopener">📱 Pedir Cita por WhatsApp</a>
  </nav>
  `;

  /* ── FOOTER ──────────────────────────────────────────────── */
  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">

        <!-- Columna 1: Identidad -->
        <div>
          <div class="footer-logo">Babilon <span>Studio</span></div>
          <p class="footer-desc">
            Tu peluquería especializada en alisados brasileños, botox capilar y spa capilar en Vila-real (Castellón). Más de 200 clientas nos avalan con 5 estrellas.
          </p>
          <div class="footer-social">
            <a href="https://www.instagram.com/babilon.studio/" target="_blank" rel="noopener" aria-label="Instagram de Babilon Studio">📸</a>
            <a href="https://wa.me/34604808239" target="_blank" rel="noopener" aria-label="WhatsApp Babilon Studio">💬</a>
            <a href="https://www.google.es/maps/place/Babilon+Studio/@39.9433862,-0.0966239,17z" target="_blank" rel="noopener" aria-label="Ubicación en Google Maps">📍</a>
          </div>
        </div>

        <!-- Columna 2: Servicios -->
        <div>
          <div class="footer-col-title">Servicios</div>
          <ul class="footer-links">
            <li><a href="${base}alisado-brasileno-keratina/index.html">Alisado Brasileño y Keratina</a></li>
            <li><a href="${base}botox-capilar/index.html">Botox Capilar</a></li>
            <li><a href="${base}spa-capilar/index.html">Spa Capilar Japonés</a></li>
            <li><a href="${base}extensiones/index.html">Extensiones</a></li>
            <li><a href="${base}color/index.html">Color y Balayage</a></li>
            <li><a href="${base}micropigmentacion/index.html">Micropigmentación</a></li>
          </ul>
        </div>

        <!-- Columna 3: Empresa -->
        <div>
          <div class="footer-col-title">Empresa</div>
          <ul class="footer-links">
            <li><a href="${base}sobre-nosotras/index.html">Sobre Nosotras</a></li>
            <li><a href="${base}resenas/index.html">Reseñas y Opiniones</a></li>
            <li><a href="${base}blog/index.html">Blog Capilar</a></li>
            <li><a href="${base}contacto/index.html">Contacto y Cómo Llegar</a></li>
          </ul>
        </div>

        <!-- Columna 4: Contacto -->
        <div>
          <div class="footer-col-title">Contacto</div>
          <div class="footer-info-item">
            <span class="footer-info-icon">📞</span>
            <div class="footer-info-text">
              <a href="tel:+34604808239">604 808 239</a><br>
              <a href="https://wa.me/34604808239" target="_blank" rel="noopener">WhatsApp directo</a>
            </div>
          </div>
          <div class="footer-info-item">
            <span class="footer-info-icon">📍</span>
            <div class="footer-info-text">Vila-real, Castellón<br>Comunidad Valenciana</div>
          </div>
          <div class="footer-info-item">
            <span class="footer-info-icon">🕐</span>
            <div class="footer-info-text">Lun – Vie: 10:00 – 18:00<br>Sáb y Dom: Cerrado</div>
          </div>
        </div>

      </div><!-- /footer-grid -->

      <div class="footer-bottom">
        <p class="footer-copy">© 2024 Babilon Studio · Peluquería en Vila-real, Castellón · Todos los derechos reservados</p>
        <div class="footer-rating">
          <span class="stars-small">★★★★★</span>
          5,0 · 204 reseñas Google
        </div>
      </div>
    </div>
  </footer>

  <!-- WhatsApp flotante (todas las páginas) -->
  <a href="https://wa.me/34604808239?text=Hola%20Babilon%20Studio%2C%20me%20gustar%C3%ADa%20pedir%20cita" class="wa-float" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  </a>
  `;

  /* ── Cursor personalizado (desktop) ───────────────────────── */
  const cursor = `
  <div class="cursor" id="cursor" aria-hidden="true"></div>
  <div class="cursor-follower" id="cursor-follower" aria-hidden="true"></div>
  `;

  // Inyectar en el DOM
  const headerEl = document.getElementById('header-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (headerEl) headerEl.innerHTML = header;
  if (footerEl) footerEl.innerHTML = footer;

  // Insertar cursor
  document.body.insertAdjacentHTML('beforeend', cursor);
}
