import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "motion/react";

import type { Task } from './interfaces/Task';
import TaskItem from './components/TaskItem';
import { deleteTask, getAllTasks, postTask, updateTask } from './api/apiHandler';
import axios from 'axios';

import AddIcon from '@mui/icons-material/Add';

import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [error, setError] = useState("");

  //Little overkill but functioanlly the safest way to ensure id is always unique without using a DB or uuid
  function getNextId() {
    if (tasks.length === 0) return 1;
    const maxId = Math.max(...tasks.map(task => task.id));
    return maxId + 1;
  }

  async function fetchTasks() {
    try {
      const taskResult = await getAllTasks();
      if (taskResult.data.length > 0) {
        const userData: Task[] = taskResult.data;
        setTasks(userData);
      }
      else {
        setTasks([]);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  async function handleAddTask(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    const task: Task = {
      id: getNextId(),
      title: newTask,
      completed: false
    };
    try {
      await postTask(task);
      await fetchTasks();
      setNewTask("");
      setError("");
    } catch (error: unknown) {
      //Checking what kind of error I am receiving to display appropriate error message under input field
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.error || "Unknown error";
        console.log("Axios error:", message);
        setError(message);
      } else {
        console.log("Non-Axios error:", error);
        setError("Unexpected error");
      }
    }
  }

  async function handleDeleteTask(id: number) {
    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (error) {
      console.log(error);
    }
  }

  function handleTaskChange(event: { target: { name: string; value: string; }; }) {
    const value = event.target.value;
    setNewTask(value);
  }

  async function taskUpdateHandler(task: Task) {
    try {
      await updateTask(task.id, task);
      await fetchTasks();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1>TSA Task Tracker</h1>
      <ul>
        <AnimatePresence>
          {Array.isArray(tasks) && tasks.length > 0 ? (
            tasks.map((task, index) => (
              <motion.li
                key={task.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <TaskItem
                  id={task.id}
                  title={task.title}
                  completed={task.completed}
                  taskUpdateHandler={taskUpdateHandler}
                  handleDeleteTask={handleDeleteTask}
                />
              </motion.li>
            ))
          ) : (
            <p>No Tasks added</p>
          )}
        </AnimatePresence>
      </ul>
      <div className="newItem-container">
        <form className="item">
          <input type="text" name="newItem" placeholder="New Task" autoComplete="off" autoFocus={true} onChange={handleTaskChange} value={newTask} />
          <button type="submit" onClick={handleAddTask}><AddIcon /></button>
        </form>
        {error && (
          <p className='error-text'>
            {error}
          </p>
        )}
      </div>
    </div >
  );
}

export default App;
