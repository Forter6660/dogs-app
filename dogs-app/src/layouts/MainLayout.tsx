import { Outlet } from 'react-router';
import { TopNav } from '../components/TopNav/TopNav';
import './MainLayout.css';

export const MainLayout = () => {
  return (
    <>
      <TopNav />

      <main>
        <Outlet />
      </main>
    </>
  );
};
