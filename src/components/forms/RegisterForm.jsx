import { useState } from 'react';
import PropTypes from 'prop-types';
import Input from '../common/Input';
import Select from '../common/Select';
import OptionGroup from '../common/OptionGroup';
import Button from '../common/Button';
import useForm from '../../hooks/useForm';
import { REGISTER_FIELDS, validateRegisterField } from '../../utils/validators';
import { COUNTRIES, GENDERS, SKILLS } from '../../data/constants';

const countryOptions = COUNTRIES.map((c) => ({ value: c, label: c }));

export default function RegisterForm({ onSubmit }) {
  const { values, errors, isBlocked, setValue, handleChange, handleBlur, handleSubmit, handleReset } = useForm({
    initialValues: { name: '', email: '', password: '', age: '', country: '', gender: '', skills: [], about: '' },
    fields: REGISTER_FIELDS,
    validateField: validateRegisterField,
  });
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = handleSubmit(async (data) => {
    setServerError('');
    setSubmitting(true);
    try {
      await onSubmit({ ...data, age: Number(data.age) });
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  });

  const reset = () => {
    handleReset();
    setServerError('');
  };

  return (
    <form className="form" onSubmit={submit} onBlur={handleBlur} noValidate>
      <Input label="Имя" name="name" value={values.name} onChange={handleChange} error={errors.name} autoComplete="name" />
      <Input label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} autoComplete="email" />
      <Input label="Пароль" name="password" type="password" value={values.password} onChange={handleChange} error={errors.password} hint="Минимум 6 символов" autoComplete="new-password" />
      <Input label="Возраст" name="age" type="number" value={values.age} onChange={handleChange} error={errors.age} />
      <Select label="Страна" name="country" placeholder="Выберите страну" options={countryOptions} value={values.country} onChange={handleChange} error={errors.country} />
      <OptionGroup legend="Пол" name="gender" options={GENDERS} value={values.gender} onChange={(v) => setValue('gender', v)} error={errors.gender} />
      <OptionGroup legend="Что вам интересно" name="skills" multiple options={SKILLS} value={values.skills} onChange={(v) => setValue('skills', v)} error={errors.skills} />
      <div className="field">
        <label htmlFor="about">О себе</label>
        <textarea id="about" className="input" rows="3" value={values.about} onChange={(e) => setValue('about', e.target.value)} />
      </div>
      {isBlocked && <p className="field__hint">Исправьте ошибки, и кнопка снова станет активной.</p>}
      {serverError && <p className="form__error" role="alert">{serverError}</p>}
      <div className="row">
        <Button type="submit" disabled={isBlocked || submitting}>{submitting ? 'Создаём аккаунт...' : 'Зарегистрироваться'}</Button>
        <Button variant="secondary" onClick={reset} disabled={submitting}>Очистить</Button>
      </div>
    </form>
  );
}
RegisterForm.propTypes = { onSubmit: PropTypes.func.isRequired };
