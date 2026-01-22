import React, { useContext, useState } from 'react'
import { Buttons, UnCheck, AddIcon } from '../ui/Buttons'
import { ThemeContext } from '../context/ThemeContext'

const AddTaskComp = ({ handelChange, value, handelAddTask }) => {
  const [showAddButton, setShowAddButton] = useState(false)
  const { theme } = useContext(ThemeContext)

  return (
    <div>
      {/* Input Box */}
      <div
        className={`
          flex items-center gap-2 px-4 py-3 transition-all duration-200
          ${theme === 'light'
            ? 'bg-white shadow-md'
            : 'bg-slate-800 shadow-lg shadow-black/40'}
        `}
      >
        {showAddButton ? (
          <UnCheck size={20} />
        ) : (
          <AddIcon
            onClick={() => setShowAddButton(true)}
            size={24}
            className="text-blue-500 cursor-pointer"
          />
        )}

        <input
          type="text"
          placeholder="Add task"
          value={value}
          onChange={handelChange}
          className={`
            w-full bg-transparent outline-none
            ${theme === 'light'
              ? 'text-gray-700 placeholder-gray-400'
              : 'text-white placeholder-gray-400'}
          `}
        />
      </div>

      {/* Add Button */}
      {showAddButton && (
        <div
          className={`
            flex flex-row-reverse items-center px-4 py-2 w-full max-w-md mb-5
            ${theme === 'light'
              ? 'bg-white shadow'
              : 'bg-slate-800 shadow-lg shadow-black/40'}
          `}
        >
          <Buttons
            onClick={handelAddTask}
            className={`
              border border-blue-500 text-blue-500
              hover:bg-blue-500 hover:text-white
              active:bg-blue-600 active:text-white
              transition-all duration-100
              rounded-lg px-4 py-1
            `}
          >
            Add
          </Buttons>
        </div>
      )}
    </div>
  )
}

export default AddTaskComp
