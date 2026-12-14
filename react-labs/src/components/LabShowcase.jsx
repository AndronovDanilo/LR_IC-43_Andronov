import { useEffect, useMemo, useState } from 'react';

function getInitialTaskId(tasks) {
  if (typeof window !== 'undefined' && window.location.hash) {
    const match = window.location.hash.match(/^#task-(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      if (tasks.some((task) => task.id === id)) {
        return id;
      }
    }
  }
  return tasks[0].id;
}

export default function LabShowcase({
  labBadge,
  title,
  subtitle,
  tasks,
  navLinks,
}) {
  const [activeId, setActiveId] = useState(() => getInitialTaskId(tasks));
  const [resetKey, setResetKey] = useState(0);
  const [showSource, setShowSource] = useState(false);

  const activeIndex = useMemo(
    () => Math.max(0, tasks.findIndex((task) => task.id === activeId)),
    [tasks, activeId]
  );
  const activeTask = tasks[activeIndex];

  useEffect(() => {
    const targetHash = `#task-${activeTask.id}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [activeTask.id]);

  useEffect(() => {
    function handleHashChange() {
      const nextId = getInitialTaskId(tasks);
      setActiveId(nextId);
      setResetKey(0);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [tasks]);

  const groupedTasks = useMemo(() => {
    const groups = [];
    const map = new Map();
    for (const task of tasks) {
      if (!map.has(task.group)) {
        const entry = { group: task.group, items: [] };
        map.set(task.group, entry);
        groups.push(entry);
      }
      map.get(task.group).items.push(task);
    }
    return groups;
  }, [tasks]);

  function selectTask(id) {
    setActiveId(id);
    setResetKey(0);
  }

  const ActiveComponent = activeTask.Component;
  const prevTask = activeIndex > 0 ? tasks[activeIndex - 1] : null;
  const nextTask = activeIndex < tasks.length - 1 ? tasks[activeIndex + 1] : null;

  return (
    <div className="showcase-root">
      <header className="page-header">
        <div className="header-container">
          <div className="header-top">
            <div>
              <span className="header-badge">{labBadge}</span>
              <h1>{title}</h1>
              <p className="header-meta">
                Виконавець: <strong>Андронов Данило Юрійович</strong>, група{' '}
                <strong>ІС-43</strong> (№1 у списку) · {subtitle}
              </p>
            </div>
            <nav className="header-nav" aria-label="Навігація лабораторними роботами">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  className={link.accent ? 'nav-link nav-link-accent' : 'nav-link'}
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="showcase-workspace">
        <aside className="showcase-sidebar" aria-label="Список завдань">
          <div className="sidebar-summary">
            <span>Завдання курсу React</span>
            <span className="sidebar-count">{tasks.length} шт.</span>
          </div>

          {groupedTasks.map((section) => (
            <div key={section.group} className="sidebar-group">
              <h2 className="sidebar-group-title">{section.group}</h2>
              <ul className="sidebar-list">
                {section.items.map((task) => {
                  const isActive = task.id === activeTask.id;
                  return (
                    <li key={task.id}>
                      <button
                        type="button"
                        className={
                          isActive
                            ? 'sidebar-task-btn is-active'
                            : 'sidebar-task-btn'
                        }
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => selectTask(task.id)}
                      >
                        <span className="sidebar-task-num">#{task.id}</span>
                        <span className="sidebar-task-label">{task.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>

        <section className="showcase-stage" aria-live="polite">
          <div className="stage-header">
            <div>
              <div className="stage-kicker">
                <span className="stage-task-badge">Task {activeTask.id}</span>
                <span className="stage-topic-pill">{activeTask.group}</span>
              </div>
              <h2 className="stage-title">{activeTask.title}</h2>
              <p className="stage-desc">{activeTask.description}</p>
            </div>

            <div className="stage-actions">
              <button
                type="button"
                className="stage-btn"
                disabled={!prevTask}
                onClick={() => prevTask && selectTask(prevTask.id)}
              >
                ← Попереднє
              </button>
              <button
                type="button"
                className="stage-btn"
                disabled={!nextTask}
                onClick={() => nextTask && selectTask(nextTask.id)}
              >
                Наступне →
              </button>
              <button
                type="button"
                className="stage-btn"
                onClick={() => setResetKey((prev) => prev + 1)}
              >
                Скинути стан
              </button>
              <button
                type="button"
                className="stage-btn stage-btn-primary"
                onClick={() => setShowSource((prev) => !prev)}
              >
                {showSource ? 'Сховати код' : 'Показати код'}
              </button>
            </div>
          </div>

          <div className="stage-body">
            <div className="preview-label">
              <span>Живий інтерактивний компонент</span>
              <span>
                task {activeTask.id} ({activeIndex + 1} / {tasks.length})
              </span>
            </div>

            <div className={`task-preview-frame task-scope-${activeTask.id}`}>
              <ActiveComponent key={`${activeTask.id}-${resetKey}`} />
            </div>

            {showSource && activeTask.source && (
              <div className="source-drawer">
                <div className="source-drawer-header">
                  <span>Вихідний код: Task {activeTask.id}</span>
                </div>
                <pre>
                  <code>{activeTask.source}</code>
                </pre>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
