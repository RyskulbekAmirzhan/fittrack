import { useId, useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';

// Окно на основе встроенного <dialog>. showModal() сам удерживает фокус внутри окна,
// закрывает его по Esc и возвращает фокус на кнопку, которая окно открыла
export default function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  // useLayoutEffect, а не useEffect: close() должен сработать до удаления окна из DOM,
  // иначе браузер не вернёт фокус на кнопку
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // Esc: браузер посылает событие cancel. Закрытием управляет родитель через onClose
  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  return (
    <dialog ref={dialogRef} className="modal" aria-labelledby={titleId} onCancel={handleCancel}>
      <h2 id={titleId}>{title}</h2>
      {children}
      <button type="button" className="modal__close" aria-label="Закрыть" onClick={onClose}>
        ×
      </button>
    </dialog>
  );
}
Modal.propTypes = { title: PropTypes.string.isRequired, onClose: PropTypes.func.isRequired, children: PropTypes.node };
