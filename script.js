document.addEventListener('DOMContentLoaded', function() {
    const navToggler = document.querySelector('.nav-toggler');
    const aside      = document.querySelector('.aside');
  
    navToggler.addEventListener('click', function() {
      aside.classList.toggle('open');
    });
  });
  