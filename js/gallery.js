/* =====================================================
   TUS FOTOS Y RECUERDOS  (edita solo las listas)
   1. Copia tus fotos en assets/images/
   2. Cambia "imagen", "fecha" y "texto"
   Los nombres deben coincidir EXACTAMENTE (mayúsculas incluidas).
   ===================================================== */
const RECUERDOS = [
  {
    imagen: 'assets/images/recuerdo1.jpeg',
    fecha: 'Nuestro primer recuerdo',
    texto: 'Un momento bonito que siempre quiero guardar.'
  },
  {
    imagen: 'assets/images/recuerdo2.jpeg',
    fecha: 'Un día especial',
    texto: 'Contigo hasta los momentos más sencillos son especiales.'
  },
  {
    imagen: 'assets/images/recuerdo3.jpeg',
    fecha: 'Un recuerdo más',
    texto: 'Me encanta tener recuerdos tan bonitos contigo.'
  },
  {
    imagen: 'assets/images/recuerdo4.jpeg',
    fecha: 'Lo mejor de mi 2026',
    texto: 'Te amo tres millones.'
  }
];

/* Línea de tiempo: copia un bloque para agregar otro momento.
   "foto" es opcional: deja '' si no quieres foto. */
const HISTORIA = [
  { fecha: '15 de Marzo del 2026', titulo: 'El día que nos conocimos', texto: 'Fue uno de los momentos más bonitos e inesperados, porque ninguno de los dos imaginaba pasar toda la noche conversando. Sin darnos cuenta, las horas fueron pasando mientras nos contábamos cosas y nos conocíamos un poquito más. Nunca pensé que una charla sin ningún plan terminaría convirtiéndose en un recuerdo tan especial para mí. A veces, las cosas más bonitas simplemente suceden.', foto: '', icono: 'i-estrella' },
  { fecha: '22 de Marzo del 2026', titulo: 'Nuestra primera salida', texto: 'Fuimos a esa cafetería que siempre recordaré con mucho cariño, porque fue la primera vez que hablamos en persona. Por fin pude ver tus ojitos, notar lo nervioso que estabas y compartir contigo una conversación cara a cara. Disfruté mucho ese momento, escucharte, mirarte y conocer un poquito más de ti. Al terminar nuestra salida, me demostraste lo caballero que eres, preocupándote por mí y asegurándote de que llegara bien a casa. Puede parecer un día cualquiera, pero para mí fue el comienzo de un recuerdo que siempre llevaré conmigo.', foto: '', icono: 'i-corazon' },
  { fecha: '08 de Setiembre del 2026', titulo: 'El día que empezamos', texto: 'Y llegó el día en que nuestros caminos se unieron de una manera aún más especial. Fue un día diferente a los demás, porque me pediste que fuera tu novia. No sabes lo bonito que fue escuchar tus palabras, ver todo lo que habías preparado y sentir lo sincero que eras al expresar lo que sentías por mí. Fue un momento muy especial, porque desde ese día comenzamos a escribir nuestra propia historia, ahora de la mano y con muchos momentos por compartir. Me hizo mucha ilusión saber que ambos queríamos darnos la oportunidad de construir algo bonito juntos.', foto: '', icono: 'i-campana' },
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
