const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(?:\+7|8)[\d\s()-]+$/;

export function validateOrder(form, choices) {
  const errors = {};
  const name = form.name.trim();
  const phone = form.phone.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Введите имя длиной от 2 до 80 символов.';
  }
  if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Введите корректный e-mail.';
  }
  if (!phonePattern.test(phone) || phone.replace(/\D/g, '').length !== 11) {
    errors.phone = 'Введите 11 цифр российского номера, начиная с +7 или 8.';
  }
  if (!choices.some(choice => choice.value === form.topic)) {
    errors.topic = 'Выберите товар, корзину или тему заявки.';
  }
  if (form.comment.length > 500) {
    errors.comment = 'Сократите комментарий до 500 символов.';
  }
  if (!form.consent) {
    errors.consent = 'Подтвердите согласие на обработку данных.';
  }

  return errors;
}
