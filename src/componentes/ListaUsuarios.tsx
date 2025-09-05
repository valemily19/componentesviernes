import axios from 'axios'             
import React, {useState , useEffect } from 'react'

export default function ListaUsuarios() {
   
    const [ brands , setBrands ] = useState([])
  
    useEffect(() => {
      //definir funcion
      //para traer marcas
      //desde el backend

      async function traerreseñas(){
        // traer response desde backend 
      const response = await axios.
                  get("http://localhost:3010/marcas")
      //almacenar los datos en el estado
      setBrands(response.data)

      }
      //llamar a la funcion 
      traerreseñas()
    }, [])

    return(

    <>
       <h1>ListaUsuarios</h1>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
          </tr>
        </thead>
        <tbody>
             { brands.map((b:any)=> (
            <tr>
              <td>{b.id}</td>
              <td>{b.nombre}</td>
            </tr>

        )) }
        </tbody>
       </table>
       
      </>

    )
  }