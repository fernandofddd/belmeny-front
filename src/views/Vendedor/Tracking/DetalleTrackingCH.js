// src/pages/.../DetalleTrackingCH.jsx
import React, { useState, useEffect } from 'react';
import AuthUser from '../../../components/AuthUser';
import { getVendedor } from '../../../api/request';
import { TrackingDetalle } from '../../../api/requestTracking';
import { getChxpressGuias } from '../../../api/requestTrackingCHexpress';
import { Modal } from 'react-bootstrap';
import { RiCloseCircleFill } from "react-icons/ri";
import { SlOptionsVertical } from "react-icons/sl";

import {
  pedidoCreadoPendiente, pedidoCreadoProceso, pedidoCreadoFinalizado,
  almacenProcesadoPendiente, almacenProcesadoProceso, almacenProcesadoFinalizado,
  verificadoEmbaladoPendiente, verificadoEmbaladoProceso, verificadoEmbaladoFinalizado,
  pedidoFacturadoPendiente, pedidoFacturadoProceso, pedidoFacturadoFinalizado,
  guiaEnviadaPendiente, guiaEnviadaProceso, guiaEnviadaFinalizado,
  salidaRepartoPendiente, salidaRepartoProceso, salidaRepartoFinalizado, recibidoAcopioPendiente,
  recibidoAcopioProceso, recibidoAcopioFinalizado
} from '../../../assets/img';

export const DetalleTracking = (props) => {
  const Tracking = props.item;
  const TrackingBuscado = props.found;
  const TrackingBuscadoFecha = props.foundFecha;
  const TrackingBuscadoCliente = props.foundCliente;

  const { user, getToken } = AuthUser();

  const [detalle, setDetalle] = useState([]);
  const [fullscreen, setFullscreen] = useState(true);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(true);
  const [vendedor, setVendedor] = useState('');

  function handleShow() {
    setFullscreen(true);
    setShow(true);
    loadVendedor();
  }

  const loadVendedor = async () => {
    setLoading(true);
    const res = await getVendedor(Tracking.CodVendedor);
    if (res.length > 1) {
      setVendedor('OFICINA');
    } else {
      setVendedor(res[0]?.Nombre || 'N/A');
    }
    setLoading(false);
  };

    const loadDetalle = async () => {
    setLoading(true);
    try {
      const resDetalle = await TrackingDetalle(Tracking.Documento);
      const arrTracking = [];

      const cont = resDetalle?.data?.length ?? 0;

      for (let i = 0; i < cont; i++) {
        const item = resDetalle.data[i];

        // Llamada a la API de Chxpress usando CODVendedor + factura + cliente
        // asumimos que AuthUser() te da user con CodVendedor
        const { user } = AuthUser();
        const chxResp = await getChxpressGuias({
          codVendedor: user?.CodVendedor ?? '',
          factura: item.Facturacion ?? '',
          cliente: item.NombreCliente ?? ''
        });

        // chxResp forma: { success, count, data }
        let guiaData = null;
        if (chxResp && Array.isArray(chxResp.data) && chxResp.data.length > 0) {
          guiaData = chxResp.data[0];
        } else if (chxResp && chxResp.data && typeof chxResp.data === 'object') {
          guiaData = chxResp.data;
        } else {
          guiaData = null;
        }

        let data = {
          Documento: item.Documento,
          NombreCliente: item.NombreCliente,
          FechaCreacion: item.FechaCreacion,
          FinDepositario: item.FinDepositario,
          FinEmpacador: item.FinEmpaca,
          Facturacion: item.Facturacion,
          DocManifiesto: item.DocManifiesto,
          FechaEnvio: item.FechaEnvio,
          FechaAnulacion: item.FechaAnulacion,
          FechaSalida: item.FechaSalida,
          Cajas: item.Cajas,
          Bolsas: item.Bolsas,
          Estado: item.Estado,

          // Datos adicionales de Chxpress (si existen)
          GuiaNumero: guiaData?.numero_guia || '',
          GuiaTipo: guiaData?.tipo_encomienda || '',
          GuiaFactura: guiaData?.factura_guia || '',
          GuiaBultos: guiaData?.bultos || '',
          GuiaViaje: guiaData?.nro_viaje || '',
          GuiaEstatus: guiaData?.estatus_guia || '',
          GuiaRemitenteRif: guiaData?.remitente_rif || '',
          GuiaRemitenteNombre: guiaData?.remitente_nombre || '',
          GuiaDestinatarioRif: guiaData?.destinatario_rif || '',
          GuiaDestinatarioNombre: guiaData?.destinatario_nombre || '',
          GuiaEstado: guiaData?.estado || '',
          GuiaCiudad: guiaData?.ciudad || '',
          GuiaFechaSalida: guiaData?.fecha_salida || '',
          GuiaFechaEntrega: guiaData?.fecha_entrega || ''
        };

        arrTracking.push(data);
      }

      setDetalle(arrTracking);
    } catch (err) {
      console.error('Error loadDetalle:', err);
      setDetalle([]);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (Tracking) {
      loadDetalle();
    }
  }, [Tracking]);

  function formatDateTime(dt) {
    if (!dt) return '';
    try {
      const d = new Date(dt);
      if (isNaN(d)) return dt;
      return `${d.toLocaleDateString('es-VE')} a las ${d.toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' })}`;
    } catch {
      return dt;
    }
  }

  return (
    <>
      {/* Table row (desktop) */}
      <tr className='d-none-table'>
        <td className='text-danger fw-bold text-center'>
          {Tracking.Documento}
        </td>
        <td>
          {Tracking.NombreCliente}
        </td>
        <td className='text-center'>
          {new Date(Tracking.FechaCreacion).toLocaleDateString('es-MX')}
        </td>
        <td>
          {(Tracking.FechaAnulacion === "0000-00-00 00:00:00") ? <>🔵 No Anulado</> : <>🔴🔴 ANULADO</>}
        </td>
        <td className='d-md-block-table d-none-table '>
          <p className="btn btn-success btn-sm mt-2 mb-2 w-100" onClick={() => handleShow()}>Ver detalles</p>
        </td>
      </tr>

      {/* Mobile card */}
      <div className="container-fluid d-sm-block d-md-none">
        <div className="card my-3 drop-shadow border-belmeny">
          <div className="card-body">
            <div className="row">
              <div className="col-9">
                <h5 className="card-title text-belmeny">{Tracking.NombreCliente.toUpperCase()}</h5>
              </div>
              <div className="col-3">
                <SlOptionsVertical className='text-belmeny fs-5 float-end' style={{ cursor: 'pointer' }} onClick={() => handleShow()} />
              </div>
            </div>
            <h6 className="card-subtitle mb-2 text-muted fst-italic">{Tracking.Documento}</h6>
            <h6>ANULADO: {(Tracking.FechaAnulacion === "0000-00-00 00:00:00") ? <>🔵 No Anulado</> : <>🔴🔴 ANULADO</>}</h6>
            <h6 className='my-1'>Fecha: {new Date(Tracking.FechaCreacion.split(" ")[0]).toLocaleDateString('es-MX')}</h6>
          </div>
        </div>
      </div>

      {/* Modal detalledo */}
      <Modal show={show} fullscreen={fullscreen} onHide={() => setShow(false)}>
        <Modal.Header className='bg-belmeny text-light'>
          <Modal.Title className='fst-italic'>Información del tracking: {Tracking.Documento}</Modal.Title>
          <Modal.Title>
            <RiCloseCircleFill className='text-danger fs-1 modal-close bg-light rounded-circle' onClick={() => setShow(false)} />
          </Modal.Title>
        </Modal.Header>

        <div className="division w-100 my-4"></div>
        <Modal.Body>
          <div className="container-fluid">
            {
              (loading) ?
                <div style={{ position: 'fixed', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                  <span className="loader-tracking"></span>
                </div> :
                <>
                  {/* Desktop modal body (abreviado) */}
                  <div className='d-none d-md-block'>
                    <h3 className="bg-belmeny text-light rounded-pill text-center w-50 m-auto py-1 mb-3">Vendedor Encargado: {vendedor}</h3>

                    <div className="container-fluid px-1 mx-auto">
                      <div className="card">
                        <div className="row d-flex justify-content-between px-3 top">
                          <div className="">
                            <h3>Pedido: <span className="text-primary font-weight-bold"> {Tracking.Documento}</span></h3>
                          </div>
                        </div>

                        {/* Barra de estados (omito por brevedad, lo conservas igual) */}
                        <div className="row d-flex justify-content-center my-3">
                          {/* ... (tu markup anterior para la barra de estados) */}
                        </div>

                        <div className="container-fluid">
                          <h6>Registro del tracking:</h6>
                          <table className="fw-bold">
                            <tbody>
                              <tr>
                                <td>Facturado:</td>
                                <td>
                                  {
                                    (Tracking.FechaAnulacion !== '0000-00-00 00:00:00') ?
                                      <p className='text-danger fw-bold'>🔴 **ANULADO** 🔴</p> :
                                      (Tracking.Facturacion !== '0000-00-00 00:00:00') ?
                                        <p>{new Date(Tracking.FechaCreacion).toLocaleDateString('es-MX')} a las {Tracking.FechaCreacion.split(" ")[1]} 🟢</p> :
                                        <p>En proceso. 🔴</p>
                                  }
                                </td>
                              </tr>

                              <tr>
                                <td>Carga subida al camión y Salida:</td>
                                <td>
                                  {
                                    (Tracking.FechaAnulacion !== '0000-00-00 00:00:00') ?
                                      <p className='text-danger fw-bold'>🔴 **ANULADO** 🔴</p> :
                                      (Tracking.FechaSalida !== '0000-00-00 00:00:00' && Tracking.DocManifiesto !== '') ?
                                        <p>{new Date(Tracking.FechaSalida).toLocaleDateString('es-MX')} a las {Tracking.FechaSalida.split(" ")[1]} 🟢</p> :
                                        <p>En proceso. 🔴 </p>
                                  }
                                </td>
                              </tr>

                              <tr>
                                <td>Salida Centro De Acopio:</td>
                                <td>
                                  {
                                    detalle[0]?.GuiaFechaEntrega && detalle[0].GuiaFechaEntrega !== '0000-00-00 00:00:00' ?
                                      <p>{formatDateTime(detalle[0].GuiaFechaEntrega)} 🟢</p> :
                                      <p>Sin información aún. 🔴</p>
                                  }
                                </td>
                              </tr>

                              <tr>
                                <td>Contiene:</td>
                                <td>
                                  <p><strong>{Tracking.Cajas || 0} cajas</strong></p>
                                </td>
                              </tr>

                              <tr>
                                <td>Bolsas:</td>
                                <td>
                                  <p><strong>{Tracking.Bolsas || 0} bolsas</strong></p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="division bg-belmeny"></div>
                    </div>
                  </div>

                  {/* Mobile modal body (mantener similar lógica) */}
                  <div className='d-block d-sm-none'>
                    <h5 className="bg-belmeny text-light rounded-pill text-center m-auto py-1 mb-3">Vendedor Encargado: {user.Nombre}</h5>
                    <div className="row badge-vendedor rounded-pill m-auto">
                      <div className="col">
                        <h3 className='text-center py-3 fs-2'>{Tracking.NombreCliente}</h3>
                      </div>
                    </div>

                    <div className="container-fluid px-1 mx-auto">
                      <div className="card px-2">
                        <div className="row d-flex justify-content-between px-3 top">
                          <div className="">
                            <h3>Factura: <span className="text-primary font-weight-bold"> {Tracking.Documento}</span></h3>
                          </div>
                        </div>

                        <div className="container-fluid">
                          <h6>Registro del tracking:</h6>
                          <div className='list-container'>
                            <ol className="gradient-list">
                              <li>
                                <h6>Facturado:</h6>
                                {
                                  (Tracking.FechaAnulacion !== '0000-00-00 00:00:00') ? <p className='text-danger fw-bold'>🔴 **ANULADO** 🔴</p> :
                                    (Tracking.Facturacion !== '0000-00-00 00:00:00') ? <p>{new Date(Tracking.Facturacion).toLocaleDateString('es-MX')} a las {Tracking.Facturacion.split(" ")[1]} 🟢</p> :
                                      <p>En proceso. 🔴 </p>
                                }
                              </li>

                              <li>
                                <h6>Carga subida al camión y Salida:</h6>
                                {
                                  (Tracking.FechaSalida !== '0000-00-00 00:00:00' && Tracking.DocManifiesto !== '') ?
                                    <p>{new Date(Tracking.FechaSalida).toLocaleDateString('es-MX')} a las {Tracking.FechaSalida.split(" ")[1]} 🟢</p> :
                                    <p>En proceso. 🔴 </p>
                                }
                              </li>

                              <li>
                                <h6>Salida Centro De Acopio:</h6>
                                {
                                  detalle[0]?.GuiaFechaEntrega && detalle[0].GuiaFechaEntrega !== '0000-00-00 00:00:00' ?
                                    <p>{formatDateTime(detalle[0].GuiaFechaEntrega)} 🟢</p> :
                                    <p>Sin información aún. 🔴</p>
                                }
                              </li>

                              <li><h6>Contiene:</h6><p>{Tracking.Cajas || 0} cajas</p></li>
                              <li><h6>Bolsas:</h6><p>{Tracking.Bolsas || 0} bolsas</p></li>
                            </ol>
                          </div>
                        </div>

                      </div>
                    </div>
                    <div className="division bg-belmeny"></div>
                  </div>
                </>
            }
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};
