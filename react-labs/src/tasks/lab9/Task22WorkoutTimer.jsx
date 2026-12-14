import React from 'react';

export function Workout({ title, description, time, onComplete }) {
  const timer = React.useRef();
  const [isRunning, setIsRunning] = React.useState(false);

  React.useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  function handleStartWorkout() {
    clearTimeout(timer.current);
    setIsRunning(true);
    timer.current = setTimeout(handleStopWorkout, time);
  }

  function handleStopWorkout() {
    clearTimeout(timer.current);
    setIsRunning(false);
    onComplete();
  }

  return (
    <article className="workout">
      <h3>{title}</h3>
      <p>{description}</p>
      <p>{time} ms ({Math.round(time / 60000)} min)</p>
      <p>
        <button onClick={handleStartWorkout}>Start</button>
        <button onClick={handleStopWorkout}>Stop</button>
      </p>
      {isRunning && <p className="workout-running">Таймер запущено…</p>}
    </article>
  );
}

const workouts = [
  {
    title: 'Pushups',
    description: 'Do 30 pushups',
    time: 1000 * 60 * 3,
  },
  {
    title: 'Squats',
    description: 'Do 30 squats',
    time: 1000 * 60 * 2,
  },
  {
    title: 'Pullups',
    description: 'Do 10 pullups',
    time: 1000 * 60 * 3,
  },
];

function App() {
  const [completedWorkouts, setCompletedWorkouts] = React.useState([]);

  function handleWorkoutComplete(workoutTitle) {
    setCompletedWorkouts((prevCompletedWorkouts) => [
      ...prevCompletedWorkouts,
      workoutTitle,
    ]);
  }

  return (
    <main>
      <section>
        <h2>Choose a workout</h2>
        <ul>
          {workouts.map((workout) => (
            <li key={workout.title}>
              <Workout
                {...workout}
                onComplete={() => handleWorkoutComplete(workout.title)}
              />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Completed workouts</h2>
        <ul>
          {completedWorkouts.length === 0 ? (
            <li className="empty-completed">Ще немає завершених тренувань</li>
          ) : (
            completedWorkouts.map((workoutTitle, index) => (
              <li key={index} className="completed-item">{workoutTitle}</li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}

export default App;
