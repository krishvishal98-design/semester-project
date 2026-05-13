import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';
import API_BASE_URL from '../api/config';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activityTime, setActivityTime] = useState({});

  useEffect(() => {
    const savedTime = localStorage.getItem('activityTime');
    if (savedTime) {
      try {
        setActivityTime(JSON.parse(savedTime));
      } catch (e) {
        setActivityTime({});
      }
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    
    const interval = setInterval(() => {
      const today = new Date().toDateString();
      setActivityTime(prev => {
        const currentMins = prev[today] || 0;
        const newTime = { ...prev, [today]: currentMins + 1 };
        localStorage.setItem('activityTime', JSON.stringify(newTime));
        return newTime;
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [user]);

  const fetchTasks = async () => {
    if (!user) return;
    try {
      const { data } = await axios.get(`${API_BASE_URL}/tasks`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProjects = async () => {
    if (!user) return;
    try {
      const { data } = await axios.get(`${API_BASE_URL}/projects`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setProjects(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTasks();
      fetchProjects();
    }
  }, [user]);

  const addTask = async (taskData) => {
    try {
      const { data } = await axios.post(`${API_BASE_URL}/tasks`, taskData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks([data, ...tasks]);
      toast.success('Task added successfully');
      return data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add task');
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const { data } = await axios.put(`${API_BASE_URL}/tasks/${id}`, taskData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks(tasks.map(t => t._id === id ? data : t));
      return data;
    } catch (err) {
      toast.error('Failed to update task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/tasks/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks(tasks.filter(t => t._id !== id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  return (
    <AppContext.Provider value={{ 
      tasks, 
      projects, 
      loading, 
      activityTime,
      addTask, 
      updateTask, 
      deleteTask,
      fetchTasks,
      fetchProjects 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
