import './App.css'
import ListaTareas from './componentes/ListaTareas'
import React, {useState, useEffect} from 'react'
function App() {
  const [tema, setTema] = useState('light');
    useEffect(() => {
      if (tema === 'dark') {
        document.documentElement.classList.add('dark');
      }else{
        document.documentElement.classList.remove('dark');
      }
  }, [tema]);
  const handleToggleTema = () => {
    setTema(tema === 'light' ? 'dark' : 'light');
  }
  return (
    <div className='pt-10 dark:min-h-screen h-screen bg-gray-50 dark:bg-gray-800 transition-colors duration-300'>
      <div className='dark:bg-gray-900 p-6 bg-red-100 h-auto max-w-2xl mx-auto rounded-lg shadow-lg transition-colors duration-300'>
        <div className='flex justify-end mb-4'> 
          <button
           onClick={handleToggleTema} 
           className="px-4 py-2 bg-gray-700 text-white dark:bg-gray-200 dark:text-gray-900 rounded-lg text-sm font-medium">
            {tema === 'light' ? 'Modo Oscuro' : 'Modo Claro'}
           </button>
        </div>
        <h1 className='dark:text-white text-center p-4 font-bold text-4xl'>ToDoList Olivera Facundo</h1>
        <ListaTareas/>
      </div>
    </div>
    
  )
}

export default App
