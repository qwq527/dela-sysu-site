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
