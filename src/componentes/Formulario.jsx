import React from 'react'
import InputAgregar from './InputAgregar'
import BotonAgregar from './BotonAgregar'

const Formulario = ({inputTexto, setInputTexto, handleAgregarTarea}) => {
  return (
    <form 
      onSubmit={handleAgregarTarea}
      className="dark:bg-slate-800 w-full flex mb-4 items-center space-x-2 p-4 bg-gray-100 rounded-lg shadow" >
        <InputAgregar
          value={inputTexto}
          onChange={(e) => setInputTexto(e.target.value)} 
        />
        <BotonAgregar/>
    </form>
  )
}

export default Formulario