import { useEffect, useState } from 'react';
import Button from '../common/Button';

// Таймер отдыха между подходами. Интервал очищается при остановке и при уходе со страницы
export default function RestTimer({ seconds = 60 }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false);
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setLeft(seconds);
  };

  return (
    <div className="timer" role="group" aria-label="Таймер отдыха">
      <output className="timer__time" aria-live="off">{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</output>
      <Button onClick={() => (left === 0 ? reset() : setRunning((r) => !r))}>{running ? 'Пауза' : left === 0 ? 'Заново' : 'Старт'}</Button>
      <Button variant="secondary" onClick={reset}>Сброс</Button>
    </div>
  );
}
