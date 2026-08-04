document.addEventListener('DOMContentLoaded', () => {
  const botonMenu = document.querySelector('.boton-menu');
  const menuPrincipal = document.querySelector('.menu-principal');
  const enlacesMenu = document.querySelectorAll('.menu-principal a:not(.enlace-padre)');

  if (botonMenu && menuPrincipal) {
    botonMenu.addEventListener('click', () => {
      menuPrincipal.classList.toggle('activo');
      
      // Actualiza atributo para accesibilidad
      const estaDesplegado = menuPrincipal.classList.contains('activo');
      botonMenu.setAttribute('aria-expanded', estaDesplegado);
    });

    // Cerrar automáticamente al hacer clic en un enlace que no sea el submenú
    enlacesMenu.forEach(enlace => {
      enlace.addEventListener('click', () => {
        menuPrincipal.classList.remove('activo');
        botonMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }
});