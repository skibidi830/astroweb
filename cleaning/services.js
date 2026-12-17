{
  const calculator = document.querySelector('#calc');
  const type = calculator.querySelector('#svc-type');
  const area = calculator.querySelector('#svc-area');
  const areaValue = calculator.querySelector('#svc-area-value');
  const total = calculator.querySelector('#svc-total');
  const estimateSummary = calculator.querySelector('#svc-estimate-summary');
  const extras = [...calculator.querySelectorAll('[data-svc-extra]')];
  const rubles = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  });

  function updateEstimate() {
    const option = type.selectedOptions[0];
    const size = Number(area.value);
    const selectedExtras = extras.filter(input => input.checked);
    const basePrice = Math.max(size * Number(option.dataset.rate), Number(option.dataset.minimum));
    const extraPrice = selectedExtras.reduce((sum, input) => sum + Number(input.value), 0);
    const price = rubles.format(basePrice + extraPrice);
    const areaLabel = `${size} м²`;
    const serviceSummary = `${option.textContent} · ${areaLabel}`;

    areaValue.textContent = areaLabel;
    area.setAttribute('aria-valuetext', areaLabel);
    total.textContent = price;
    estimateSummary.textContent = serviceSummary;

    const extraSummary = selectedExtras.map(input => input.dataset.svcExtra);
    return [serviceSummary, ...extraSummary, price].join(' · ');
  }

  area.addEventListener('input', updateEstimate);
  type.addEventListener('change', updateEstimate);
  extras.forEach(input => input.addEventListener('change', updateEstimate));

  document.querySelectorAll('[data-svc-select]').forEach(link => {
    link.addEventListener('click', () => {
      type.value = link.dataset.svcSelect;
      updateEstimate();
    });
  });

  document.querySelector('[data-svc-upholstery]').addEventListener('click', () => {
    window.book('Химчистка мебели · от 1 990 ₽ за предмет');
  });

  calculator.querySelector('[data-svc-book]').addEventListener('click', () => {
    window.book(updateEstimate());
  });

  updateEstimate();
}
