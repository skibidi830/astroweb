(() => {
  const key = 'berrylab-cart-v1';
  const number = new Intl.NumberFormat('ru-RU');
  const money = (value) => number.format(value) + ' ₽';
  let items = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) {
      items = saved.filter(({ name, price, quantity } = {}) =>
        typeof name === 'string' && Number.isSafeInteger(price) && price > 0 &&
        Number.isSafeInteger(quantity) && quantity > 0);
    }
  } catch {
    // The cart still works when storage is disabled.
  }

  document.body.insertAdjacentHTML('beforeend', 
    '<dialog class="berry-dialog berry-drawer" id="berry-cart" aria-labelledby="berry-cart-title">' +
    '<div class="berry-dialog-inner">' +
    '<header class="berry-dialog-header"><div><p class="berry-dialog-kicker">BERRYLAB / ЗАКАЗ</p>' +
    '<h2 id="berry-cart-title">Ваша корзина</h2></div>' +
    '<button class="berry-close" type="button" aria-label="Закрыть корзину">×</button></header>' +
    '<p class="berry-cart-message" role="status"></p><ul class="berry-cart-list"></ul>' +
    '<form class="berry-checkout" method="dialog" autocomplete="off" hidden>' +
    '<div class="berry-cart-total"><span>Итого</span><strong aria-live="polite"></strong></div>' +
    '<h3>Оформление заказа</h3>' +
    '<p class="berry-demo-note">Демо-режим. Используйте вымышленные данные. Оплата и доставка в демо отключены.</p>' +
    '<div class="berry-field-grid">' +
    '<label>Имя<input required name="customer" placeholder="Например, Анна" pattern=".*\\S.*" maxlength="80"></label>' +
    '<label>Телефон<input required name="phone" type="tel" inputmode="tel" placeholder="+7 900 000-00-00" ' +
    'pattern="\\+?(?:[\\s\\(\\)\\-]*[0-9]){10,15}[\\s\\(\\)\\-]*" title="Укажите телефон из 10–15 цифр" maxlength="22"></label>' +
    '</div><label>Адрес доставки<input required name="address" placeholder="Улица, дом, квартира" pattern=".*\\S.*" maxlength="180"></label>' +
    '<div class="berry-consent">' +
    '<label><input type="checkbox" name="consent" required>' +
    '<span>Я согласен с политикой конфиденциальности и обработкой персональных данных</span></label>' +
    '<div class="berry-consent-links"><a href="#berry-policy">Политика конфиденциальности</a>' +
    '<a href="#berry-consent">Текст согласия</a></div></div>' +
    '<button class="berry-checkout-submit" type="submit" disabled>Оформить демозаказ <span aria-hidden="true">↗</span></button>' +
    '</form></div></dialog>' +
    '<dialog class="berry-dialog berry-legal" id="berry-policy" aria-labelledby="berry-policy-title">' +
    '<article class="berry-dialog-inner"><header class="berry-dialog-header"><div>' +
    '<p class="berry-dialog-kicker">BERRYLAB / КОНФИДЕНЦИАЛЬНОСТЬ</p>' +
    '<h2 id="berry-policy-title">Политика конфиденциальности</h2></div>' +
    '<button class="berry-close" type="button" aria-label="Закрыть политику">×</button></header>' +
    '<p>Эта политика описывает работу демонстрационной витрины BERRYLAB с учётом Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных».</p>' +
    '<h3>Сведения в форме</h3><p>Имя, номер телефона и адрес доставки используются в открытой вкладке для проверки полей и прохождения демонстрационного оформления. ' +
    'Витрина не передаёт эти сведения на сервер или третьим лицам и не сохраняет их в хранилище браузера. Используйте вымышленные сведения.</p>' +
    '<h3>Корзина и срок хранения</h3><p>Браузер может сохранить на этом устройстве список товаров, цены и количество. ' +
    'Эти сведения сохраняются до удаления позиций или очистки данных сайта. Содержимое полей формы сбрасывается при закрытии корзины или завершении демозаказа.</p>' +
    '<h3>Управление сведениями</h3><p>Вы можете изменить или удалить введённые сведения прямо в форме, снять галочку согласия до оформления и очистить корзину. ' +
    'При переходе на внешний ресурс действуют правила соответствующего сервиса.</p>' +
    '</article></dialog>' +
    '<dialog class="berry-dialog berry-legal" id="berry-consent" aria-labelledby="berry-consent-title">' +
    '<article class="berry-dialog-inner"><header class="berry-dialog-header"><div>' +
    '<p class="berry-dialog-kicker">BERRYLAB / СОГЛАСИЕ</p><h2 id="berry-consent-title">Согласие на обработку данных</h2></div>' +
    '<button class="berry-close" type="button" aria-label="Закрыть согласие">×</button></header>' +
    '<p>Устанавливая галочку в форме, я добровольно соглашаюсь на использование введённых имени, телефона и адреса в открытой вкладке ' +
    'для проверки полей и завершения демонстрационного заказа. Сведения формы обрабатываются локально и не передаются получателям.</p>' +
    '<p>Согласие действует до завершения демозаказа или закрытия корзины. До завершения я могу отозвать его, сняв галочку. ' +
    'Введённые сведения можно очистить, закрыв корзину.</p></article></dialog>'
  );

  const cart = document.querySelector('#berry-cart');
  const policy = document.querySelector('#berry-policy');
  const consent = document.querySelector('#berry-consent');
  const list = cart.querySelector('.berry-cart-list');
  const message = cart.querySelector('.berry-cart-message');
  const form = cart.querySelector('.berry-checkout');
  const checkbox = form.elements.consent;
  const submit = form.querySelector('button[type="submit"]');
  const total = form.querySelector('.berry-cart-total strong');

  function updateCheckout() {
    submit.disabled = !items.length || !checkbox.checked;
  }

  function render() {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('[data-count]').forEach((badge) => {
      badge.textContent = count;
    });
    list.replaceChildren();
    items.forEach((item, index) => {
      const row = document.createElement('li');
      row.className = 'berry-cart-row';
      row.innerHTML =
        '<div class="berry-cart-product"><strong></strong><small></small></div>' +
        '<div class="berry-quantity"><button type="button" data-step="-1">−</button>' +
        '<span></span><button type="button" data-step="1">+</button></div><b></b>';
      row.dataset.index = index;
      row.querySelector('strong').textContent = item.name;
      row.querySelector('small').textContent = money(item.price) + ' / шт.';
      row.querySelector('.berry-quantity span').textContent = item.quantity;
      row.querySelector('[data-step="-1"]').setAttribute('aria-label',
        (item.quantity === 1 ? 'Удалить ' : 'Уменьшить количество: ') + item.name);
      row.querySelector('[data-step="1"]').setAttribute('aria-label', 'Увеличить количество: ' + item.name);
      row.querySelector('b').textContent = money(item.price * item.quantity);
      list.append(row);
    });
    form.hidden = !items.length;
    total.textContent = money(items.reduce((sum, item) => sum + item.price * item.quantity, 0));
    updateCheckout();
  }

  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      // The current selection remains available for this visit.
    }
    message.textContent = items.length ? '' : 'Корзина пока пуста.';
    render();
  }

  function show(dialog) {
    if (!dialog.open) dialog.showModal();
  }

  [cart, policy, consent].forEach((dialog) => {
    dialog.querySelector('.berry-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });
  form.querySelectorAll('.berry-consent-links a').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      show(link.hash === '#berry-policy' ? policy : consent);
    });
  });
  cart.addEventListener('close', () => {
    form.reset();
    updateCheckout();
    message.textContent = items.length ? '' : 'Корзина пока пуста.';
  });
  list.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-step]');
    if (!button) return;
    const index = Number(button.closest('li').dataset.index);
    const step = Number(button.dataset.step);
    items[index].quantity += step;
    const removed = items[index].quantity === 0;
    if (removed) items.splice(index, 1);
    persist();
    if (!items.length) form.reset();
    const nextRow = list.children[Math.min(index, items.length - 1)];
    const focusTarget = nextRow?.querySelector('[data-step="' + (removed ? 1 : step) + '"]');
    (focusTarget ?? cart.querySelector('.berry-close')).focus();
  });
  checkbox.addEventListener('change', updateCheckout);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!items.length || !checkbox.checked || !form.reportValidity()) return;
    form.reset();
    items = [];
    persist();
    message.textContent = 'Демозаказ оформлен. Данные не отправлены, оплата не списана.';
    cart.querySelector('.berry-close').focus();
  });

  window.openCart = () => {
    render();
    show(cart);
  };
  window.openPolicy = () => show(policy);
  window.addItem = (name, price) => {
    if (typeof name !== 'string' || !name.trim() || !Number.isSafeInteger(price) || price <= 0) return;
    const item = items.find((entry) => entry.name === name && entry.price === price);
    if (item) item.quantity += 1;
    else items.push({ name, price, quantity: 1 });
    persist();
    show(cart);
  };
  message.textContent = items.length ? '' : 'Корзина пока пуста.';
  render();
})();
