import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

import AuthUser from '../../../components/AuthUser'
import Layout from '../../../components/Layout';
import { PedidoSugeridoPDF } from '../../PDF/PedidoSugeridoPDF';

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import moment from 'moment/moment';
import Pagination from 'react-responsive-pagination';
import { Dropdown, DropdownButton, Collapse, Modal, Form, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { BsCartFill } from "react-icons/bs";
import { GiSideswipe } from "react-icons/gi";
import { DateRangePicker, Stack } from 'rsuite';
import { Typeahead } from 'react-bootstrap-typeahead';
import 'react-bootstrap-typeahead/css/Typeahead.css';

import brokenImg from '../../../assets/img/broken-image-general.png'
import onlyAvailableOnDesktop from '../../../assets/img/404-only-available-on-desktop.webp'

import { getClientesVendedor, getClienteRIF, getSugeridos, getProductoByCodigo, getSugeridosByFecha, RequestPage } from '../../../api/request';
import { DetallePedidosSugeridos } from './DetallePedidosSugeridos';

import { set } from 'date-fns/esm';
import subDays from 'date-fns/subDays';
import startOfWeek from 'date-fns/startOfWeek';
import endOfWeek from 'date-fns/endOfWeek';
import addDays from 'date-fns/addDays';
import startOfMonth from 'date-fns/startOfMonth';
import endOfMonth from 'date-fns/endOfMonth';
import addMonths from 'date-fns/addMonths';

export const PedidosSugerido = () => {

  const { user } = AuthUser();
  const ZonasVenta = user.ZonasVenta;
  const navigate = useNavigate();

  const predefinedRanges = [
    {
      label: 'Hoy',
      value: [new Date(), new Date()],
      placement: 'bottom'
    },
    {
      label: 'Ayer',
      value: [addDays(new Date(), -1), addDays(new Date(), -1)],
      placement: 'bottom'
    },
    {
      label: 'Esta semana',
      value: [startOfWeek(new Date()), endOfWeek(new Date())],
      placement: 'bottom'
    },
    {
      label: 'Últimos 7 días',
      value: [subDays(new Date(), 6), new Date()],
      placement: 'bottom'
    },
    {
      label: 'Últimos 30 días',
      value: [subDays(new Date(), 29), new Date()],
      placement: 'bottom'
    },
    {
      label: 'Mes actual',
      value: [startOfMonth(new Date()), new Date()],
      placement: 'bottom'
    },
    {
      label: 'Mes anterior',
      value: [startOfMonth(addMonths(new Date(), -1)), endOfMonth(addMonths(new Date(), -1))],
      placement: 'bottom'
    },
    {
      label: 'Este año',
      value: [new Date(new Date().getFullYear(), 0, 1), new Date()],
      placement: 'bottom'
    },
    {
      label: 'Último año',
      value: [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear(), 0, 0)],
      placement: 'bottom'
    },
    {
      label: 'Desde el comienzo',
      value: [new Date(new Date().getFullYear() - 1, 0, 1), new Date()],
      placement: 'bottom'
    },
    {
      label: 'Última semana',
      closeOverlay: false,
      value: value => {
        const [start = new Date()] = value || [];
        return [
          addDays(startOfWeek(start, { weekStartsOn: 0 }), -7),
          addDays(endOfWeek(start, { weekStartsOn: 0 }), -7)
        ];
      },
      appearance: 'default'
    },
    {
      label: 'Próxima semana',
      closeOverlay: false,
      value: value => {
        const [start = new Date()] = value || [];
        return [
          addDays(startOfWeek(start, { weekStartsOn: 0 }), 7),
          addDays(endOfWeek(start, { weekStartsOn: 0 }), 7)
        ];
      },
      appearance: 'default'
    }
  ];

  // State del loading
  const [loading, setLoading] = useState(true);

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

  // Datos
  const [clientes, setClientes] = useState([]);
  const [singleSelections, setSingleSelections] = useState([]);
  const [cliente, setCliente] = useState('');
  const [infoCliente, setInfoCliente] = useState([]);
  const [rif, setRif] = useState('');
  const [listaPrecio, setListaPrecio] = useState(0);
  const [sugeridos, setSugeridos] = useState([]);
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0)

  // States de paginas
  const [page, setPage] = useState('');
  const [totalPages, setTotalPages] = useState('');
  const [urlPage, setUrlPage] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  // States de filtros
  const [searchDate, setSearchDate] = useState('d-none')
  const [foundbyFecha, setFoundbyFecha] = useState(false)
  const [fechaStart, setFechaStart] = useState('')
  const [fechaEnd, setFechaEnd] = useState('')

  const today = moment().format("YYYY-M-D HH:mm:ss");

  useEffect(() => {
    loadClientes()
  }, []);

  const loadClientes = async () => {
    if (user.CodVendedor != null) {
      const clientRes = await getClientesVendedor(user.CodVendedor)

      var data = {}
      var arrClient = []

      for (let i = 0; i < clientRes.length; i++) {
        data = {
          name: clientRes[i].Nombre,
          id: clientRes[i].Codigo,
        }
        arrClient.push(data)
      }
      setClientes(arrClient)
    }
    setLoading(false)
  }

  const loadProductosSugeridos = async (rifCliente, ordenarCantidad) => {
    setLoading(true)
    var productos;

    switch (ordenarCantidad) {
      case 'ASC':
        productos = await getSugeridos(rifCliente, ordenarCantidad, ZonasVenta)
        break;

      case 'DESC':
        productos = await getSugeridos(rifCliente, ordenarCantidad, ZonasVenta)
        break;

      default:
        productos = await getSugeridos(rifCliente, 'ASC', ZonasVenta)
        break;
    }

    setSugeridos(productos.data)
    setPage(productos.current_page)
    setTotalPages(productos.last_page)
    setUrlPage(productos.first_page_url)

    const sugeridosPromise = new Promise((resolve, reject) => {
      if (productos.length !== 0) {
        resolve()
      }
      else {
        reject()
      }
    });

    sugeridosPromise.then(() => {
      setLoading(false)
    }).catch(() => {
      setLoading(false)
    })
  }

  const loadPage = async (e, pageData) => {
    setLoading(true)

    const productoData = await RequestPage(pageData);

    var arrProducto = []
    var data = {}

    for (let i = 0; i < productoData.data.length; i++) {
      data = {
        Codigo: productoData.data[i].Codigo,
        Nombre: productoData.data[i].Nombre,
        Existencia: productoData.data[i].Existencia,
        Cantidad: productoData.data[i].Cantidad,
        Cliente: productoData.data[i].Cliente,
        RutaImagen: productoData.data[i].RutaImagen,
        fechadoc: productoData.data[i].fechadoc
      }

      arrProducto.push(data)
    }

    setPage(productoData.current_page)
    setTotalPages(productoData.last_page)
    setUrlPage(productoData.first_page_url)

    setSugeridos(arrProducto)
    setLoading(false)
  }

  const handleSelect = async (e) => {
    setLoading(true)
    try {
      const clientRes = await getClienteRIF(e[0].id)
      setRif(e[0].id)
      setCliente(e[0].name)
      setInfoCliente(clientRes)
      loadProductosSugeridos(e[0].id)
    } catch (error) {
      // console.log(error)
    }
  }

  const handlePageChange = async (page) => {
    setCurrentPage(page)
    if (foundbyFecha) {
      // console.log(urlPage.replace(/.$/, page + "&RifCliente=" + rif + "&fechaInicio=" + fechaStart + "&fechaFin=" + fechaEnd))
      loadPage(urlPage.replace(/.$/, page + "&RifCliente=" + rif + "&fechaInicio=" + fechaStart + "&fechaFin=" + fechaEnd))
    }
    else {
      loadPage(urlPage.replace(/.$/, page))
    }
  }

  const resetSugeridos = () => {
    setLoading(true)
    setRif('')
    setCliente('')
    setSearchDate('d-none')
    setSugeridos([]);
    setFoundbyFecha(false)
    setTimeout(() => {
      setLoading(false)
    }, 1000);
  }

  const changeDate = async (e) => {
    let date = JSON.stringify(e)
    let inicio = date.slice(2, 12) + " " + date.slice(14, 21)
    let fin = date.slice(29, 39) + " " + date.slice(41, 48)
    setFechaStart(inicio)
    setFechaEnd(fin)
    setLoading(true)

    const res = await getSugeridosByFecha(rif, inicio, fin,ZonasVenta)

    if (res.data.length !== 0) {
      setSugeridos(res.data)
      setPage(res.current_page)
      setTotalPages(res.last_page)
      setUrlPage(res.first_page_url)
      setTimeout(() => {
        setFoundbyFecha(true)
        setLoading(false)
      }, 3000);
    }
    else {
      customSwal.fire({
        title: 'Ups, no se ha encontrado ningún resultado...',
        text: 'Intenta búscar en otro rango de fecha.',
        icon: 'error',
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false
      })
      setFoundbyFecha(false)
      setLoading(false)
    }
  }

  const showFilter = async (e, filtro) => {
    e.preventDefault();
    switch (filtro) {
      case 'Fecha':
        setSearchDate('d-block')
        break;

      default:
        setSearchDate('d-none')
        break;
    }
  }

  const addProduct = async (rutaImagen, Codigo, Nombre, Cantidad) => {
    customSwal.fire({
      title: '¿Deseas agregar este producto temporalmente?',
      icon: 'question',
      confirmButtonText: 'Si, guardalo.',
      cancelButtonText: 'No.',
      showCancelButton: true
    }).then(async (result) => {
      if (result.isConfirmed) {
        const resProd = await getProductoByCodigo(Codigo, ZonasVenta)

        var producto = []
        var PrecioProd = 0
        var ventaMinima = parseInt(resProd.data.data[0].VentaMinima)
        var existencia = parseInt(resProd.data.data[0].Existencia)

        const { value: und } = await customSwal.fire({
          title: '¿Cuantas unidades deseas agregar?',
          input: 'number',
          inputLabel: `Unidades a agregar (Venta mínima: ${ventaMinima} unidades)`,
          confirmButtonText: 'Añadir',
          cancelButtonText: 'Cancelar',
          showCancelButton: true,
          icon: 'question',
          inputValidator: (value) => {
            if (!value) {
              return '¡Debes agregar un número de cantidades!'
            }
            if (value > existencia) {
              return '¡Las cantidades no pueden ser mayores a la existencia!'
            }
            if (value < ventaMinima) {
              return `El minimo de ventas para este articulo es de ${ventaMinima} unidades.`
            }
          }
        })

        if (und) {
          if ((cart.find((producto) => producto.Codigo === Codigo)) && cart.length > 0) {
            customSwal.fire({
              title: '¡No puedes agregar el mismo producto 2 veces al pedido sugerido!',
              icon: 'error',
              showConfirmButton: false,
              timer: 2000,
              timerProgressBar: true
            });
          }
          else {
            customSwal.fire(`Has agregado ${und} unidades del producto: ${Codigo}`)
            switch (infoCliente.data[0].ListaPrecios) {
              case 1:
                PrecioProd = resProd.data.data[0].Precio1
                break;

              case 2:
                PrecioProd = resProd.data.data[0].Precio2
                break;

              case 3:
                PrecioProd = resProd.data.data[0].Precio3
                break;

              case 4:
                PrecioProd = resProd.data.data[0].Precio4
                break;
            }
            var data = {
              Codigo: Codigo,
              Nombre: Nombre,
              Existencia: existencia,
              Precio: PrecioProd,
              Unidades: parseInt(und),
              SubTotal: parseFloat((und * PrecioProd).toFixed(2)),
              RutaImagen: rutaImagen,
              VentaMinima: parseInt(ventaMinima)
            }
            producto.push(data)
            setCart(producto => [...producto, data]);
            setSubtotal((parseFloat(subtotal) + parseFloat(data.SubTotal)))
          }
        }
      }
    });
  }

  return (
    <>
      <Layout>
        <div className="container-fluid mt-5">
          {
            (loading) ?
              <div className='position-fixed top-0 start-0 end-0 bottom-0 m-auto' style={{ height: '1.5em', zIndex: 999, textAlign: 'center' }}>
                <span className="loader-documentos"></span>
                <h4 className="text-center text-belmeny">Cargando clientes y productos...</h4>
              </div> :
              <>
                {/* Dashboard for mobile version */}
                <div className="d-sm-block d-md-none">
                  <div className="my-4">
                    <div className="dashboard-title mt-2 mb-3">
                      <h4 className='bg-belmeny text-light px-5 rounded-pill'>Presupuestos</h4>
                    </div>
                  </div>

                  <div>
                    <img src={onlyAvailableOnDesktop} alt="Página no encontrada" className='w-100' />
                    <p className="text-center fw-bold">Estimado usuario, actualmente este módulo solo se encuentra disponible en la versión de escritorio.</p>
                  </div>
                </div>

                {/* Dashboard for web version */}
                <div className='d-none d-md-block d-lg-block'>
                  <div className="container-fluid rounded">
                    <div className="dashboard-title mb-3">
                      <h4 className='bg-belmeny text-light px-5 rounded-pill'>Pedidos Sugeridos</h4>
                    </div>

                    <h5 className="text-center mt-2 mb-4 text-belmeny"><i>Vendedor - {user.Nombre} - {user.CodVendedor}</i></h5>

                    <div className="mt-5">
                      <div className='p-5 my-3 rounded border-belmeny'>

                        {/* Pick a client */}
                        <div className="row mt-3">
                          <div className="col-2">
                            <h4><label htmlFor="selectCliente" className='text-belmeny'>Cliente: </label></h4>
                          </div>
                          <div className="col-6">
                            <div className="form-group">
                              <Typeahead
                                id="basic-typeahead-single"
                                labelKey="name"
                                onChange={(e) => {
                                  setSingleSelections(e.name)
                                  handleSelect(e)
                                }}
                                options={clientes}
                                placeholder="Selecciona un cliente..."
                                preventOverflow={false}
                                required
                              />
                            </div>
                          </div>
                          {
                            (sugeridos.length !== 0) ?
                              <>
                                <div className="col-4">
                                  <div className="row">
                                    <div className="col">
                                      <DropdownButton
                                        key={'end'}
                                        id={`dropdown-button-drop-${'end'}`}
                                        drop={'end'}
                                        variant="primary"
                                        title={` Filtros `}
                                      >
                                        <Dropdown.Header>Por Cantidad</Dropdown.Header>
                                        <Dropdown.Item eventKey="1" className='text-decoration-none' onClick={(e) => loadProductosSugeridos(rif, 'ASC')}>De menor a mayor</Dropdown.Item>
                                        <Dropdown.Item eventKey="2" className='text-decoration-none' onClick={(e) => loadProductosSugeridos(rif, 'DESC')}>De mayor a menor</Dropdown.Item>
                                        <Dropdown.Item eventKey="3" className='text-decoration-none' onClick={e => showFilter(e, 'Fecha')}>Por Fecha</Dropdown.Item>
                                        <Dropdown.Divider />
                                        <Dropdown.Item eventKey="4" className='bg-danger text-light text-decoration-none' onClick={(e) => loadProductosSugeridos(rif, 'ASC')}>Limpiar filtros</Dropdown.Item>
                                      </DropdownButton>
                                    </div>
                                    <div className="col-2">
                                      <OverlayTrigger overlay={<Tooltip id="tooltip-disabled">Productos guardados</Tooltip>} className="w-100 ms-5">
                                        <button className="btn btn-success text-light d-flex ms-auto" onClick={(e) => resetSugeridos()} ><BsCartFill className='fs-3' /></button>
                                      </OverlayTrigger>
                                    </div>
                                    <div className="col-2">
                                      <OverlayTrigger overlay={<Tooltip id="tooltip-disabled">Limpiar búsqueda</Tooltip>} className="w-100">
                                        <button className="btn btn-belmeny text-light d-flex ms-auto" onClick={(e) => resetSugeridos()} ><GiSideswipe className='fs-3' /></button>
                                      </OverlayTrigger>
                                    </div>
                                    <div className="col-2">
                                      <PedidoSugeridoPDF pedidoSugerido={sugeridos} rif={rif} user={user} />
                                    </div>
                                  </div>
                                  <div className="row mt-2">
                                    <div className="col">
                                      <Stack direction="row" spacing={10} alignItems="flex-start" className={searchDate}>
                                        <DateRangePicker
                                          appearance={"subtle"}
                                          ranges={predefinedRanges}
                                          placeholder="Buscar por fecha"
                                          style={{ width: 300 }}
                                          onChange={e => changeDate(e)}
                                          className="border rounded-pill mb-2"
                                          showOneCalendar
                                        />
                                      </Stack>
                                    </div>
                                  </div>
                                </div>
                              </> :
                              <>
                              </>
                          }
                        </div>
                        <div className="row mt-3">
                          <h5 className="text-belmeny">Cliente seleccionado: {cliente}</h5>
                        </div>

                        {/* List of suggested products */}
                        {
                          (sugeridos.length !== 0) ?
                            <>
                              <div className="my-3">
                                <table className='table table-responsive table-bordered table-hover border-belmeny'>
                                  <thead className='bg-belmeny text-light text-center'>
                                    <tr>
                                      <th>Imagén</th>
                                      <th>Código</th>
                                      <th>Producto</th>
                                      <th>Cantidad Comprada</th>
                                      <th>Existencia Actual</th>
                                      <th>Fecha Última Compra</th>
                                      <th>Acción</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {sugeridos.map((item) =>
                                      <tr className='d-none-table text-center'>
                                        <td>
                                          <img src={item.RutaImagen} onError={e => {
                                            e.currentTarget.src = brokenImg
                                          }} alt="" />
                                        </td>
                                        <td className='text-danger fw-bold'>
                                          {item.Codigo}
                                        </td>
                                        <td>
                                          {item.Nombre}
                                        </td>
                                        <td className='d-md-block-table d-none-table fw-bold text-success'>
                                          {item.Cantidad} Unidades
                                        </td>
                                        <td>
                                          {item.Existencia} Unidades
                                        </td>
                                        <td>
                                          {new Date(item.fechadoc).toLocaleDateString('es-MX')}
                                        </td>
                                        <td>
                                          <button className='btn btn-sm btn-success' onClick={(e) => addProduct(item.RutaImagen, item.Codigo, item.Nombre, item.Cantidad)}>Añadir producto</button>
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                </table>
                              </div>

                              <Pagination
                                total={totalPages}
                                current={currentPage}
                                onPageChange={page => handlePageChange(page)}
                              />
                            </> : (rif === '') ?
                              <>
                                <h3 className="text-belmeny text-center">Seleccione un cliente para ver sus productos sugeridos...</h3>
                              </> :
                              <>
                                <h3 className="text-belmeny text-center mt-4">El cliente seleccionado no muestra productos sugeridos por el momento...</h3>
                              </>
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </>
          }
        </div>
      </Layout>
    </>
  )
}
