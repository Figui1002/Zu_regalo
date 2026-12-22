/* Nieve y luces navideñas */
(function () {
  'use strict';

  const luces = document.getElementById('luces');
  const colores = ['#f2cd6b', '#e0485c', '#7fd6a0', '#fff6e3'];
  for (let i = 0; i < 18; i++) {
    const foco = document.createElement('i');
    foco.style.setProperty('--c', colores[i % colores.length]);
    foco.style.setProperty('--d', (i % 4) * 0.35 + 's');
    luces.appendChild(foco);
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lienzo = document.getElementById('nieve');
  const ctx = lienzo.getContext('2d');
  let ancho, alto, copos;

  function preparar() {
    ancho = lienzo.width = window.innerWidth;
    alto = lienzo.height = window.innerHeight;
    const cantidad = Math.min(110, Math.round(ancho / 9));
    copos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      r: Math.random() * 2.6 + 0.8,
      v: Math.random() * 0.8 + 0.35,
      f: Math.random() * Math.PI * 2
    }));
  }

  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto);
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.beginPath();
    for (const c of copos) {
      c.y += c.v;
      c.f += 0.01;
      c.x += Math.sin(c.f) * 0.4;
      if (c.y > alto) { c.y = -5; c.x = Math.random() * ancho; }
      ctx.moveTo(c.x + c.r, c.y);
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    }
    ctx.fill();
    requestAnimationFrame(dibujar);
  }

  window.addEventListener('resize', preparar);
  preparar();
  dibujar();
})();
