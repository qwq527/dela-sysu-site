const tabs = Array.from(document.querySelectorAll('[data-tab]'));
const panels = Array.from(document.querySelectorAll('[data-panel]'));
const previewArea = document.querySelector('#screenshots');

function activate(tab) {
  for (const item of tabs) {
    const active = item === tab;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', String(active));
  }
  for (const panel of panels) {
    panel.hidden = panel.dataset.panel !== tab.dataset.tab;
  }
}

let index = Math.max(
  0,
  tabs.findIndex((tab) => tab.classList.contains('is-active')),
);
let timer;

function startAuto() {
  if (tabs.length < 2) return;
  stopAuto();
  timer = setInterval(() => {
    index = (index + 1) % tabs.length;
    activate(tabs[index]);
  }, 4000);
}

function stopAuto() {
  if (timer) clearInterval(timer);
  timer = undefined;
}

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    stopAuto();
    index = tabs.indexOf(tab);
    activate(tab);
  });
}

if (previewArea) {
  previewArea.addEventListener('mouseenter', stopAuto);
  previewArea.addEventListener('mouseleave', startAuto);
}

startAuto();

const copyButton = document.querySelector('[data-copy-sha]');
copyButton?.addEventListener('click', async () => {
  const value = document.querySelector('#sha-value')?.textContent?.trim() ?? '';
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    copyButton.textContent = '已复制';
    setTimeout(() => {
      copyButton.textContent = '复制';
    }, 1500);
  } catch {
    copyButton.textContent = '复制失败';
  }
});
document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const target = document.querySelector(button.dataset.copy);
    const value = target?.textContent?.trim() ?? '';
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = '已复制';
      setTimeout(() => { button.textContent = '复制'; }, 1500);
    } catch {
      button.textContent = '复制失败';
    }
  });
});
