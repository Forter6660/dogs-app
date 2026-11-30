import { Routes, Route } from 'react-router';
import { MainLayout } from './layouts/MainLayout.tsx';
import { Home } from './pages/home';
import { Dogs } from './pages/dogs';

export const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="dogs" element={<Dogs />} />
                <Route path="*" element={<h1>Page not found</h1>} />
            </Route>
        </Routes>
    );
};