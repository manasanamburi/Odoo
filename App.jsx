import Kanban from "./kanban";
import Calendar from "./Calendar";

function App() {
  return (
    <div className="app">
      <h1>🔧 GearGuard – Maintenance Tracker</h1>
      <Kanban />
      <Calendar />
    </div>
  );
}

export default App;