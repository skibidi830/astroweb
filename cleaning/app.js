const find = selector => document.querySelector(selector);
const menu = find('#menu');
const burger = find('#burger');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.textContent = open ? '×' : '☰';
}
burger.onclick = () => toggleMenu(!menu.classList.contains('open'));
document.addEventListener('click', event => {
  if (!burger.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});
find('.compare input').oninput = event => {
  find('.compare').style.setProperty('--cut', event.target.value + '%');
};
document.querySelectorAll('a[href="#privacy"],a[href="#consent"]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    find(link.hash).showModal();
  };
});
const request = find('#request');
const {phone, customer, agree} = request.elements;
const draft = find('#draft');
let estimate = '';
window.book = summary => {
  estimate = summary;
  find('#estimate').textContent = summary;
  draft.hidden = true;
  find('#order').scrollIntoView({block:'center'});
  customer.focus({preventScroll:true});
};
function updateRequest() {
  request.querySelector('button').disabled = !agree.checked;
  draft.hidden = true;
  phone.setCustomValidity('');
}
request.oninput = updateRequest;
window.addEventListener('pageshow', updateRequest);
request.onsubmit = event => {
  event.preventDefault();
  if (!agree.checked) return;
  const number = phone.value.replace(/[\s()-]/g, '');
  if (!/^(?:\+?7|8)?\d{10}$/.test(number)) {
    phone.setCustomValidity('Введите номер телефона с кодом города или оператора');
    phone.reportValidity();
    return;
  }
  const message = [
    'Заявка на уборку', customer.value.trim(), phone.value, estimate,
    'Даю согласие на обработку персональных данных для ответа на заявку (редакция 1.0).'
  ].filter(Boolean).join('\n');
  draft.hidden = false;
  draft.querySelector('textarea').value = message;
  const separator = /iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?';
  location.href = 'sms:+79042884819' + separator + 'body=' + encodeURIComponent(message);
};
