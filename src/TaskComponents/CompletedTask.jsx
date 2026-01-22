import React, { useContext } from 'react'
import { Check } from '../ui/Buttons'
import { ThemeContext } from '../context/ThemeContext'

const CompletedTask = ({ handelUnCompleted, item, loading }) => {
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
      <Check
        size={22}
        onClick={() => !loading && handelUnCompleted(item._id)}
        className={loading ? 'opacity-50 cursor-not-allowed' : ''}
      />

      <h1
        className={`
          font-medium line-through
          ${theme === 'light' ? 'text-gray-400' : 'text-gray-500'}
        `}
      >
        {item.task}
      </h1>
    </div>
  )
}

export default CompletedTask
