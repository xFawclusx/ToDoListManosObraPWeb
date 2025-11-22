import React, {useState} from 'react'
import Tarea from './Tarea' 
import Formulario from './Formulario'
const ListaTareas = () => {
  const [tareas, setTareas] = useState([]);
  const [inputTexto, setInputTexto] = useState('');
  
  const handleAgregarTarea = (e) => {
    e.preventDefault();
    if(inputTexto.trim() === '') return;
    const nuevaTarea = {
      id: Date.now(),
      texto: inputTexto,
    };
    setTareas([...tareas, nuevaTarea]);
    setInputTexto('');
  }

  const handleEliminarTarea = (id) => {
    setTareas(tareas.filter(tarea=>tarea.id !==id))
  }

  return (
    <div>
      <Formulario
        inputTexto={inputTexto}
        setInputTexto={setInputTexto}
        handleAgregarTarea={handleAgregarTarea}
      ></Formulario>
      {tareas.map((tarea) => (
        <Tarea 
          key={tarea.id} 
          tarea={tarea} 
          handleEliminarTarea={handleEliminarTarea}
        />
      ))}
    </div>
  )
}

export default ListaTareas