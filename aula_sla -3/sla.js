const listItems = document.querySelectorAll('.myli');

listItems.forEach(li => {
  const submenu = li.querySelector('.secondUl');

 
    li.addEventListener('mouseover', () => {
      submenu.classList.add('ativo');
    });

    li.addEventListener('mouseleave', () => {
      submenu.classList.remove('ativo');
    });
  
});