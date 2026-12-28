import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import EmptyState from '../components/common/EmptyState';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Страница не найдена');
  return (
    <Container>
      <EmptyState level={1} icon="🧭" title="404: страница не найдена">
        <p>Такого адреса на сайте нет.</p>
        <Link to="/" className="btn btn--primary">На главную</Link>
      </EmptyState>
    </Container>
  );
}
