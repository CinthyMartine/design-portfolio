const galeria = document.getElementById('galeria');
const contenedorMedia = galeria.querySelector('.galeria-media');
const textoDescripcion = galeria.querySelector('.galeria-descripcion');
const textoContador = galeria.querySelector('.galeria-contador');
const botonCerrar = galeria.querySelector('.galeria-cerrar');
const botonAnterior = galeria.querySelector('.galeria-anterior');
const botonSiguiente = galeria.querySelector('.galeria-siguiente');
console.log('galeria.js cargado');

let figuras = [];
let indice = 0;
let botonQueAbrio = null;

function mostrarFigura() {
  const figura = figuras[indice];
  const media = figura.querySelector('img, video').cloneNode(true);

  media.removeAttribute('loading');
  if (media.tagName === 'VIDEO') {
    media.controls = true;
    media.muted = false;
  }

  contenedorMedia.replaceChildren(media);
  textoDescripcion.textContent = figura.querySelector('figcaption').textContent;

  // Con una sola imagen no hacen falta flechas ni contador
  const hayVarias = figuras.length > 1;
  botonAnterior.hidden = !hayVarias;
  botonSiguiente.hidden = !hayVarias;
  textoContador.hidden = !hayVarias;
  textoContador.textContent = `${indice + 1} / ${figuras.length}`;
}

function cambiar(paso) {
  indice = (indice + paso + figuras.length) % figuras.length;
  mostrarFigura();
}

function abrir(proyecto, boton) {
  figuras = [...proyecto.querySelectorAll('figure')];
  indice = 0;
  botonQueAbrio = boton;
  mostrarFigura();
  galeria.hidden = false;
  document.body.classList.add('galeria-abierta');
  botonCerrar.focus();
}

function cerrar() {
  galeria.hidden = true;
  contenedorMedia.replaceChildren(); // detiene los videos
  document.body.classList.remove('galeria-abierta');
  if (botonQueAbrio) botonQueAbrio.focus();
}

document.querySelectorAll('button.proyecto-abrir').forEach((boton) => {
  boton.addEventListener('click', () => abrir(boton.closest('.proyecto'), boton));
});

botonCerrar.addEventListener('click', cerrar);
botonAnterior.addEventListener('click', () => cambiar(-1));
botonSiguiente.addEventListener('click', () => cambiar(1));

// Cierra al hacer clic en el fondo oscuro
galeria.addEventListener('click', (e) => {
  if (e.target === galeria) cerrar();
});

// Teclado: Esc cierra y las flechas cambian de imagen
document.addEventListener('keydown', (e) => {
  if (galeria.hidden) return;
  if (e.key === 'Escape') cerrar();
  if (figuras.length > 1 && e.key === 'ArrowLeft') cambiar(-1);
  if (figuras.length > 1 && e.key === 'ArrowRight') cambiar(1);
});