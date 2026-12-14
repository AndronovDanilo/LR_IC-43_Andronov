import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LabShowcase from './components/LabShowcase';
import { lab9Tasks } from './tasks/lab9';
import './styles/showcase.css';
import './styles/lab9-tasks.css';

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
    label: '← ЛР №8 · Tasks 1–20',
    href: import.meta.env.DEV ? './lab8.html' : '../lab8/',
    accent: true,
  },
];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LabShowcase
      labBadge="Лабораторна робота №9 · Варіант №1"
      title="React Advanced: Refs, Portals, Context API, useReducer та Practice (Tasks 21–37)"
      subtitle="Дисципліна «Web-орієнтовані технології. Frontend розробка»"
      tasks={lab9Tasks}
      navLinks={navLinks}
    />
  </StrictMode>
);
