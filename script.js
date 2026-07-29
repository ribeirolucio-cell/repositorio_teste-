// 1. Alternar Modo Claro / Modo Escuro
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  if (document.body.classList.contains('dark-mode')) {
    themeToggleBtn.textContent = '☀️ Modo Claro';
  } else {
    themeToggleBtn.textContent = '🌙 Modo Escuro';
  }
});

// 2. Sistema de Curtidas nos Artigos
const likeButtons = document.querySelectorAll('.btn-like');

likeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const likeCountSpan = button.querySelector('.like-count');
    let currentLikes = parseInt(likeCountSpan.textContent);
    
    // Incrementa a curtida
    likeCountSpan.textContent = currentLikes + 1;
    
    // Efeito visual temporário
    button.style.backgroundColor = '#e8f5e9';
    setTimeout(() => {
      button.style.backgroundColor = 'transparent';
    }, 300);
  });
});

//