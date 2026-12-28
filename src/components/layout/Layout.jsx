import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Loader from '../common/Loader';

// Общий каркас сайта. Конкретная страница подставляется в <Outlet />
export default function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  // Новая страница: прокрутка вверх и фокус на содержимое. В SPA браузер сам этого не делает,
  // и без фокуса пользователь клавиатуры или скринридера остался бы на старой ссылке меню
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="app">
      <a href="#content" className="skip-link">К содержимому</a>
      <Header />
      <main id="content" className="main" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<Loader text="Открываем страницу..." />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
