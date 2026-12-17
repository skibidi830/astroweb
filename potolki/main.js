const find = selector => document.querySelector(selector);
find('.foot').append(find('.reach').cloneNode(true));
const menu = find('#menu');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  find('.burger').setAttribute('aria-expanded', open);
}
find('.burger').onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.onclick = () => toggleMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});

const slides = document.querySelectorAll('.photos img');
const captions = ['Гостиная / Световые линии', 'Спальня / Парящий потолок', 'Кухня / Теневой профиль'];
let slide = 0;
document.querySelectorAll('.slider button').forEach((button, index) => {
  button.onclick = () => {
    slides[slide].classList.remove('active');
    slide = (slide + (index ? 1 : -1) + slides.length) % slides.length;
    slides[slide].classList.add('active');
    find('.slider b').textContent = '0' + (slide + 1);
    find('.slider i').style.setProperty('--progress', (slide + 1) * 100 / slides.length + '%');
    find('.slider span').textContent = captions[slide];
  };
});

const solutions = [
  ['shadow', 'Узкий теневой зазор отделяет полотно от стены. По периметру остаётся ровная тёмная линия без декоративной вставки.', '1 250'],
  ['lines', 'Встроенные линии дают равномерный свет, а светильники на треке можно повернуть к рабочему столу или картине.', '1 520'],
  ['float', 'Скрытая лента мягко освещает стены по периметру. Вечером её можно включить отдельно от основного света.', '1 390'],
  ['classic', 'Матовое полотно напоминает окрашенный потолок. Сатин слегка отражает свет и меняет оттенок в течение дня.', '950']
];
const tabs = [...document.querySelectorAll('.tabs button')];
const panel = find('.picture');
function selectSolution(index) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', i === index);
    tab.tabIndex = i === index ? 0 : -1;
  });
  const [photo, description, price] = solutions[index];
  panel.setAttribute('aria-labelledby', tabs[index].id);
  find('.picture img').src = 'images/' + photo + '.jpg';
  find('.picture img').alt = tabs[index].textContent;
  find('.picture p').textContent = description;
  find('.picture strong').textContent = 'от ' + price + ' ₽/м²';
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    panel.animate([{opacity:.3}, {opacity:1}], {duration:400});
  }
}
tabs.forEach((tab, i) => {
  tab.id = 'solution-' + i;
  tab.onclick = () => selectSolution(i);
  tab.onkeydown = event => {
    if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const next = (i + (event.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    selectSolution(next);
  };
});
selectSolution(0);
