const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const themeIcon = themeToggle?.querySelector('img');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light'){
  body.classList.add('light-theme');
  if(themeIcon){
    themeIcon.src = '/assets/images/dark-mode.png';
    themeIcon.alt = 'dark-mode-image';
  }
}

themeToggle?.addEventListener('click', ()=>{
  body.classList.toggle('light-theme');

  const isLight = body.classList.contains('light-theme');
  localStorage.setItem('theme',isLight?'light':'dark');

  if(themeIcon){
    themeIcon.src=isLight
    ? 'assets/images/dark-mode.png'
    : 'assets/images/light-mode.png'
    themeIcon.alt = isLight ? 'dark-mode-image' : 'light-mode-image';
  }
});
