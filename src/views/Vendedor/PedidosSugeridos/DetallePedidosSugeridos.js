import React, { useState, useEffect } from 'react'

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

import brokenImg from '../../../assets/img/broken-image-general.png'

import { getProductoByCodigo } from '../../../api/request';

export const DetallePedidosSugeridos = (props) => {
  // console.log(props) 

  var ProdSugeridos = props.item
  var infoCliente = props.cliente[0]

  const [cart, setCart] = useState([]);

  // Sweet alert
  const MySwal = withReactContent(Swal)
  const customSwal = MySwal.mixin({
    customClass: {
      confirmButton: 'btn btn-success',
      cancelButton: 'btn btn-danger ms-2',
      denyButton: 'btn btn-danger'
    },
    buttonsStyling: false
  })

  

  return (
    <>
      <tr className='d-none-table text-center'>
        <td>
          <img src={ProdSugeridos.RutaImagen} onError={e => {
            e.currentTarget.src = brokenImg
          }} alt="" />
        </td>
        <td className='text-danger fw-bold'>
          {ProdSugeridos.Codigo}
        </td>
        <td>
          {ProdSugeridos.Nombre}
        </td>
        <td className='d-md-block-table d-none-table fw-bold text-success'>
          {ProdSugeridos.Cantidad} Unidades
        </td>
        <td>
          {ProdSugeridos.Existencia} Unidades
        </td>
        <td>
          {new Date(ProdSugeridos.fechadoc).toLocaleDateString('es-MX')}
        </td>
        {/* <td>
          <button className='btn btn-sm btn-success' onClick={(e) => addProduct(ProdSugeridos.RutaImagen, ProdSugeridos.Codigo, ProdSugeridos.Nombre, ProdSugeridos.Cantidad)}>Añadir producto</button>
        </td> */}
      </tr>
    </>
  )
}
