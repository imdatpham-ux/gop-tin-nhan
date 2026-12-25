const reload = document.getElementById('reload');
const bar = document.getElementById('notices');
const buttons = new Map();
reload.onclick = () => gop.reload();

function select(id) {
  document.querySelector('[aria-current]')?.removeAttribute('aria-current');
  buttons.get(id).setAttribute('aria-current', 'page');
  gop.show(id);
}

gop.onNotices((notices) => {
  bar.replaceChildren(...notices.map(({ id, count, text }) => {
    const chip = document.createElement('button');
    chip.textContent = `${buttons.get(id).textContent} (${count}) ${text}`;
    chip.title = text;
    chip.onclick = () => select(id);
    return chip;
  }));
});

gop.apps().then((apps) => {
  for (const { id, name } of apps) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => select(id);
    buttons.set(id, button);
    reload.before(button);
  }
  select(apps[0].id);
});
