import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Accordion from '../components/patterns/Accordion';
import usePageTitle from '../hooks/usePageTitle';

export default function AboutPage() {
  usePageTitle('О проекте');
  return (
    <Container>
      <SectionHeader title="О проекте FitTrack" subtitle="Дневник питания и тренировок в одном месте" />
      <Accordion>
        <Accordion.Item title="Что умеет FitTrack?">Каталог блюд с КБЖУ, дневник питания, график тренировок, журнал прогресса.</Accordion.Item>
        <Accordion.Item title="Где хранятся данные?">В вашем браузере (localStorage). Блюда загружаются из JSON-файла, а участники сообщества с публичного API.</Accordion.Item>
        <Accordion.Item title="Как войти?">Используйте демо-аккаунт demo@fittrack.kz / 123456 или зарегистрируйтесь.</Accordion.Item>
      </Accordion>
    </Container>
  );
}
