// ====== CERRAR MENÚ HAMBURGUESA AUTOMÁTICAMENTE DESPUÉS DE HACER CLICK EN UN LINK ======
// Este script se ejecuta cuando el DOM está completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  // Obtén el elemento del menú colapsable
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  // Obtén todos los links del menú
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
  // Para cada link, agrega un event listener
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      // Verifica si el menú tiene la clase 'show' (está abierto)
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        // Usa Bootstrap's Collapse API para cerrar el menú
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: false // No hace toggle, solo cierra
        });
        bsCollapse.hide(); // Cierra el menú de forma suave
      }
    });
  });
});
