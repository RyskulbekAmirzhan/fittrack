import { useState } from 'react';
import PropTypes from 'prop-types';
import Input from '../common/Input';
import Button from '../common/Button';
import useForm from '../../hooks/useForm';
import { LOGIN_FIELDS, validateLoginField } from '../../utils/validators';

// Форма входа. Сама ничего не знает про сервер: onSubmit приходит снаружи
export default function LoginForm({ onSubmit }) {
  const { values, errors, isBlocked, handleChange, handleBlur, handleSubmit, handleReset } = useForm({
    initialValues: { email: '', password: '' },
    fields: LOGIN_FIELDS,
    validateField: validateLoginField,
  });
  const [remember, setRemember] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = handleSubmit(async (data) => {
    setServerError('');
    setSubmitting(true);
    try {
      await onSubmit(data, remember);
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  });

  const reset = () => {
    handleReset();
    setServerError('');
    setRemember(false);
  };

  return (
    <form className="form" onSubmit={submit} onBlur={handleBlur} noValidate>
      <Input label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} autoComplete="email" />
      <Input label="Пароль" name="password" type="password" value={values.password} onChange={handleChange} error={errors.password} autoComplete="current-password" />
      <label className="check">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
        <span>Запомнить меня</span>
      </label>
      {isBlocked && <p className="field__hint">Исправьте ошибки, и кнопка снова станет активной.</p>}
      {serverError && <p className="form__error" role="alert">{serverError}</p>}
      <div className="row">
        <Button type="submit" disabled={isBlocked || submitting}>{submitting ? 'Входим...' : 'Войти'}</Button>
        <Button variant="secondary" onClick={reset} disabled={submitting}>Очистить</Button>
      </div>
    </form>
  );
}
LoginForm.propTypes = { onSubmit: PropTypes.func.isRequired };
