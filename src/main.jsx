import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppContextProvider from "./context/TaskContext.jsx";
import ThemeProvider from './context/ThemeContext.jsx';
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <AppContextProvider>
      <App />
      <ToastContainer/>
   </AppContextProvider>,
  </ThemeProvider>
)
