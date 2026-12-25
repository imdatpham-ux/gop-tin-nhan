const reload = document.getElementById('reload');
reload.onclick = () => gop.reload();

gop.apps().then((apps) => {
  for (const { id, name } of apps) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => {
      document.querySelector('[aria-current]')?.removeAttribute('aria-current');
      button.setAttribute('aria-current', 'page');
      gop.show(id);
    };
    reload.before(button);
  }
  document.querySelector('nav button').click();
});
