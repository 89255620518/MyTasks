import { TaskProvider } from './contexts/tasksContexts';
import { MyTasks } from './components/MyTasks/myTasks';
import './App.css';

function App() {
  return (
    <div className="App">
      <TaskProvider>
        <MyTasks />
      </TaskProvider>
    </div>
  );
}

export default App;