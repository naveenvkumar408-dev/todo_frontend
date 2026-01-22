import React from 'react'
import Navbar from './components/Navbar'
import TaskBody from './components/TaskBody'
import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';

const App = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`min-h-screen ${theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"}`}>
      <Navbar/>
      <TaskBody/>
    </div>
  )
}

export default App