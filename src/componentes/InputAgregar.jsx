import React from 'react'

const InputAgregar = ({value,onChange}) => {
  return (
    <div className="grow">
        <input 
          value={value}
          onChange={onChange} 
          className="dark:bg-slate-300 dark:border-gray-200 dark:focus:ring-blue-800 w-full p-3 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 " type="text" placeholder="Agregar nueva tarea"/>
    </div>
  )
}

export default InputAgregar