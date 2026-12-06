import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList';
import './App.css'


function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  function addTask(title){
    const newTask = {
    id: crypto.randomUUID(),
    title: title,
    completed: false
  };
    setTasks(prevTasks => [...prevTasks, newTask]);
  }

  function editTask(id, newTitle){
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? {...task, title: newTitle}: task));
  }

  function deleteTask(id){
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }

  function toggleTask(id){
    setTasks(prevTasks => prevTasks.map(task => task.id === id ? {...task, completed: !task.completed}: task));
  }

  return (
    <>
    <main className="app">
      <TaskForm onAddTask={addTask}/>
      <TaskList 
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
        onEditTask={editTask}
      />
      </main>
    </>
  )
}

export default App
