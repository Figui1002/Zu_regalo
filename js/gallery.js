/* =====================================================
   TUS FOTOS Y RECUERDOS  (edita solo las listas)
   1. Copia tus fotos en assets/images/
   2. Cambia "imagen", "fecha" y "texto"
   Los nombres deben coincidir EXACTAMENTE (mayúsculas incluidas).
   ===================================================== */
const RECUERDOS = [
  { imagen: 'assets/images/foto1.svg', fecha: 'Escribe la fecha', texto: 'Aquí va nuestro primer recuerdo.' },
  { imagen: 'assets/images/foto2.svg', fecha: 'Escribe la fecha', texto: 'Un día que quiero guardar siempre.' },
  { imagen: 'assets/images/foto3.svg', fecha: 'Escribe la fecha', texto: 'Esa sonrisa que me encanta.' },
  { imagen: 'assets/images/foto4.svg', fecha: 'Navidad 2026', texto: 'Nuestra Navidad.' }
];

/* Línea de tiempo: copia un bloque para agregar otro momento.
   "foto" es opcional: deja '' si no quieres foto. */
const HISTORIA = [
  { fecha: 'Escribe la fecha', titulo: 'El día que nos conocimos', texto: 'Cuenta aquí cómo empezó todo.', foto: '', icono: 'i-estrella' },
  { fecha: 'Escribe la fecha', titulo: 'Nuestra primera salida', texto: 'A dónde fuimos y qué recuerdas de ese día.', foto: '', icono: 'i-corazon' },
  { fecha: 'Escribe la fecha', titulo: 'El día que empezamos', texto: 'El momento en que decidimos caminar juntos.', foto: '', icono: 'i-campana' },
  { fecha: 'Diciembre 2026', titulo: 'Esta Navidad', texto: 'Y la historia continúa, con muchos capítulos por escribir.', foto: '', icono: 'i-arbol' }
];

(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const marco = $('polaroid');
  const puntos = $('puntos');
  let actual = 0;

  function mostrar(indice, direccion) {
    actual = (indice + RECUERDOS.length) % RECUERDOS.length;
    const r = RECUERDOS[actual];
    $('fotoImagen').src = r.imagen;
    $('fotoImagen').alt = r.texto;
    $('fotoTexto').textContent = r.texto;
    $('fotoFecha').textContent = r.fecha;
    [...puntos.children].forEach((p, i) => p.classList.toggle('activo', i === actual));
    marco.classList.remove('pasa-adelante', 'pasa-atras');
    if (direccion) {
      void marco.offsetWidth; // reinicia la animación
      marco.classList.add(direccion > 0 ? 'pasa-adelante' : 'pasa-atras');
    }
  }

  RECUERDOS.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '●';
    b.setAttribute('aria-label', 'Ver foto ' + (i + 1));
    b.addEventListener('click', () => mostrar(i, i >= actual ? 1 : -1));
    puntos.appendChild(b);
  });

  $('fotoAnterior').addEventListener('click', () => mostrar(actual - 1, -1));
  $('fotoSiguiente').addEventListener('click', () => mostrar(actual + 1, 1));

  let inicioX = null;
  marco.addEventListener('pointerdown', (e) => { inicioX = e.clientX; });
  marco.addEventListener('pointerup', (e) => {
    if (inicioX === null) return;
    const d = e.clientX - inicioX;
    if (Math.abs(d) > 40) mostrar(actual + (d < 0 ? 1 : -1), d < 0 ? 1 : -1);
    inicioX = null;
  });
  $('fotoImagen').draggable = false;
  mostrar(0);

  HISTORIA.forEach((h) => {
    const li = document.createElement('li');
    li.className = 'hito';
    li.innerHTML = '<svg aria-hidden="true"><use href="#' + h.icono + '"/></svg><time></time><h3></h3><p></p>';
    li.querySelector('time').textContent = h.fecha;
    li.querySelector('h3').textContent = h.titulo;
    li.querySelector('p').textContent = h.texto;
    if (h.foto) {
      const img = document.createElement('img');
      img.src = h.foto;
      img.alt = h.titulo;
      img.loading = 'lazy';
      li.appendChild(img);
    }
    $('linea').appendChild(li);
  });
})();
