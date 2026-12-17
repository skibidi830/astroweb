(() => {
  const section = document.querySelector('#calc');
  if (!section) return;

  const rooms = [
    { name: 'Квартира целиком', base: 990, setup: 4200 },
    { name: 'Гостиная / спальня', base: 950, setup: 2800 },
    { name: 'Кухня / санузел', base: 1100, setup: 3300 },
    { name: 'Загородный дом', base: 1050, setup: 4500 },
  ];
  const lights = [
    { name: 'Точечные светильники', base: 220 },
    { name: 'Световые линии', base: 570 },
    { name: 'Люстра + подсветка', base: 360 },
  ];
  const gifts = ['Светильники в подарок', 'Скидка 15% на полотно'];
  const titles = ['Какое у вас помещение?', 'Какая площадь потолка?', 'Какой свет вам ближе?', 'Ориентировочная смета'];
  const format = new Intl.NumberFormat('ru-RU');

  function radioOptions(name, options) {
    return options.map((option, i) => `
      <label class="quiz-option">
        <input type="radio" name="${name}" value="${i}" ${i === 0 ? 'checked' : ''}>
        <span>${option}</span>
      </label>`).join('');
  }

  section.setAttribute('aria-labelledby', 'quiz-title');
  section.innerHTML = `
    <div class="quiz-layout">
      <div class="quiz-intro">
        <p class="quiz-kicker">Калькулятор</p>
        <h2 id="quiz-title">Рассчитайте<br>свой потолок</h2>
        <p class="quiz-description">Четыре коротких шага, чтобы узнать ориентировочную стоимость с монтажом и выбрать подарок.</p>
        <div class="quiz-estimate-note">
          <svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 5.5h18v13H3zM6 5.5v4m4-4v3m4-3v4m4-4v3" stroke="currentColor" stroke-width="1.25"/>
          </svg>
          <span>Бесплатный замер по Липецку</span>
        </div>
      </div>
      <form class="quiz-form">
        <div class="quiz-progress-header">
          <span class="quiz-counter">Шаг 1 из 4</span>
          <span class="quiz-percentage" aria-hidden="true">25%</span>
        </div>
        <progress class="quiz-progress" value="1" max="4" aria-label="Прогресс расчёта"></progress>
        <h3 class="quiz-question" id="quiz-question" tabindex="-1">${titles[0]}</h3>
        <fieldset class="quiz-step" aria-labelledby="quiz-question">
          <div class="quiz-options">${radioOptions('room', rooms.map(({ name }) => name))}</div>
        </fieldset>
        <fieldset class="quiz-step" aria-labelledby="quiz-question" hidden disabled>
          <label for="quiz-area" class="quiz-area-label">Площадь</label>
          <output class="quiz-area-value" for="quiz-area">35 м²</output>
          <input class="quiz-area" id="quiz-area" type="range" min="10" max="120" value="35">
          <div class="quiz-area-limits" aria-hidden="true"><span>10 м²</span><span>120 м²</span></div>
        </fieldset>
        <fieldset class="quiz-step" aria-labelledby="quiz-question" hidden disabled>
          <div class="quiz-options">${radioOptions('light', lights.map(({ name }) => name))}</div>
        </fieldset>
        <fieldset class="quiz-step" aria-labelledby="quiz-question" hidden disabled>
          <output class="quiz-price" aria-label="Ориентировочная стоимость"></output>
          <p class="quiz-fine-print">Смета включает полотно, профиль, выбранное освещение и монтаж. Точную цену уточним после замера.</p>
          <fieldset class="quiz-gifts">
            <legend>Ваш подарок</legend>
            <div class="quiz-options">${radioOptions('gift', gifts)}</div>
          </fieldset>
          <label class="quiz-field" for="quiz-phone">Телефон для фиксации цены</label>
          <input class="quiz-phone" type="tel" id="quiz-phone" name="phone" placeholder="+7 (___) ___-__-__"
            autocomplete="tel" maxlength="24" required>
          <div class="quiz-consent">
            <label>
              <input type="checkbox" name="consent" required>
              <span>Я согласен с политикой конфиденциальности и обработкой персональных данных</span>
            </label>
            <button type="button" class="quiz-policy" data-policy>Политика конфиденциальности</button>
            <button type="button" class="quiz-policy" data-policy="consent">Текст согласия на обработку данных</button>
          </div>
          <p class="quiz-fine-print">Подготовим сообщение. Его можно скопировать и самостоятельно отправить в Telegram.</p>
        </fieldset>
        <div class="quiz-actions">
          <button type="button" class="quiz-button quiz-back" hidden>← Назад</button>
          <button type="button" class="quiz-button quiz-next"><span>Далее</span><span aria-hidden="true">↗</span></button>
          <button type="submit" class="quiz-button quiz-submit" hidden disabled>
            <span>Зафиксировать цену</span><span aria-hidden="true">↗</span>
          </button>
        </div>
        <div class="quiz-draft" hidden>
          <label class="quiz-field" for="quiz-message">Черновик заявки</label>
          <textarea id="quiz-message" rows="5" readonly></textarea>
          <p class="quiz-fine-print" role="status"></p>
          <div class="quiz-draft-actions">
            <button type="button" class="quiz-button quiz-copy">Скопировать</button>
            <a class="quiz-button" href="https://t.me/+79205144835" target="_blank" rel="noopener noreferrer">Открыть Telegram ↗</a>
          </div>
        </div>
      </form>
    </div>`;

  const form = section.querySelector('.quiz-form');
  const pages = Array.from(form.querySelectorAll('.quiz-step'));
  const heading = form.querySelector('.quiz-question');
  const next = form.querySelector('.quiz-next');
  const back = form.querySelector('.quiz-back');
  const submit = form.querySelector('.quiz-submit');
  const area = form.querySelector('#quiz-area');
  const areaValue = form.querySelector('.quiz-area-value');
  const price = form.querySelector('.quiz-price');
  const phone = form.elements.phone;
  const consent = form.elements.consent;
  const draft = form.querySelector('.quiz-draft');
  const draftText = form.querySelector('#quiz-message');
  const draftStatus = draft.querySelector('[role="status"]');
  let step = 0;

  function getQuote() {
    const room = rooms[Number(form.elements.room.value)];
    const light = lights[Number(form.elements.light.value)];
    const gift = Number(form.elements.gift.value);
    const size = Number(area.value);
    const canvasDiscount = gift === 1 ? 450 * 0.15 * size : 0;
    const total = room.setup + (room.base + light.base) * size - canvasDiscount;
    const min = Math.round(total / 100) * 100;
    const max = Math.round(total * 1.18 / 100) * 100;
    return { room, light, gift, size, estimate: `${format.format(min)}–${format.format(max)} ₽` };
  }

  function updateArea() {
    areaValue.textContent = `${area.value} м²`;
    const percent = (Number(area.value) - Number(area.min)) / (Number(area.max) - Number(area.min)) * 100;
    area.style.setProperty('--quiz-fill', `${percent}%`);
  }

  function showStep(index) {
    step = index;
    draft.hidden = true;
    pages.forEach((page, i) => {
      page.hidden = i !== index;
      page.disabled = page.hidden;
    });
    const last = index === pages.length - 1;
    heading.textContent = titles[index];
    form.querySelector('.quiz-counter').textContent = `Шаг ${index + 1} из ${pages.length}`;
    form.querySelector('.quiz-percentage').textContent = `${(index + 1) / pages.length * 100}%`;
    form.querySelector('.quiz-progress').value = index + 1;
    back.hidden = index === 0;
    next.hidden = last;
    next.firstElementChild.textContent = index === pages.length - 2 ? 'Узнать стоимость' : 'Далее';
    submit.hidden = !last;
    submit.disabled = !last || !consent.checked;
    if (last) price.textContent = getQuote().estimate;
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().top < 90) heading.scrollIntoView({ block: 'center' });
  }

  area.addEventListener('input', updateArea);
  updateArea();
  next.addEventListener('click', () => showStep(step + 1));
  back.addEventListener('click', () => showStep(step - 1));
  form.addEventListener('change', (event) => {
    if (event.target.name === 'gift') price.textContent = getQuote().estimate;
    if (event.target === consent) submit.disabled = !consent.checked;
    draft.hidden = true;
  });
  phone.addEventListener('input', () => {
    phone.setCustomValidity('');
    draft.hidden = true;
  });

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draftText.value);
      draftStatus.textContent = 'Сообщение скопировано. Вставьте его в чате и отправьте.';
    } catch {
      draftText.focus();
      draftText.select();
      draftStatus.textContent = 'Скопируйте текст из поля и вставьте его в чате Telegram.';
    }
  }

  form.querySelector('.quiz-copy').addEventListener('click', copyDraft);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (step !== pages.length - 1 || !consent.checked) return;
    const digits = phone.value.replace(/\D/g, '');
    if (!/^(?:[78])?\d{10}$/.test(digits)) {
      phone.setCustomValidity('Введите номер телефона из 10 цифр или номер с кодом +7.');
      phone.reportValidity();
      return;
    }

    const { room, light, gift, size, estimate } = getQuote();
    const message = [
      'Здравствуйте! Хочу записаться на замер и уточнить цену потолка.',
      `Помещение: ${room.name}`,
      `Площадь: ${size} м²`,
      `Освещение: ${light.name}`,
      `Смета: ${estimate}`,
      `Подарок: ${gifts[gift]}`,
      `Телефон: ${phone.value.trim()}`,
      'Я согласен на обработку персональных данных для ответа на заявку (редакция от 17.12.2026).',
    ].join('\n');
    draftText.value = message;
    draft.hidden = false;
    draftText.focus();
    copyDraft();
  });
})();
