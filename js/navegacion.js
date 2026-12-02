const vistas = document.querySelectorAll('.vista');
const enlacesMenu = document.querySelectorAll('.nav-links a');

function mostrarVista() {
  const id = window.location.hash.slice(1) || 'inicio';
  const vista = document.getElementById(id);

  // Si el enlace no apunta a una sección, no hace nada
  if (!vista || !vista.classList.contains('vista')) return;

  vistas.forEach((v) => v.classList.toggle('activa', v === vista));

  enlacesMenu.forEach((enlace) => {
    enlace.classList.toggle('activo', enlace.getAttribute('href') === `#${id}`);
  });

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', mostrarVista);
mostrarVista();