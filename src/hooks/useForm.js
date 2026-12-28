import { useState } from 'react';

// Общая логика форм входа и регистрации.
// Ошибки НЕ храним в state: их всегда можно посчитать из values. Храним touched (какие поля
// пользователь уже трогал) и submitted (была ли попытка отправки). Ошибку показываем у тронутых полей,
// а после попытки отправки у всех. Исправили поле: ошибка исчезает сама, потому что считается заново.
export default function useForm({ initialValues, fields, validateField }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({}); // { имяПоля: true }
  const [submitted, setSubmitted] = useState(false);

  const errors = {}; // видимые ошибки: { имяПоля: 'текст ошибки' }
  let isValid = true;
  fields.forEach((field) => {
    const message = validateField(field, values);
    if (!message) return;
    isValid = false;
    if (submitted || touched[field]) errors[field] = message;
  });

  const setValue = (name, value) => setValues((prev) => ({ ...prev, [name]: value }));

  // Один обработчик для Input и Select: имя поля берём из атрибута name
  const handleChange = (value, event) => setValue(event.target.name, value);

  // Вешаем на <form onBlur>: в React событие blur всплывает от полей к форме
  const handleBlur = (event) => {
    const { name } = event.target;
    if (name) setTouched((prev) => ({ ...prev, [name]: true }));
  };

  // preventDefault: браузер не перезагружает страницу. Данные с ошибками дальше не уходят
  const handleSubmit = (onValid) => (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (isValid) onValid(values);
  };

  // Кнопка «Очистить»: форма возвращается к начальному состоянию
  const handleReset = () => {
    setValues(initialValues);
    setTouched({});
    setSubmitted(false);
  };

  // После неудачной отправки кнопка отключена, пока ошибки не исправлены
  const isBlocked = submitted && !isValid;

  return { values, errors, isBlocked, setValue, handleChange, handleBlur, handleSubmit, handleReset };
}
