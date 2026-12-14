import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LabShowcase from './components/LabShowcase';
import { lab8Tasks } from './tasks/lab8';
import './styles/showcase.css';
import './styles/lab8-tasks.css';

const navLinks = [
  {
    label: '← ЛР №5 (index.html)',
    href: import.meta.env.DEV ? '/' : '../index.html',
  },
  {
    label: 'ЛР №7 (lab7.html)',
    href: import.meta.env.DEV ? '/' : '../lab7.html',
  },
  {
    label: 'ЛР №9 · Tasks 21–37 →',
    href: import.meta.env.DEV ? './lab9.html' : '../lab9/',
    accent: true,
  },
];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LabShowcase
      labBadge="Лабораторна робота №8 · Варіант №1"
      title="React Essentials: JS Refresher, JSX, Props, State та Dynamic Styling (Tasks 1–20)"
      subtitle="Дисципліна «Web-орієнтовані технології. Frontend розробка»"
      tasks={lab8Tasks}
      navLinks={navLinks}
    />
  </StrictMode>
);
