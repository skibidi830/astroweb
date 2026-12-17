(() => {
  const phone = '+79205054877';
  const visiblePhone = '+7 (920) 505-48-77';
  const orderItems = [];
  const prices = new Intl.NumberFormat('ru-RU');
  const money = (amount) => `${prices.format(amount)} ₽`;

  const dialogs = document.createElement('div');
  dialogs.innerHTML = `
    <dialog class="flora-dialog flora-cart" aria-labelledby="flora-cart-title">
      <header class="flora-dialog-head">
        <h2 id="flora-cart-title">Ваша корзина</h2>
        <form method="dialog"><button class="flora-close" aria-label="Закрыть корзину">×</button></form>
      </header>
      <div class="flora-items"></div>
      <form class="flora-checkout" autocomplete="off" hidden>
        <p class="flora-total"><span>Букеты</span><strong></strong></p>
        <p class="flora-note">Студия подтвердит наличие, время и стоимость доставки после получения сообщения.</p>
        <div class="flora-fields">
          <label>Ваше имя<input name="customer" autocomplete="name" required maxlength="70"></label>
          <label>Ваш телефон<input name="telephone" type="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required maxlength="25"></label>
          <label class="flora-wide">Адрес доставки в Липецке<input name="address" autocomplete="street-address" required maxlength="160" placeholder="Улица, дом, квартира"></label>
          <label class="flora-wide">Пожелания к доставке <small>необязательно</small><textarea name="note" rows="2" maxlength="240" placeholder="Желаемое время или комментарий для флориста"></textarea></label>
        </div>
        <div class="flora-agreement">
          <label><input name="agreement" type="checkbox" required> <span>Я согласен с политикой конфиденциальности и обработкой персональных данных</span></label>
          <div class="flora-legal-links">
            <button type="button" class="flora-text-button" data-legal="policy">Политика конфиденциальности</button>
            <button type="button" class="flora-text-button" data-legal="consent">Согласие на обработку данных</button>
          </div>
        </div>
        <button class="flora-primary" type="submit" disabled>Подготовить заказ</button>
        <div class="flora-draft" hidden>
          <p>Проверьте текст и отправьте его студии. Онлайн-оплата не требуется.</p>
          <textarea aria-label="Текст заказа" rows="5" readonly></textarea>
          <div class="flora-draft-actions">
            <a class="flora-primary flora-send" href="sms:${phone}">Открыть SMS</a>
            <button type="button" class="flora-text-button flora-copy">Скопировать текст</button>
          </div>
          <p class="flora-note" role="status"></p>
          <p class="flora-note">Если приложение SMS не открылось, отправьте скопированный текст на ${visiblePhone}.</p>
        </div>
      </form>
    </dialog>
    <dialog class="flora-dialog flora-legal" aria-labelledby="flora-legal-title">
      <header class="flora-dialog-head">
        <h2 id="flora-legal-title"></h2>
        <form method="dialog"><button class="flora-close" aria-label="Закрыть документ">×</button></form>
      </header>
      <div class="flora-legal-body"></div>
    </dialog>
  `;
  document.body.append(dialogs);

  const cart = dialogs.querySelector('.flora-cart');
  const legal = dialogs.querySelector('.flora-legal');
  const checkout = cart.querySelector('.flora-checkout');
  const items = cart.querySelector('.flora-items');
  const total = cart.querySelector('.flora-total strong');
  const prepare = checkout.querySelector('[type=submit]');
  const draft = checkout.querySelector('.flora-draft');
  const draftText = draft.querySelector('textarea');
  const draftStatus = draft.querySelector('[role=status]');

  const legalContent = {
    policy: {
      title: 'Политика конфиденциальности',
      body: `
        <p>Эта политика описывает работу с данными при оформлении заказа в студии авторской флористики LUMIÈRE FLORA, г. Липецк. Для вопросов о данных, запросов и отзыва согласия используйте номер <a href="tel:${phone}">${visiblePhone}</a>.</p>
        <h3>Какие данные и зачем используются</h3>
        <p>Имя, номер телефона, адрес, состав заказа и указанные вами пожелания нужны, чтобы уточнить заказ, связаться с вами, собрать букет и согласовать доставку. Указывайте только сведения, необходимые для заказа. Правовые основания обработки определяются согласием, заключением и исполнением договора и требованиями закона.</p>
        <h3>Как обрабатываются данные</h3>
        <p>Сайт формирует черновик в текущей вкладке. Ввод в форму сам по себе не передаёт данные студии. Студия получает данные, когда вы отправляете ей сообщение. Сведения, необходимые для доставки, могут быть предоставлены исполнителю доставки в пределах её задачи. Передача в иных случаях осуществляется при наличии предусмотренного законом основания.</p>
        <h3>Хранение и защита</h3>
        <p>Доступ к сведениям заказа ограничивается лицами, которым они нужны для его исполнения. Данные хранятся в течение срока, необходимого для оформления, исполнения заказа и урегулирования связанных обращений. После достижения целей обработки сведения удаляются в срок, установленный законом, если их дальнейшее хранение не предусмотрено договором или законом.</p>
        <h3>Ваши права</h3>
        <p>Вы можете узнать, какие данные о вас обрабатываются, потребовать уточнения, блокирования или удаления данных при наличии законных оснований и отозвать согласие. Вы также вправе обратиться в Роскомнадзор или в суд. Права и порядок обращения определены <a href="https://www.consultant.ru/document/cons_doc_LAW_61801/">Федеральным законом № 152-ФЗ «О персональных данных»</a>.</p>
      `
    },
    consent: {
      title: 'Согласие на обработку персональных данных',
      body: `
        <p>Устанавливая отметку согласия в корзине, я разрешаю студии LUMIÈRE FLORA, г. Липецк, обрабатывать сведения, которые отправлю для заказа. В них могут входить моё имя, телефон, адрес доставки, состав заказа и пожелания.</p>
        <p>Согласие предоставляется для связи со мной, согласования, сборки и доставки букета. Разрешённые действия включают получение, запись, хранение, уточнение, использование, предоставление необходимых для доставки сведений её исполнителю и удаление данных. Для обработки могут использоваться средства автоматизации.</p>
        <p>Согласие действует до достижения указанных целей или до отзыва. Отозвать его можно, обратившись по номеру <a href="tel:${phone}">${visiblePhone}</a>. При наличии другого законного основания студия вправе продолжать обработку в пределах такого основания.</p>
      `
    }
  };

  function showLegal(kind) {
    const document = legalContent[kind];
    legal.querySelector('h2').textContent = document.title;
    legal.querySelector('.flora-legal-body').innerHTML = document.body;
    if (!legal.open) legal.showModal();
  }

  function hideDraft() {
    draft.hidden = true;
    draftText.value = '';
    draftStatus.textContent = '';
    draft.querySelector('.flora-send').href = `sms:${phone}`;
  }

  function syncSubmit() {
    prepare.disabled = !checkout.elements.agreement.checked || orderItems.length === 0;
  }

  function quantityButton(text, title, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.setAttribute('aria-label', title);
    button.addEventListener('click', action);
    return button;
  }

  function renderItems() {
    const count = orderItems.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = String(count);
    items.replaceChildren();
    checkout.hidden = count === 0;
    total.textContent = money(orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0));
    syncSubmit();
    hideDraft();
    if (count === 0) {
      const empty = document.createElement('p');
      empty.className = 'flora-empty';
      empty.textContent = 'Здесь появятся выбранные букеты.';
      items.append(empty);
      return;
    }

    orderItems.forEach((item, index) => {
      const row = document.createElement('article');
      row.className = 'flora-item';
      const caption = document.createElement('div');
      const name = document.createElement('h3');
      name.textContent = item.name;
      caption.append(name);
      if (item.details) {
        const detail = document.createElement('p');
        detail.textContent = item.details;
        caption.append(detail);
      }

      const quantity = document.createElement('div');
      quantity.className = 'flora-quantity';
      const number = document.createElement('span');
      number.textContent = String(item.quantity);
      function change(delta) {
        item.quantity += delta;
        if (item.quantity === 0) orderItems.splice(index, 1);
        renderItems();
        const nextRow = items.children[Math.min(index, items.children.length - 1)];
        (nextRow?.querySelector(delta > 0 ? 'button:last-child' : 'button') || cart.querySelector('.flora-close')).focus();
      }
      quantity.append(
        quantityButton('−', `Убавить количество: ${item.name}`, () => change(-1)),
        number,
        quantityButton('+', `Добавить ещё: ${item.name}`, () => change(1))
      );
      const subtotal = document.createElement('strong');
      subtotal.className = 'flora-subtotal';
      subtotal.textContent = money(item.price * item.quantity);
      row.append(caption, quantity, subtotal);
      items.append(row);
    });
  }

  window.addItem = (name, price, details = '') => {
    const existing = orderItems.find((item) => item.name === name && item.price === price && item.details === details);
    if (existing) existing.quantity += 1;
    else orderItems.push({ name, price, details, quantity: 1 });
    window.openCart();
  };
  window.openCart = () => {
    renderItems();
    if (!cart.open) cart.showModal();
    cart.scrollTop = 0;
  };
  window.openPolicy = () => showLegal('policy');

  checkout.querySelectorAll('[data-legal]').forEach((button) => {
    button.addEventListener('click', () => showLegal(button.dataset.legal));
  });
  const telephone = checkout.elements.telephone;
  checkout.addEventListener('input', () => {
    telephone.setCustomValidity('');
    syncSubmit();
    hideDraft();
  });
  cart.addEventListener('close', () => {
    checkout.reset();
    telephone.setCustomValidity('');
    syncSubmit();
    hideDraft();
  });
  [cart, legal].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  checkout.addEventListener('submit', (event) => {
    event.preventDefault();
    if (prepare.disabled) return;
    if (telephone.value.replace(/\D/g, '').length < 10) {
      telephone.setCustomValidity('Введите номер телефона с кодом.');
      telephone.reportValidity();
      return;
    }
    const form = checkout.elements;
    for (const field of [form.customer, form.address]) {
      field.value = field.value.trim();
    }
    if (!checkout.reportValidity()) return;

    const lines = orderItems.map(({ name, quantity, price, details }) =>
      `• ${name} × ${quantity} — ${money(price * quantity)}${details ? ` (${details})` : ''}`);
    const message = [
      'Здравствуйте! Хочу заказать букет в LUMIÈRE FLORA.',
      ...lines,
      `Стоимость букетов — ${total.textContent}.`,
      `Имя — ${form.customer.value}.`,
      `Телефон — ${telephone.value.trim()}.`,
      `Доставка в Липецке — ${form.address.value}.`,
      form.note.value.trim() ? `Комментарий — ${form.note.value.trim()}.` : '',
      'Подтвердите, пожалуйста, наличие и условия доставки.'
    ].filter(Boolean).join('\n');
    const smsSeparator = /iPad|iPhone|iPod/.test(navigator.userAgent) ? '&' : '?';
    draftText.value = message;
    draft.querySelector('.flora-send').href = `sms:${phone}${smsSeparator}body=${encodeURIComponent(message)}`;
    draft.hidden = false;
    draftText.focus();
  });

  draft.querySelector('.flora-copy').addEventListener('click', async () => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(draftText.value);
      else {
        draftText.select();
        if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
      }
      if (!draft.hidden) draftStatus.textContent = 'Текст скопирован.';
    } catch {
      if (draft.hidden) return;
      draftText.select();
      draftStatus.textContent = 'Текст выделен. Скопируйте его с помощью клавиатуры или меню устройства.';
    }
  });
  renderItems();
})();

