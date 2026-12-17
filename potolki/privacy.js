(() => {
  const styles = document.createElement('style');
  styles.textContent = `
    #privacy-dialog {
      width: min(44rem, calc(100% - 2rem));
      max-height: 85vh;
      max-height: 85dvh;
      margin: auto;
      padding: 0;
      overflow: auto;
      overscroll-behavior: contain;
      border: 1px solid #6c5632;
      background: #121316;
      color: #f5f3ee;
      box-shadow: 0 0 44px #e5a93c20;
    }
    #privacy-dialog::backdrop {
      background: #0c0d10c9;
      backdrop-filter: blur(5px);
    }
    #privacy-dialog .privacy-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: .75rem;
      padding: clamp(1.25rem, 5vw, 2.5rem);
      border-bottom: 1px solid #6c5632;
    }
    #privacy-dialog h2 {
      margin: .4rem 0 0;
      font-size: clamp(1.45rem, 4vw, 2.35rem);
      line-height: 1.12;
      letter-spacing: -.025em;
    }
    #privacy-dialog .privacy-brand {
      margin: 0;
      color: #e5a93c;
      font-size: .75rem;
      font-weight: 700;
      letter-spacing: .12em;
      text-transform: uppercase;
    }
    #privacy-dialog .privacy-close {
      display: grid;
      flex: 0 0 2.75rem;
      width: 2.75rem;
      height: 2.75rem;
      place-items: center;
      padding: 0;
      border: 1px solid #6c5632;
      background: transparent;
      color: #f5f3ee;
      font: inherit;
      font-size: 1.6rem;
      line-height: 1;
      cursor: pointer;
    }
    #privacy-dialog .privacy-close:hover {
      border-color: #e5a93c;
      color: #e5a93c;
    }
    #privacy-dialog .privacy-close:focus-visible,
    #privacy-dialog a:focus-visible {
      outline: 2px solid #e5a93c;
      outline-offset: 3px;
    }
    #privacy-dialog .privacy-body {
      padding: clamp(1.25rem, 5vw, 2.5rem);
      color: #dbd7cf;
      font-size: .95rem;
      line-height: 1.65;
    }
    #privacy-dialog .privacy-body h3 {
      margin: 1.4rem 0 .4rem;
      color: #f5f3ee;
      font-size: 1.05rem;
      line-height: 1.4;
    }
    #privacy-dialog .privacy-body p { margin: 0 0 .8rem; }
    #privacy-dialog .privacy-body p:last-child { margin-bottom: 0; }
    #privacy-dialog .privacy-body a { color: #e5a93c; text-decoration: underline; }
    #privacy-dialog .privacy-edition { font-size: .82rem; }
  `;

  const policy = `
    <p class="privacy-edition">Редакция от 17.12.2026</p>
    <p>Политика описывает, как студия «ЛюменПотолок 48» (г. Липецк) обрабатывает персональные данные посетителей сайта и клиентов, которые обращаются за расчётом, консультацией или замером. Правила обработки основаны на Федеральном законе от 27.07.2006 № 152-ФЗ «О персональных данных».</p>
    <h3>Какие данные обрабатываются и зачем</h3>
    <p>При обращении студия обрабатывает сведения, которые вы указываете сами. Это имя, телефон или идентификатор аккаунта, содержание сообщения, параметры помещения, выбранное освещение и подарок. Эти данные нужны, чтобы подготовить и уточнить смету, ответить на вопросы и согласовать условия выезда на замер. Если вы решите заключить договор, необходимые данные также могут обрабатываться для его заключения и исполнения.</p>
    <h3>Как работает форма на сайте</h3>
    <p>Калькулятор формирует черновик в вашем браузере. Поля формы не сохраняются сайтом в базе данных. Вы можете скопировать черновик и самостоятельно отправить его студии в Telegram. Ссылка на чат открывается без данных из формы. Telegram обрабатывает данные в соответствии со своей <a href="https://telegram.org/privacy" target="_blank" rel="noopener noreferrer">политикой конфиденциальности</a>. Вы также можете обратиться по телефону.</p>
    <h3>Основания и порядок обработки</h3>
    <p>Для ответа на заявку данные обрабатываются на основании вашего согласия. Если применимо, основаниями также служат заключение или исполнение договора и обязанности, установленные законом. Работа с заявкой может включать получение, запись, хранение, уточнение, использование для связи, удаление и уничтожение данных с помощью электронных средств или вручную. Данные не публикуются и не используются для рекламной рассылки по этому согласию.</p>
    <h3>Хранение и защита</h3>
    <p>Студия ограничивает доступ к сообщениям и сведениям из заявок кругом лиц, которым они нужны для ответа и организации работ. Данные хранятся до достижения цели обработки или отзыва согласия. При прекращении обработки студия уничтожает свои копии данных в порядке и сроки статьи 21 Федерального закона № 152-ФЗ. Если закон или договор даёт самостоятельное основание для дальнейшей обработки, данные хранятся в пределах этого основания.</p>
    <h3>Ваши права и контакты</h3>
    <p>Вы можете запросить сведения об обработке ваших данных, попросить уточнить, заблокировать или удалить их, а также отозвать согласие. Для обращения используйте телефон <a href="tel:+74742714835">+7 (4742) 71-48-35</a> или отправьте сообщение в чат студии <a href="https://t.me/+79205144835" target="_blank" rel="noopener noreferrer">+7 (920) 514-48-35</a>. Вы вправе обратиться в Роскомнадзор или в суд.</p>
  `;

  const consent = `
    <p class="privacy-edition">Редакция от 17.12.2026</p>
    <p>Я добровольно даю студии «ЛюменПотолок 48» (г. Липецк) согласие на обработку данных, которые укажу в заявке. Это моё имя, телефон, идентификатор аккаунта, параметры расчёта и сведения, которые я сообщу в переписке.</p>
    <p>Цель обработки состоит в том, чтобы ответить на мой запрос, уточнить смету и согласовать замер. Согласие охватывает получение, запись, хранение, уточнение, использование, удаление и уничтожение этих данных с помощью электронных средств и вручную.</p>
    <p>Я могу отозвать согласие, обратившись по номеру <a href="tel:+74742714835">+7 (4742) 71-48-35</a> или отправив сообщение в <a href="https://t.me/+79205144835" target="_blank" rel="noopener noreferrer">чат студии</a>. Согласие действует до завершения обработки заявки либо до его отзыва. Студия может продолжить обработку при наличии иного основания, предусмотренного Федеральным законом № 152-ФЗ.</p>
    <p>Поставив отметку в поле согласия, я могу подготовить черновик заявки и по своему выбору отправить его студии в Telegram.</p>
  `;

  const dialog = document.createElement('dialog');
  dialog.id = 'privacy-dialog';
  dialog.setAttribute('aria-labelledby', 'privacy-dialog-title');
  dialog.innerHTML = `
    <header class="privacy-header">
      <div>
        <p class="privacy-brand">ЛюменПотолок 48 · Липецк</p>
        <h2 id="privacy-dialog-title"></h2>
      </div>
      <button class="privacy-close" type="button" aria-label="Закрыть">×</button>
    </header>
    <div class="privacy-body"></div>
  `;

  document.head.append(styles);
  document.body.append(dialog);

  const title = dialog.querySelector('h2');
  const body = dialog.querySelector('.privacy-body');
  const closeButton = dialog.querySelector('.privacy-close');
  let openingControl;

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest('[data-policy]');
    if (!trigger || dialog.open) return;

    event.preventDefault();
    openingControl = trigger;
    const showConsent = trigger.dataset.policy === 'consent';
    title.textContent = showConsent ? 'Согласие на обработку персональных данных' : 'Политика конфиденциальности';
    body.innerHTML = showConsent ? consent : policy;
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  closeButton.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    if (openingControl?.isConnected) openingControl.focus({ preventScroll: true });
    openingControl = undefined;
  });
})();
