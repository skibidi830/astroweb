(() => {
  const root = document.querySelector('#sections');
  if (!root) return;

  const ingredients = [
    ['Фермерское молоко А2', 'Основа нежного вкуса и густой текстуры.', '<path d="M25 5h14m-12 0v12L17 29v24a6 6 0 0 0 6 6h18a6 6 0 0 0 6-6V29L37 17V5M17 36c12 6 17-6 30 0"/>'],
    ['Отборные ягоды', 'Шоковая заморозка сохраняет вкус спелых ягод.', '<path d="M32 21c-11-8-27-4-25 11 2 12 16 24 24 28 8-4 23-16 25-28 2-15-13-19-24-11Zm0 0c-1-12 6-16 15-15-1 8-5 12-15 15Zm0 0C24 19 20 14 19 7c7 0 12 5 13 14ZM20 33h.1m23 0h.1M26 44h.1m11 1h.1"/>'],
    ['Живые пробиотики', 'Йогуртовые культуры ферментируют молоко.', '<path d="M31 13a19 19 0 0 1 19 19v3a19 19 0 0 1-38 0v-3a19 19 0 0 1 19-19Zm0 0V6M18 18l-5-5m30 5 5-5M12 30H5m45 0h9M15 45l-6 5m38-5 6 5M31 54v6M25 28h.1m12 0h.1M25 38q6 8 12 0"/>'],
    ['0% добавленного сахара', 'Сладость ягод и фруктов. Без консервантов.', '<circle cx="32" cy="32" r="25"/><path d="M17 47 47 17"/><circle cx="23" cy="23" r="4"/><circle cx="41" cy="41" r="4"/>']
  ];

  const sets = [
    {name: 'Дегустационный сет', size: '4 баночки · все вкусы', price: 990, flavors: [0, 1, 2, 3], className: 'berry-set-featured'},
    {name: 'Ягодная классика', size: '4 баночки · клубника и черника', price: 990, flavors: [0, 1], className: 'berry-set-berries'},
    {name: 'Манго и фисташка', size: '4 смузи-боула · манго и фисташка', price: 990, flavors: [2, 3], className: 'berry-set-fruit'}
  ];

  const heading = (eyebrow, title) => `<header class="berry-section-heading"><p class="berry-kicker">${eyebrow}</p><h2>${title}</h2></header>`;
  const rating = `<span class="berry-stars" role="img" aria-label="5 из 5">
    ${Array.from({length: 5}, (_, i) => `<span style="--delay:${i * 45}ms">★</span>`).join('')}
  </span>`;
  root.innerHTML = `
    <section class="berry-section berry-composition" id="composition">
      <div class="berry-shell">
        ${heading('01 / Состав', 'Только то, что<br>делает вкус.')}
        <div class="berry-ingredients">
          ${ingredients.map(([title, detail, icon]) => `<article class="berry-ingredient">
            <div class="berry-glare" aria-hidden="true"></div>
            <svg class="berry-ingredient-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>
            <h3>${title}</h3><p>${detail}</p>
          </article>`).join('')}
        </div>
        <div class="berry-nutrition">
          <div><h3>КБЖУ</h3><p>На 100 г · пример для клубники и мяты</p></div>
          <dl><div><dt>Энергия</dt><dd>126 ккал</dd></div><div><dt>Белки</dt><dd>7 г</dd></div><div><dt>Жиры</dt><dd>6 г</dd></div><div><dt>Углеводы</dt><dd>11 г</dd></div></dl>
        </div>
      </div>
    </section>
    <section class="berry-section berry-process" id="process">
      <div class="berry-shell">
        ${heading('02 / Рецептура', 'Как мы создаём вкус')}
        <div class="berry-process-grid">
          <div class="berry-section-art" aria-hidden="true">
            <svg viewBox="0 0 640 590">
              <defs>
                <linearGradient id="berry-layer-jam"><stop stop-color="#6b0630"/><stop offset=".46" stop-color="#d83263"/><stop offset="1" stop-color="#740e3d"/></linearGradient>
                <linearGradient id="berry-layer-cream"><stop stop-color="#d8a996"/><stop offset=".43" stop-color="#fff5df"/><stop offset="1" stop-color="#d9aaa1"/></linearGradient>
                <linearGradient id="berry-layer-oats"><stop stop-color="#68300d"/><stop offset=".43" stop-color="#be7939"/><stop offset="1" stop-color="#623013"/></linearGradient>
                <radialGradient id="berry-layer-jam-top" cy=".35"><stop stop-color="#ff8892"/><stop offset=".68" stop-color="#c82051"/><stop offset="1" stop-color="#8f123e"/></radialGradient>
                <radialGradient id="berry-layer-shadow"><stop stop-color="#2a0a18" stop-opacity=".8"/><stop offset="1" stop-color="#2a0a18" stop-opacity="0"/></radialGradient>
              </defs>
              <ellipse cx="320" cy="527" rx="242" ry="48" fill="url(#berry-layer-shadow)"/>
              <g class="berry-layer" data-depth=".32">
                <path d="M112 415h416l-20 62c-13 39-106 62-188 62s-175-23-188-62Z" fill="url(#berry-layer-oats)"/>
                <ellipse cx="320" cy="415" rx="208" ry="61" fill="#c6884f"/>
                ${Array.from({length: 110}, (_, i) => {
                  const angle = i * 2.39996;
                  const radius = Math.sqrt((i + 1) / 110);
                  const x = 320 + Math.cos(angle) * radius * 195;
                  const y = 415 + Math.sin(angle) * radius * 53;
                  return `<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="${4 + i % 8}" ry="${3 + i % 4}" fill="${['#75421d','#edac60','#965928','#ffc885'][i % 4]}" transform="rotate(${i * 13} ${x.toFixed(2)} ${y.toFixed(2)})"/>`;
                }).join('')}
              </g>
              <g class="berry-layer" data-depth="-.08">
                <path d="M89 251h462l-18 83c-10 42-119 67-213 67s-203-25-213-67Z" fill="url(#berry-layer-cream)"/>
                <ellipse cx="320" cy="251" rx="231" ry="66" fill="#fff3df"/>
                <path d="M145 253c45-54 226-69 307-12 64 45-146 61-191 42-59-25 73-64 155-37" fill="none" stroke="#e9c8b7" stroke-width="8" stroke-linecap="round" opacity=".8"/>
              </g>
              <g class="berry-layer" data-depth="-.5">
                <path d="M78 129h484l-8 39c-7 38-126 72-234 72s-227-34-234-72Z" fill="url(#berry-layer-jam)"/>
                <ellipse cx="320" cy="129" rx="242" ry="66" fill="url(#berry-layer-jam-top)"/>
                <path d="M112 125c41-35 179-66 331-37m-168 92c68 9 166-4 214-24" fill="none" stroke="#fbb0aa" stroke-width="6" stroke-linecap="round" opacity=".57"/>
                ${Array.from({length: 22}, (_, i) => {
                  const angle = i * 2.39996;
                  const radius = Math.sqrt((i + 1) / 22);
                  return `<ellipse cx="${320 + Math.cos(angle) * radius * 211}" cy="${129 + Math.sin(angle) * radius * 48}" rx="${7 + i % 8}" ry="${4 + i % 5}" fill="${['#7f1639','#a51a41','#ee6874'][i % 3]}"/>`;
                }).join('')}
              </g>
            </svg>
          </div>
          <ol class="berry-recipe">
            <li><span>01</span><div><h3>Ягодный конфитюр</h3><p>Томим ягоды небольшими партиями, чтобы сохранить их свежую кислинку.</p></div></li>
            <li><span>02</span><div><h3>Греческий йогурт</h3><p>Отцеживаем сыворотку до густой, сливочной текстуры.</p></div></li>
            <li><span>03</span><div><h3>Хрустящая гранола</h3><p>Запекаем овсяные хлопья до золотистого цвета и укладываем на дно.</p></div></li>
          </ol>
        </div>
      </div>
    </section>
    <section class="berry-section berry-sets" id="sets">
      <div class="berry-shell">
        ${heading('03 / Каталог', 'Попробуйте наборами')}
        <div class="berry-set-grid">
          ${sets.map(({name, size, price, flavors, className}, index) => `
            <article class="berry-set ${className}">
              <button class="berry-pack" type="button" aria-label="Открыть коробку «${name}»" aria-expanded="false">
                <span class="berry-pack-lid" aria-hidden="true"><span>BERRYLAB</span></span>
                <span class="berry-pack-jars" aria-hidden="true">${flavors.map((flavor, position) => `<span data-jar="${flavor}" data-jar-id="set-${index}-${position}"></span>`).join('')}</span>
                <span class="berry-pack-front" aria-hidden="true">BERRYLAB</span>
              </button>
              <div class="berry-set-info">
                <div><h3>${name}</h3><p>${size}</p></div>
                <button class="berry-set-buy" type="button" data-buy="${index}" aria-label="Добавить набор «${name}» за ${price} рублей">${price} ₽ <span aria-hidden="true">+</span></button>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>
    <section class="berry-section berry-reviews" id="reviews">
      <div class="berry-shell">
        ${heading('04 / Отзывы · примеры для демонстрации', 'Что говорят<br>о вкусе')}
        <div class="berry-review-grid">
          <figure class="berry-review">${rating}<blockquote>«Клубника как с дачи, а йогурт такой густой, что ложка стоит. Больше всего понравилась свежая мята.»</blockquote><figcaption>Анна</figcaption></figure>
          <figure class="berry-review">${rating}<blockquote>«Взяли сет на четверых. Все хотели попробовать чернику, а в итоге поделили последнюю фисташку.»</blockquote><figcaption>Мария</figcaption></figure>
          <figure class="berry-review">${rating}<blockquote>«Манго с маракуйей приятно кислит. И отдельный плюс за гранолу, которая правда хрустит.»</blockquote><figcaption>Илья</figcaption></figure>
        </div>
      </div>
    </section>
    <section class="berry-section berry-delivery" id="delivery">
      <div class="berry-shell berry-delivery-grid">
        ${heading('05 / Доставка', 'Из холодильника<br>к вашему столу')}
        <div><p>Для перевозки охлаждённых йогуртов и смузи-боулов используем термосумки. Доставка доступна в деморежиме, без отправки и оплаты заказа.</p><button class="berry-delivery-button" type="button" data-delivery-cart>Открыть корзину <span aria-hidden="true">↗</span></button></div>
      </div>
    </section>`;

  function showProducts() {
    if (typeof window.product !== 'function') return;
    root.querySelectorAll('[data-jar]').forEach((jar) => {
      jar.innerHTML = window.product(Number(jar.dataset.jar), jar.dataset.jarId);
    });
  }
  showProducts();
  if (typeof window.product !== 'function') window.addEventListener('load', showProducts, {once: true});

  root.addEventListener('click', (event) => {
    const buyButton = event.target.closest('[data-buy]');
    const pack = event.target.closest('.berry-pack');
    if (buyButton) {
      const {name, price} = sets[Number(buyButton.dataset.buy)];
      window.addItem?.(name, price);
    }
    if (pack) {
      const opening = pack.getAttribute('aria-expanded') === 'false';
      pack.setAttribute('aria-expanded', String(opening));
      pack.setAttribute('aria-label', pack.getAttribute('aria-label').replace(/^(Открыть|Закрыть)/, opening ? 'Закрыть' : 'Открыть'));
    }
    if (event.target.closest('[data-delivery-cart]')) window.openCart?.();
  });

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!motion.matches) {
    const art = root.querySelector('.berry-section-art');
    const layers = [...art.querySelectorAll('.berry-layer')];
    let active = false;
    let frame = 0;
    function paintLayers() {
      frame = 0;
      if (!active || motion.matches) return;
      const rect = art.getBoundingClientRect();
      const delta = Math.min(115, Math.max(-100, window.innerHeight * .5 - (rect.top + rect.height * .5)));
      layers.forEach((layer) => layer.style.transform = `translateY(${delta * Number(layer.dataset.depth)}px)`);
    }
    const updateLayers = () => {
      if (active && !frame) frame = requestAnimationFrame(paintLayers);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting;
        updateLayers();
      }, {rootMargin: '120px'}).observe(art);
      const reviewObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting) return;
          target.classList.remove('berry-reveal');
          observer.unobserve(target);
        });
      }, {threshold: .12});
      root.querySelectorAll('.berry-review').forEach((review) => {
        review.classList.add('berry-reveal');
        reviewObserver.observe(review);
      });
    } else {
      active = true;
    }
    window.addEventListener('scroll', updateLayers, {passive: true});
    window.addEventListener('resize', updateLayers, {passive: true});
    updateLayers();
  }

  if (!motion.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    root.querySelectorAll('.berry-ingredient').forEach((card) => {
      let rect;
      card.addEventListener('pointerenter', () => {
        rect = card.getBoundingClientRect();
        card.classList.add('berry-tilting');
      });
      card.addEventListener('pointermove', ({clientX, clientY}) => {
        if (!rect || motion.matches) return;
        const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
        card.style.setProperty('--tilt-x', `${(.5 - y) * 13}deg`);
        card.style.setProperty('--tilt-y', `${(x - .5) * 13}deg`);
        card.style.setProperty('--glare-x', `${x * 100}%`);
        card.style.setProperty('--glare-y', `${y * 100}%`);
      });
      card.addEventListener('pointerleave', () => {
        rect = undefined;
        card.classList.remove('berry-tilting');
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }
})();


