import React from 'react'
import BotonEliminar from './BotonEliminar'
import TextoTarea from './TextoTarea'
const Tarea = ({tarea, handleEliminarTarea}) => {
  return (
    <div className='dark:text-white dark:bg-slate-800 flex justify-between items-center p-4 my-2 bg-white shadow-md rounded-lg'>
      <TextoTarea 
        texto={tarea.texto}  
      />
      <BotonEliminar 
        onClick={() => handleEliminarTarea(tarea.id)}  
      />
    </div>
  )
}

export default Tarea