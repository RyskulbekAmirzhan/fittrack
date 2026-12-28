import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import DiaryList from '../components/cart/DiaryList';
import DailyStats from '../components/cart/DailyStats';
import usePageTitle from '../hooks/usePageTitle';
import useLocalStorage from '../hooks/useLocalStorage';
import { DAILY_GOALS } from '../data/constants';
import { useDiary } from '../context/DiaryContext';

export default function DiaryPage() {
  usePageTitle('Дневник питания');
  const [goals] = useLocalStorage('fittrack_goals', DAILY_GOALS); // цели из профиля
  const [confirming, setConfirming] = useState(false); // открыто ли окно подтверждения
  const { entries, totals, setQuantity, removeMeal, clearDiary } = useDiary();

  const handleClear = () => {
    clearDiary();
    setConfirming(false);
  };

  return (
    <Container>
      <SectionHeader title="Дневник питания" subtitle="Что вы съели сегодня" />
      {entries.length === 0 ? (
        <EmptyState title="Дневник пуст">
          <p>Добавьте блюда из каталога.</p>
          <Link to="/foods" className="btn btn--primary">В каталог</Link>
        </EmptyState>
      ) : (
        <>
          <DailyStats totals={totals} goals={goals} />
          <DiaryList entries={entries} onQuantityChange={setQuantity} onRemove={removeMeal} />
          <Button variant="secondary" onClick={() => setConfirming(true)}>Очистить дневник</Button>
        </>
      )}
      {confirming && (
        <Modal title="Очистить дневник?" onClose={() => setConfirming(false)}>
          <p>Все записи за сегодня будут удалены. Вернуть их нельзя.</p>
          <div className="row">
            <Button variant="secondary" onClick={() => setConfirming(false)}>Отмена</Button>
            <Button variant="danger" onClick={handleClear}>Очистить</Button>
          </div>
        </Modal>
      )}
    </Container>
  );
}
