import logo from './logo.svg';
import './App.css';
import TaskCard from "./TaskCard";  


function App() {
  return (
    <div className="App">
      <h1>welcome to My Todo-App </h1>

      <TaskCard
        title="Task 1"
        description="This is the first task."
        onComplete={() => alert("Task 1 completed!")}
      />

      <TaskCard
        title="Task 2"
        description="This is the second task."
        onComplete={() => alert("Task 2 completed!")}
      />

       <TaskCard
        title="Task 3"
        description="This is the third task."
        onComplete={() => alert("Task 3 completed!")}
      />    
      
    </div>
  );
}

export default App;
