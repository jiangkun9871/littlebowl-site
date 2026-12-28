const dishes = [...document.querySelectorAll('.dish')];
const format = new Intl.NumberFormat(document.documentElement.lang);
const unit = document.documentElement.lang === 'en' ? 'kcal' : '大卡';

function recalculate() {
  let total = 0;
  for (const row of dishes) {
    const grams = Number(row.dataset.grams) * Number(row.querySelector('select').value);
    const energy = Math.round(grams * Number(row.dataset.kcal) / 100);
    row.querySelector('small').textContent = format.format(grams) + ' g · ' + energy + ' ' + unit;
    total += energy;
  }
  // The sun tracks the fraction of the sample lunch that was eaten.
  const full = dishes.reduce((sum, row) => sum + Math.round(row.dataset.grams * row.dataset.kcal / 100), 0);
  document.querySelector('.mini').style.setProperty('--level', (1 - total / full) * 57 + '%');
  document.getElementById('total').value = format.format(total);
}
document.querySelector('.calc').addEventListener('change', recalculate);
document.querySelector('#reset').addEventListener('click', () => {
  dishes.forEach(row => { row.querySelector('select').selectedIndex = 0; });
  recalculate();
});
recalculate();

const preview = document.querySelector('#example');
const topics = document.querySelectorAll('.topics details');
for (const topic of topics) {
  topic.addEventListener('toggle', () => {
    if (!topic.open) return;
    for (const other of topics) if (other !== topic) other.open = false;
    preview.src = new URL(topic.dataset.file, preview.src).href;
    preview.alt = topic.dataset.alt;
  });
}
