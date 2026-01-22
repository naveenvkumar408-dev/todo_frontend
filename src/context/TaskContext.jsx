import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext(null);

const TaskProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${backendUrl}`);
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async (task) => {
    if (!task.trim()) return;

    try {
      await axios.post(backendUrl, { task });
      toast.success("task added");
      loadTasks();
    } catch (error) {
      toast.error("Failed to add task");
    }
  };

  const completedTask = async (id) => {
    try {
      await axios.put(`${backendUrl}/${id}/completed`);
      toast.success("task is completed");
      loadTasks();
    } catch (error) {
      toast.error("Failed to update taks");
    }
  };

  const unCompletedTask = async (id) => {
    try {
      await axios.put(`${backendUrl}/${id}/uncompleted`);
      toast.success("Ops! it is not completed");
      loadTasks();
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  const value = {
    tasks,
    loadTasks,
    addTask,
    completedTask,
    unCompletedTask,
    loading,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default TaskProvider;
