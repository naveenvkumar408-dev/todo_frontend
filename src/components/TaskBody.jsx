import React, { useContext } from 'react'
import { useState } from 'react';
import AddTaskComp from '../TaskComponents/AddTaskComp';
import UnCompletedTask from '../TaskComponents/UnCompletedTask';
import CompletedTask from '../TaskComponents/CompletedTask';
import { H2 } from '../ui/Headers';
import { AppContext } from '../context/TaskContext';
import { ThemeContext } from '../context/ThemeContext';

const TaskBody = () => {

  const [value, setValue] = useState("") //used to read the input value whatever we type 
  const { tasks, addTask, completedTask, unCompletedTask, loading } = useContext(AppContext);
  const { theme } = useContext(ThemeContext);

  const handelChange = (e) =>{
    setValue(e.target.value) //whatever we read the char that char we seting the value using setValue function
    console.log(value)
  }

  const handelAddTask = () =>{
   
    addTask(value);
    setValue("");
   
  }
  
  return (
    <div className={`flex flex-col justify-center items-center mt-7 space-y-4
        ${theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"}
      `}>
      
      {/* Input Section */}
      <div className="w-full max-w-md px-4">
        <AddTaskComp value={value} handelChange={handelChange} handelAddTask={handelAddTask}/>
      </div>

      {/* Uncompleted Task List */}
      <div className="w-full max-w-md px-4">
        {tasks.filter((t) => !t.isCompleted).length > 0 && (
          <H2 className={`${theme === "light" ? "text-gray-600" : "text-gray-300"} mb-2`}>My Tasks</H2>
        )}
        {tasks
          .filter((t) => !t.isCompleted) //Filters tasks that are not completed.
          .map(item => ( //For each task, renders an UnCompletedTask component.
            <UnCompletedTask
              key={item._id}
              item={item}
              handelIsCompleted={() => completedTask(item._id)}
            />
          ))}
      </div>
 
      {/* Completed task list */}
      <div className='w-full max-w-md px-4'>
        {tasks.filter((t) => t.isCompleted).length > 0 && (
          <H2 className={`${theme === "light" ? "text-gray-600" : "text-gray-300"} mb-2`}>Completed</H2>
        )}
       {tasks
        .filter((t) => t.isCompleted)
          .map(item =>( //Filters tasks that are completed.
            <CompletedTask
              key={item._id}
              item={item}
              handelUnCompleted = {unCompletedTask}
              loading={loading}
            />
        ))}
      </div>
    </div>
  );
};

export default TaskBody;
