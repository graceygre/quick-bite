const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');
const navClose = document.getElementById('nav-close');
const navOverlay = document.getElementById('nav-overlay');

function openMenu(){
  mainNav.classList.add('open');
  navOverlay.classList.add('show');
  document.body.classList.add('menu-open');
  menuToggle.setAttribute('aria-expanded', 'true');
}

function closeMenu(){
  mainNav.classList.remove('open');
  navOverlay.classList.remove('show');
  document.body.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false')
}

menuToggle.addEventListener('click', openMenu);
mainNav.addEventListener('click',closeMenu);
navOverlay.addEventListener('click', closeMenu)

document.addEventListener('keydown', (event)=>{
  if (event.key === 'Escape'){
    closeMenu();
  }
});

document.querySelectorAll('.nav-link').forEach((link) =>{
link.addEventListener('click', closeMenu);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768){
    closeMenu();
  }
});