import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Fonts are bundled locally (Latin + accented Latin, e.g. Portuguese) — no Google Fonts request.
import '@fontsource/great-vibes/latin-400.css';
import '@fontsource/great-vibes/latin-ext-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/lora/latin-400.css';
import '@fontsource/lora/latin-500.css';
import '@fontsource/lora/latin-600.css';
import '@fontsource/lora/latin-400-italic.css';
import './index.css';

import Layout from './components/Layout';
import Home from './pages/Home';
import Revisions from './pages/Revisions';
import Goals from './pages/Goals';
import EssayPage, { ReflectionPage, StudioWritingPage } from './pages/EssayPage';
import Reflections from './pages/Reflections';
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    element: <Layout />, // nav + footer + music player — shared by every page
    children: [
      { path: '/', element: <Home /> },
      { path: '/goals', element: <Goals /> },
      { path: '/goals/:slug', element: <StudioWritingPage /> },
      { path: '/revisions', element: <Revisions /> },
      { path: '/revisions/:slug', element: <EssayPage /> },
      { path: '/reflections', element: <Reflections /> },
      { path: '/reflections/:slug', element: <ReflectionPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
