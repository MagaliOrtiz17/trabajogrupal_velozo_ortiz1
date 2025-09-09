
import { useState } from 'react'
import './Main.css'
import cafeprincipal from "../../assets/Intermedio/cafesinfondo.png";


function Main() {
  return (
    <div className='contenedor1'>
    <div className="info">
      <div className="textoinfo">
        <h1>Descubrí los mejores cafés en el sitio #1 de Argentina</h1>
        <h2>Más de 10 años compartiendo momentos con el mejor café</h2>
      </div>
      <div className="imginfo">
        <img src={cafeprincipal} alt="Café principal" />
      </div>
    </div>
    <div className='intropro'>
      <h1>Nuetros mejores cafes:</h1>
    </div>
    </div>

  )
}

export default Main
