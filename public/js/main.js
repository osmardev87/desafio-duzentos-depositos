const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('#nav-links');

menu.addEventListener('click', function() {
  menu.classList.toggle('is-active'); // Opcional: para animar o ícone X
  menuLinks.classList.toggle('active'); // Abre/Fecha o menu
});