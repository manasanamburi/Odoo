import { useState } from "react";

function Calendar() {
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (date) {
      setTasks([...tasks, date]);
      setDate("");
    }
  };

  return (
    <div className="calendar">
      <h2>📅 Preventive Maintenance</h2>

      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <button onClick={addTask}>Schedule</button>

      <ul>
        {tasks.map((d, i) => (
          <li key={i}>Maintenance on {d}</li>
        ))}
      </ul>
    </div>
  );
}

export default Calendar;