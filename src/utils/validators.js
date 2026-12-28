// Правила проверки полей. Все формы приложения используют эти функции

export const isEmail = (value) => /^\S+@\S+\.\S+$/.test(String(value).trim());
export const isNumeric = (value) => String(value).trim() !== '' && Number.isFinite(Number(value));

// Каждая validate...Field возвращает текст ошибки или '' если поле заполнено верно

export const LOGIN_FIELDS = ['email', 'password'];

export function validateLoginField(field, values) {
  if (field === 'email') {
    if (!values.email.trim()) return 'Введите email';
    return isEmail(values.email) ? '' : 'Введите корректный email';
  }
  if (field === 'password') return values.password ? '' : 'Введите пароль';
  return '';
}

export const REGISTER_FIELDS = ['name', 'email', 'password', 'age', 'country', 'gender', 'skills'];

export function validateRegisterField(field, values) {
  switch (field) {
    case 'name':
      return values.name.trim() ? '' : 'Введите имя';
    case 'email':
      return validateLoginField('email', values);
    case 'password':
      return values.password.length >= 6 ? '' : 'Пароль должен содержать минимум 6 символов';
    case 'age':
      if (values.age === '') return 'Введите возраст';
      return Number(values.age) >= 18 ? '' : 'Возраст должен быть не меньше 18';
    case 'country':
      return values.country ? '' : 'Выберите страну';
    case 'gender':
      return values.gender ? '' : 'Выберите пол';
    case 'skills':
      return values.skills.length > 0 ? '' : 'Выберите хотя бы один навык';
    default:
      return '';
  }
}

// Поля конструктора форм: { id, type, label, required }
export function validateDynamicField(field, value) {
  const text = String(value ?? '').trim();
  if (text === '') return field.required ? 'Обязательное поле' : '';
  if (field.type === 'email' && !isEmail(text)) return 'Введите корректный email';
  if (field.type === 'number' && !isNumeric(text)) return 'Введите число';
  return '';
}

export function validateDynamicForm(fields, values) {
  const errors = {};
  fields.forEach((field) => {
    const message = validateDynamicField(field, values[field.id]);
    if (message) errors[field.id] = message;
  });
  return errors;
}
