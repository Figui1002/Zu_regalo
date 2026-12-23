/* =====================================================
   TEXTOS EDITABLES: carta, calendario, tarjetas y mensaje final
   ===================================================== */
const CARTA = {
  saludo: 'Amor de mi vida:',
  parrafos: [
    'Esta Navidad quise prepararte algo diferente y especial para ti, para hacerte recordar lo mucho que significas para mí.',
    'Gracias por estar conmigo en todo momento, por hacer que mis dias sean los mejores, aunque a veces me hagas renegar. Incluso cuando el tiempo es corto es el mejor si es a tu lado.',
    'Deseo que esta Navidad te llene de paz y alegría, que el nuevo año te acerque a tus sueños y que sigamos celebrando juntos muchos momentos más.'
  ],
  firma: 'Con todo mi amor'
};

/* Una línea por día: [título, mensaje, dibujo] */
const CALENDARIO = [
  ['Para empezar', 'Este calendario tiene 24 pedacitos de cariño para ti.', 'i-estrella'],
  ['Tu sonrisa', 'Tu sonrisa es de mis luces favoritas, incluso más que las del árbol.', 'i-corazon'],
  ['Vale por un abrazo', 'Canjeable por un abrazo largo, sin fecha de vencimiento.', 'i-regalo'],
  ['Un deseo', 'Deseo que nunca te falten motivos para sonreír.', 'i-estrella'],
  ['Gracias', 'Gracias por preguntarme cómo estoy y quedarte a escuchar la respuesta.', 'i-carta'],
  ['Campanita', 'Cada vez que suene una campanita, recuerda que alguien te quiere mucho.', 'i-campana'],
  ['Vale por un chocolate', 'Un chocolate caliente juntos, con conversación incluida.', 'i-regalo'],
  ['Mi lugar favorito', 'No importa el plan: mi parte favorita es compartirlo contigo.', 'i-corazon'],
  ['Admiración', 'Admiro el esfuerzo que pones en lo que te importa.', 'i-estrella'],
  ['Recuerdo', 'Piensa en la primera vez que nos reímos juntos. Yo quiero muchas más.', 'i-fotos'],
  ['Mensaje del reno', 'El reno me pidió decirte que estás en la lista de los buenos.', 'i-reno'],
  ['Vale por una película', 'Tú eliges la película y yo me acomodo a tu lado.', 'i-regalo'],
  ['Tu paciencia', 'Gracias por tenerme paciencia en los días difíciles.', 'i-corazon'],
  ['Un árbol', 'Como un árbol, quiero que lo nuestro crezca con raíces firmes.', 'i-arbol'],
  ['Pequeños detalles', 'Los mensajes de buenos días también son regalos.', 'i-carta'],
  ['Vale por un paseo', 'Una caminata juntos para mirar las luces navideñas.', 'i-regalo'],
  ['Confianza', 'Contigo puedo ser yo, y eso vale muchísimo.', 'i-corazon'],
  ['Brindis', 'Brindo por lo que hemos vivido y por lo que todavía falta.', 'i-campana'],
  ['Para tus sueños', 'Quiero verte cumplir tus metas y celebrar cada una.', 'i-estrella'],
  ['Nuestra foto', 'Vale por una foto nueva para nuestro álbum.', 'i-fotos'],
  ['Vale por tu antojo', 'Hoy se come lo que tú quieras.', 'i-regalo'],
  ['Calma', 'Que encuentres en mí un lugar tranquilo para descansar.', 'i-arbol'],
  ['Casi Navidad', 'El mejor regalo no cabe bajo el árbol: es tu compañía.', 'i-reno'],
  ['Nochebuena', 'Feliz Nochebuena, Juan. Te quiero mucho, hoy y siempre.', 'i-corazon']
];

const CUALIDADES = [
  ['Detallista', 'Recuerdas las cosas pequeñas y haces que me sienta especial.'],
  ['Amable', 'Tratas con cariño a quienes te rodean, y eso se nota.'],
  ['Caballero', 'Me cuidas y me respetas en cada gesto.'],
  ['Comprensivo', 'Me escuchas sin juzgar y buscas entenderme.'],
  // Cambia estas dos o agrega más copiando una línea
  ['Divertido', 'Tienes el don de sacarme una sonrisa.'],
  ['Mi compañero', 'Caminas a mi lado en los días buenos y malos.']
];

const MENSAJE_FINAL = {
  titulo: '¡Feliz Navidad, Amor mío!',
  texto: 'Este regalo termina aquí, pero nuestra historia sigue.',
  frase: 'Gracias por formar parte de mis días, por los momentos bonitos y también por seguir construyendo recuerdos conmigo. Esta Navidad, uno de mis regalos favoritos es tenerte en mi vida.'
};

/* Música: copia tu canción en assets/music/ con este nombre.
   Si no existe, suena una melodía original suave. */
const ARCHIVO_MUSICA = 'assets/music/Everybody Loves Somebody - Dean Martin _ Sub. Español(MP3_160K).mp3.mpeg';

(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto, clase) => {
    const el = document.createElement(etiqueta);
    if (texto) el.textContent = texto;
    if (clase) el.className = clase;
    return el;
  };
  // El almacenamiento puede estar bloqueado (modo privado)
  const leer = () => {
    try { return JSON.parse(localStorage.getItem('zu_casillas')) || []; } catch (e) { return []; }
  };
  const guardar = (v) => {
    try { localStorage.setItem('zu_casillas', JSON.stringify(v)); } catch (e) { /* sin guardado */ }
  };

  /* ---------- Navegación ---------- */
  let cambio;
  function irA() {
    const id = location.hash.slice(1) || 'portada';
    const destino = document.querySelector('.seccion#' + (window.CSS ? CSS.escape(id) : id)) || $('portada');
    const activa = document.querySelector('.seccion.activa');
    cerrarModal();
    clearTimeout(cambio);
    activa.classList.remove('saliendo');
    if (destino === activa) return;
    activa.classList.add('saliendo');
    cambio = setTimeout(() => {
      activa.classList.remove('activa', 'saliendo');
      destino.classList.add('activa');
      window.scrollTo(0, 0);
    }, 250);
  }
  window.addEventListener('hashchange', irA);

  /* ---------- Carta ---------- */
  const papel = $('cartaPapel');
  papel.appendChild(crear('h3', CARTA.saludo));
  CARTA.parrafos.forEach((p) => papel.appendChild(crear('p', p)));
  papel.appendChild(crear('p', CARTA.firma, 'firma'));

  let esperaCarta;
  $('sobre').addEventListener('click', () => {
    $('sobre').classList.add('abierto');
    clearTimeout(esperaCarta);
    esperaCarta = setTimeout(() => {
      $('sobre').hidden = true;
      papel.hidden = false;
      $('cerrarCarta').hidden = false;
    }, 1200);
  });
  $('cerrarCarta').addEventListener('click', () => {
    papel.hidden = true;
    $('cerrarCarta').hidden = true;
    $('sobre').hidden = false;
    $('sobre').classList.remove('abierto');
  });

  /* ---------- Calendario ---------- */
  let vistas = leer();
  let ultimaCasilla = null;

  function pintarContador() {
    $('contador').textContent = 'Abiertas: ' + vistas.length + ' de 24.';
  }
  CALENDARIO.forEach(([titulo, mensaje, dibujo], i) => {
    const dia = i + 1;
    const b = crear('button', String(dia), 'casilla');
    b.type = 'button';
    b.setAttribute('aria-label', 'Abrir casilla ' + dia);
    b.classList.toggle('vista', vistas.includes(dia));
    b.addEventListener('click', () => {
      $('modalTitulo').textContent = 'Día ' + dia + ': ' + titulo;
      $('modalTexto').textContent = mensaje;
      $('modalDibujo').setAttribute('href', '#' + dibujo);
      $('velo').hidden = false;
      $('cerrarModal').focus();
      ultimaCasilla = b;
      b.classList.add('vista');
      if (!vistas.includes(dia)) { vistas.push(dia); guardar(vistas); pintarContador(); }
    });
    $('casillas').appendChild(b);
  });
  pintarContador();

  function cerrarModal() {
    if ($('velo').hidden) return;
    $('velo').hidden = true;
    if (ultimaCasilla) ultimaCasilla.focus();
  }
  $('cerrarModal').addEventListener('click', cerrarModal);
  $('velo').addEventListener('click', (e) => { if (e.target === $('velo')) cerrarModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarModal(); });
  $('reiniciarCalendario').addEventListener('click', () => {
    vistas = [];
    guardar(vistas);
    document.querySelectorAll('.casilla').forEach((c) => c.classList.remove('vista'));
    pintarContador();
  });

  /* ---------- Tarjetas ---------- */
  CUALIDADES.forEach(([nombre, mensaje]) => {
    const t = crear('button', '', 'tarjeta');
    t.type = 'button';
    t.setAttribute('aria-pressed', 'false');
    const interior = crear('span', '', 'tarjeta-interior');
    const frente = crear('span', '', 'cara frente');
    frente.innerHTML = '<svg aria-hidden="true"><use href="#i-corazon"/></svg>';
    frente.appendChild(crear('span', 'Descúbreme'));
    const dorso = crear('span', '', 'cara dorso');
    dorso.appendChild(crear('strong', nombre));
    dorso.appendChild(crear('span', mensaje));
    interior.append(frente, dorso);
    t.appendChild(interior);
    t.addEventListener('click', () => {
      t.setAttribute('aria-pressed', String(t.classList.toggle('volteada')));
    });
    $('tarjetas').appendChild(t);
  });

  /* ---------- Regalo final ---------- */
  const final = $('mensajeFinal');
  final.appendChild(crear('h3', MENSAJE_FINAL.titulo));
  final.appendChild(crear('p', MENSAJE_FINAL.texto));
  final.appendChild(crear('blockquote', '«' + MENSAJE_FINAL.frase + '»'));
  $('caja').addEventListener('click', () => {
    const abierta = $('caja').classList.toggle('abierta');
    $('caja').setAttribute('aria-label', abierta ? 'Cerrar el regalo' : 'Abrir el regalo');
    $('ayudaRegalo').textContent = abierta ? 'Toca otra vez para cerrarlo' : 'Toca el regalo';
    final.hidden = !abierta;
  });

  /* ---------- Música ---------- */
  const boton = $('botonMusica');
  const audio = new Audio(ARCHIVO_MUSICA);
  audio.loop = true;
  audio.preload = 'none';
  let sonando = false, contexto = null, reloj = null, paso = 0;
  // Melodía original (frecuencias en Hz)
  const NOTAS = [523, 659, 784, 659, 880, 784, 659, 587, 523, 587, 659, 784, 698, 659, 587, 523];

  function nota() {
    const osc = contexto.createOscillator();
    const vol = contexto.createGain();
    const t = contexto.currentTime;
    osc.type = 'triangle';
    osc.frequency.value = NOTAS[paso++ % NOTAS.length];
    vol.gain.setValueAtTime(0.0001, t);
    vol.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    osc.connect(vol).connect(contexto.destination);
    osc.start(t);
    osc.stop(t + 1);
  }
  function melodia() {
    if (!sonando || reloj) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    contexto = contexto || new Ctx();
    contexto.resume();
    nota();
    reloj = setInterval(nota, 480);
  }
  function pintarBoton() {
    $('textoMusica').textContent = sonando ? 'Pausar' : 'Reproducir';
    $('iconoMusica').textContent = sonando ? '❚❚' : '♫';
    boton.setAttribute('aria-pressed', String(sonando));
  }
  boton.addEventListener('click', () => {
    sonando = !sonando;
    pintarBoton();
    if (sonando) {
      // En algunos celulares el contexto debe crearse dentro del toque
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) { contexto = contexto || new Ctx(); contexto.resume(); }
      audio.play().catch(() => melodia());
    } else {
      audio.pause();
      clearInterval(reloj);
      reloj = null;
    }
  });

  irA();
})();
