const tabs = Array.from(document.querySelectorAll('[data-tab]'));
const panels = Array.from(document.querySelectorAll('[data-panel]'));

function activate(target) {
  for (const tab of tabs) {
    const active = tab === target;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  }
  for (const panel of panels) {
    panel.hidden = panel.dataset.panel !== target.dataset.tab;
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => activate(tab));
}

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const target = document.querySelector(button.dataset.copy);
    const value = target?.textContent?.trim() ?? '';
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = '已复制';
      setTimeout(() => {
        button.textContent = '复制';
      }, 1500);
    } catch {
      button.textContent = '复制失败';
    }
  });
});

const menuButton = document.querySelector('[data-menu]');
if (menuButton) {
  const menu = document.querySelector(menuButton.dataset.menu);
  menuButton.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = menu.hidden;
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (event) => {
    if (!menu.hidden && !menu.contains(event.target)) {
      menu.hidden = true;
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const gallery = document.querySelector('#feature-gallery');
const expand = document.querySelector('[data-expand-gallery]');
expand?.addEventListener('click', () => {
  const limited = gallery.classList.toggle('limited');
  expand.textContent = limited ? '展开全部截图' : '收起截图';
});

const featureButtons = Array.from(document.querySelectorAll('[data-feature]'));
const featurePanels = Array.from(document.querySelectorAll('[data-feature-panel]'));
for (const button of featureButtons) {
  button.addEventListener('click', () => {
    for (const item of featureButtons) item.classList.toggle('is-active', item === button);
    for (const panel of featurePanels) panel.hidden = panel.dataset.featurePanel !== button.dataset.feature;
  });
}
