import React, { useContext } from 'react'
import { UnCheck } from '../ui/Buttons'
import { ThemeContext } from '../context/ThemeContext'

const UnCompletedTask = ({ handelIsCompleted, item }) => {
  const { theme } = useContext(ThemeContext)

  return (
    <div
      className={`
        flex items-center gap-2 rounded-xl px-4 py-3 mb-1 transition-all duration-300
        ${theme === 'light'
          ? 'bg-white hover:bg-gray-50 shadow-md'
          : 'bg-slate-800 hover:bg-slate-700 shadow-lg shadow-black/40'}
      `}
    >
      <UnCheck
        size={22}
        onClick={() => handelIsCompleted(item._id)}
      />

      <h1
        className={`
          font-medium
          ${theme === 'light' ? 'text-gray-700' : 'text-gray-200'}
        `}
      >
        {item.task}
      </h1>
    </div>
  )
}

export default UnCompletedTask
