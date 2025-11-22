import React from 'react'

const BotonEliminar = ({onClick}) => {
  return (
    <div>
        <button
          onClick={onClick} 
          className="ml-4 px-3 py-1 bg-red-500 dark:bg-red-700 text-white font-semibold rounded-md shadow-sm hover:bg-red-600 dark:hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-400 dark:focus:ring-red-500 focus:ring-offset-2 ">Eliminar</button>
    </div>
  )
}

export default BotonEliminar