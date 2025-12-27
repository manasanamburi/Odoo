import { useState } from "react";
import { initialTasks } from "./data";

const statuses = ["New", "In Progress", "Repaired", "Scrap"];

function Kanban() {
  const [tasks, setTasks] = useState(initialTasks);

  const onDragStart = (e, id) => {
    e.dataTransfer.setData("id", id);
  };

  const onDrop = (e, status) => {
    const id = e.dataTransfer.getData("id");
    setTasks(tasks.map(task =>
      task.id == id ? { ...task, status } : task
    ));
  };

  return (
    <div>
      <h2>🧲 Maintenance Kanban Board</h2>
      <div className="board">
        {statuses.map(status => (
          <div
            key={status}
            className="column"
            onDragOver={e => e.preventDefault()}
            onDrop={e => onDrop(e, status)}
          >
            <h3>{status}</h3>

            {tasks
              .filter(task => task.status === status)
              .map(task => (
                <div
                  key={task.id}
                  className="card"
                  draggable
                  onDragStart={e => onDragStart(e, task.id)}
                >
                  {task.title}
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Kanban;