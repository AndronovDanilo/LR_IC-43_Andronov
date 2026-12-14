export function Card(props) {
  return <div className="card">{props.children}</div>;
}

// don't change the Component name "App"
export default function App() {
  return (
    <div>
      <h1>Todos</h1>

      <Card>
        <p>Please note: Below are just the most important todos - feel free to add more.</p>
      </Card>

      <ul>
        <li className="todo">
          <Card>
            <h2>Learn React</h2>
            <p>Learn React fundamentals &amp; explore core concepts</p>
          </Card>
        </li>
        <li className="todo">
          <Card>
            <h2>Practice React</h2>
            <p>Apply your knowledge &amp; build demo projects</p>
          </Card>
        </li>
      </ul>
    </div>
  );
}
