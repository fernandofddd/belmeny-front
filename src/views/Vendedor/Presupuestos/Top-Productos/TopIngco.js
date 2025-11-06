<div className="row my-3">
  {
    (moduleTitle === 'Sugeridos') ?
      <>
        <h4 className="text-center fst-italic text-belmeny">Lista de Productos Sugeridos</h4>
        <div className="mt-5">
          <table className="table table-responsive table-bordered table-hover border-belmeny rounded">
            <thead className='bg-belmeny text-light'>
              <tr>
                <th className='text-center'>Imagén</th>
                <th className='text-center'>Código</th>
                <th className='text-center'>Nombre</th>
                <th className='text-center'>Cantidad Comprada</th>
                <th className='text-center'>Existencia Actual</th>
                <th className='text-center'>Precio Unitario</th>
                <th className='text-center'>Última Compra</th>
                <th className='text-center'>Acción</th>
              </tr>
            </thead>
            <tbody>
              {
                (sugeridos.length > 0) ?
                  <>
                    {
                      (sugeridos.map((item) => <>
                        <tr key={item.Codigo}>
                          <td className='text-center'><img src={'https://www.belmeny.com/catalogo/' + item.Codigo + '.png'} alt="No se ha podido cargar la imagén..." onError={defaultBrokenImg} /></td>
                          <td className='text-center fw-bold text-danger'>{item.Codigo}</td>
                          <td>{item.Nombre}</td>
                          <td className='text-center'>{item.Cantidad} {item.UnidEmpaque}</td>
                          <td className='text-center'>{item.Existencia} {item.UnidEmpaque}</td>
                          <td className='text-center fw-bold text-success'>${item.PrecioUnitario.toFixed(2)}</td>
                          <td className='text-center'>{new Date(item.fechadoc).toLocaleDateString('es-MX')}</td>
                          <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.PrecioUnitario, item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                        </tr>
                      </>
                      ))
                    }
                  </> : <>
                  </>
              }
            </tbody>
          </table>
        </div>
      </> : (moduleTitle === 'INGCO') ?
        <>
        </> : (moduleTitle === 'VËRT') ?
          <>
          </> : (moduleTitle === 'BUSQUEDAS') ?
            <>
              {
                (producto.length !== 0) ?
                  <>
                    <div className="row my-3">
                      <h4 className="text-center fst-italic text-belmeny">Lista de Productos</h4>
                      <div className="mt-5">
                        <table className="table table-responsive table-bordered table-hover border-belmeny rounded">
                          <thead className='bg-belmeny text-light'>
                            <tr>
                              <th className='text-center'>Imagén</th>
                              <th className='text-center'>Código</th>
                              <th className='text-center'>Nombre</th>
                              <th className='text-center'>Existencia</th>
                              <th className='text-center'>Precio Unitario</th>
                              <th className='text-center'>Acción</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(producto.map((item) => <>
                              <tr>
                                <td className='text-center fw-bold text-danger'>
                                  <img src={item.RutaImagen} alt="No se ha podido cargar la imagén..." onError={defaultBrokenImg} width="150px" />
                                </td>
                                <td className='text-center fw-bold text-danger' key={item.Codigo}>{item.Codigo}</td>
                                <td>{item.Nombre}</td>
                                <td className='text-center'>{item.Existencia} {item.UnidEmpaque}</td>
                                {
                                  (listaPrecio === 1) ?
                                    <>
                                      <td className='text-center'><span className="text-success fw-bold">${item.Precio1?.toFixed(2)}</span></td>
                                      <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.Precio1?.toFixed(2), item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                                    </>
                                    :
                                    (listaPrecio === 2) ?
                                      <>
                                        <td className='text-center'><span className="text-success fw-bold">${item.Precio2?.toFixed(2)}</span></td>
                                        <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.Precio2?.toFixed(2), item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                                      </>
                                      :
                                      (listaPrecio === 3) ?
                                        <>
                                          <td className='text-center'><span className="text-success fw-bold">${item.Precio3?.toFixed(2)}</span></td>
                                          <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.Precio3?.toFixed(2), item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                                        </>
                                        :
                                        <>
                                          <td className='text-center'><span className="text-success fw-bold">${item.Precio4?.toFixed(2)}</span></td>
                                          <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.Precio4?.toFixed(2), item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                                        </>
                                }
                              </tr>
                            </>))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <Pagination
                      total={totalPages}
                      current={currentPage}
                      onPageChange={page => handlePageChange(page, 'normalPagination')}
                    />
                  </> :
                  <>
                  </>
              }
            </> :
            <>
              <div className="row my-2">
                <h4 className="text-center fst-italic text-belmeny">Selecciona un cliente y realiza una búsqueda para agregar los productos al presupuesto</h4>
              </div>
            </>
  }
</div>

{/* Sugeridos */ }
<Modal show={showSugeridos} fullscreen={fullscreen} onHide={() => setShowSugeridos(false)} autoFocus={false} backdrop={false} enforceFocus={false} >
  <Modal.Header className='bg-belmeny text-light'>
    <Modal.Title className='fst-italic'>
      Productos {modalTitle} para {cliente}
    </Modal.Title>
    <Modal.Title>
      <RiCloseCircleFill className='text-danger fs-1 modal-close bg-light rounded-circle' onClick={() => setShowSugeridos(false)} />
    </Modal.Title>
  </Modal.Header>
  <div className="division w-100 my-4"></div>
  <Modal.Body>
    {
      (loadingSugeridos) ?
        <>
          <div className="text-center mx-auto position-absolute" style={{ top: '40%', left: '47.5%' }}>
            <span className="loader-documentos"></span>
          </div>
        </> :
        <>
          <div className="container-fluid">
            {/* Body for desktop version */}
            <div className='d-none d-md-block'>
              <h4 className="text-center text-belmeny fst-italic">Productos {modalTitle}</h4>

              {
                (modalTitle === 'Sugeridos') ?
                  <>
                    <div className="col">
                      <div className="row">
                        <div className="col-8">
                          <DropdownButton
                            key={'end'}
                            id={`dropdown-button-drop-${'end'}`}
                            drop={'end'}
                            variant="primary"
                            title={` Filtros `}
                          >
                            <Dropdown.Header>Por Grupos</Dropdown.Header>
                            <Dropdown.Item eventKey="1" className='text-decoration-none' onClick={e => loadSugeridos('ASC')}>De menor a mayor</Dropdown.Item>
                            <Dropdown.Item eventKey="2" className='text-decoration-none' onClick={e => loadSugeridos('DESC')}>De mayor a menor</Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item eventKey="3" className='text-decoration-none' onClick={e => showFilter(e, 'Fecha')}>Por Fecha</Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item eventKey="4" className='bg-danger text-light text-decoration-none' onClick={e => showFilter(e, 'LimpiarFiltroSugerido')}>Limpiar filtros</Dropdown.Item>
                          </DropdownButton>
                        </div>
                        <div className="col-1"></div>
                        <div className="col-2 ms-auto">
                          <div className="row">
                            <div className="col"><button className="btn btn-warning" onClick={() => handleShow('INGCO')}>Productos INGCO</button></div>
                            <div className="col"><button className="btn btn-primary" onClick={() => handleShow('VERT')}>Productos VËRT</button></div>
                          </div>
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
                              disabledDate={afterToday()}
                            />
                          </Stack>
                        </div>
                      </div>
                    </div>

                    <table className="table table-responsive table-bordered border-belmeny mt-5">
                      <thead className="bg-belmeny text-light">
                        <tr className='text-center'>
                          <th className='text-center'>Imagén</th>
                          <th className='text-center'>Código</th>
                          <th className='text-center'>Nombre</th>
                          <th className='text-center'>Cantidad Comprada</th>
                          <th className='text-center'>Existencia Actual</th>
                          <th className='text-center'>Precio Unitario</th>
                          <th className='text-center'>Última Compra</th>
                          <th className='text-center'>Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {
                          (sugeridos.length > 0) ?
                            <>
                              {(sugeridos.map((item) => <>
                                <tr key={item.Codigo}>
                                  <td className='text-center'><img src={'https://www.belmeny.com/catalogo/' + item.Codigo + '.png'} alt="No se ha podido cargar la imagén..." onError={defaultBrokenImg} /></td>
                                  <td className='text-center fw-bold text-danger'>{item.Codigo}</td>
                                  <td>{item.Nombre}</td>
                                  <td className='text-center'>{item.Cantidad} {item.UnidEmpaque}</td>
                                  <td className='text-center'>{item.Existencia} {item.UnidEmpaque}</td>
                                  <td className='text-center fw-bold text-success'>${item.PrecioUnitario.toFixed(2)}</td>
                                  <td className='text-center'>{new Date(item.fechadoc).toLocaleDateString('es-MX')}</td>
                                  <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.PrecioUnitario, item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                                </tr>
                              </>
                              ))}
                            </> : <>
                            </>

                        }
                      </tbody>
                    </table>

                    <Pagination
                      total={totalPagesSugeridos}
                      current={currentPageSugeridos}
                      onPageChange={pageSugeridos => handlePageChange(pageSugeridos, 'sugeridosPagination')}
                    />
                  </> :
                  <>
                    <div className="row">
                      <div className="col-9"></div>
                      <div className="col-3 ms-auto">
                        <div className="row">
                          <div className="col"><button className="btn btn-primary" onClick={() => handleShow('Sugeridos')}>Productos Sugeridos</button></div>
                          <div className="col"><button className="btn btn-warning" onClick={() => handleShow('INGCO')}>Top vendidos INGCO</button></div>
                          <div className="col"><button className="btn btn-primary" onClick={() => handleShow('VERT')}>Top vendidos VËRT</button></div>
                        </div>
                      </div>
                    </div>

                    <table className="table table-responsive table-bordered border-belmeny mt-5">
                      <thead className="bg-belmeny text-light">
                        <tr className='text-center'>
                          <th className='text-center'>Imagén</th>
                          <th className='text-center'>Código</th>
                          <th className='text-center'>Nombre</th>
                          <th className='text-center'>Cantidades Comprada</th>
                          <th className='text-center'>Existencia Actual</th>
                          <th className='text-center'>Precio Unitario</th>
                          <th className='text-center'>Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {
                          (modalTitle === 'INGCO') ?
                            <>
                              {
                                (topProductos.length > 0) ?
                                  <>
                                    {(topProductos.map((item) => <>
                                      <tr key={item.Codigo}>
                                        <td className='text-center'><img src={'https://www.belmeny.com/catalogo/' + item.Codigo + '.png'} alt="No se ha podido cargar la imagén..." onError={defaultBrokenImg} /></td>
                                        <td className='text-center fw-bold text-danger'>{item.Codigo}</td>
                                        <td>{item.Nombre}</td>
                                        <td className='text-center'>{item.Cantidad} {item.UnidEmpaque}</td>
                                        <td className='text-center'>{item.Existencia} {item.UnidEmpaque}</td>
                                        <td className='text-center fw-bold text-success'>${item.PrecioUnitario.toFixed(2)}</td>
                                        <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.PrecioUnitario, item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                                      </tr>
                                    </>))}
                                  </> :
                                  <>
                                  </>
                              }
                            </> : (modalTitle === 'VERT') ?
                              <>
                                {
                                  (topProductos.length > 0) ?
                                    <>
                                      {
                                        (topProductos.map((item) => <>
                                          <tr key={item.Codigo}>
                                            <td className='text-center'><img src={'https://www.belmeny.com/catalogo/' + item.Codigo + '.png'} alt="No se ha podido cargar la imagén..." onError={defaultBrokenImg} /></td>
                                            <td className='text-center fw-bold text-danger'>{item.Codigo}</td>
                                            <td>{item.Nombre}</td>
                                            <td className='text-center'>{item.Cantidad} {item.UnidEmpaque}</td>
                                            <td className='text-center'>{item.Existencia} {item.UnidEmpaque}</td>
                                            <td className='text-center fw-bold text-success'>${item.PrecioUnitario.toFixed(2)}</td>
                                            <td className='py-2 text-center'><button className="btn btn-success" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.PrecioUnitario, item.RutaImagen, item.VentaMinima)}>Agregar</button></td>
                                          </tr>
                                        </>))
                                      }
                                    </> :
                                    <>
                                    </>
                                }
                              </> : <></>
                        }
                      </tbody>
                    </table>

                    {
                      (modalTitle === 'INGCO') ?
                        <>
                          <Pagination
                            total={totalPagesSugeridos}
                            current={currentPageSugeridos}
                            onPageChange={pageSugeridos => handlePageChange(pageSugeridos, 'INGCOPagination')}
                          />
                        </> : (modalTitle === 'VERT') ?
                          <>
                            <Pagination
                              total={totalPagesSugeridos}
                              current={currentPageSugeridos}
                              onPageChange={pageSugeridos => handlePageChange(pageSugeridos, 'VERTPagination')}
                            />
                          </> : <></>
                    }
                  </>
              }
            </div>

            {/* Body for mobile version */}
            <div className='d-block d-sm-none'>
              <h4 className="text-center text-light bg-belmeny rounded-pill">Lista de Productos</h4>

              <div className="row mt-3">
                <DropdownButton
                  key={'down'}
                  id={`dropdown-button-drop-${'down'}`}
                  drop={'down'}
                  variant="primary"
                  title={` Filtros `}
                >
                  <Dropdown.Header>Por Grupos</Dropdown.Header>
                  <Dropdown.Item eventKey="1" className='text-decoration-none' onClick={e => loadSugeridos('ASC')}>De menor a mayor</Dropdown.Item>
                  <Dropdown.Item eventKey="2" className='text-decoration-none' onClick={e => loadSugeridos('DESC')}>De mayor a menor</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item eventKey="3" className='text-decoration-none' onClick={e => showFilter(e, 'Fecha')}>Por Fecha</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item eventKey="4" className='bg-danger text-light text-decoration-none' onClick={e => showFilter(e, 'LimpiarFiltroSugerido')}>Limpiar filtros</Dropdown.Item>
                </DropdownButton>
              </div>

              <div className="row mt-2">
                <Stack direction="row" spacing={10} alignItems="flex-start" className={searchDate}>
                  <DateRangePicker
                    appearance={"subtle"}
                    ranges={predefinedRanges}
                    placeholder="Buscar por fecha"
                    style={{ width: 300 }}
                    onChange={e => changeDate(e)}
                    className="border rounded-pill mb-2"
                    showOneCalendar
                    disabledDate={afterToday()}
                  />
                </Stack>
              </div>

              <div className="row mt-4">
                {
                  (sugeridos.length > 0) ?
                    <>
                      {
                        (sugeridos.map((item) => <>
                          <h5 key={item.Codigo} className="text-center text-danger fw-bold">{item.Codigo}</h5>
                          <h5 className="text-center text-belmeny fw-bold">{item.Nombre}</h5>
                          <img src={'https://www.appbelmeny.com/catalogo/' + item.Codigo + '.png'} alt="No se ha podido cargar la imagén..." onError={defaultBrokenImg} className='border-belmeny rounded my-3 w-50 mx-auto' />
                          <h5 className="fw-bold">Precio: <span className="text-success">${item.PrecioUnitario}</span></h5>
                          <h5 className="fw-bold">Existencia Actual: {item.Existencia} {item.UnidEmpaque}</h5>
                          <h5 className="fw-bold">Cantidad Comprada: {item.Cantidad} {item.UnidEmpaque}</h5>
                          <h5 className="fw-bold">Fecha última compra: {new Date(item.fechadoc).toLocaleDateString('es-MX')}</h5>
                          <button className="btn btn-success mt-2" onClick={(e) => addProduct(item.Codigo, item.Nombre, item.Existencia, item.PrecioUnitario, item.RutaImagen, item.VentaMinima)}>Agregar</button>
                          <div className="division my-4"></div>
                        </>
                        ))
                      }
                    </> : <>
                    </>

                }

                <Pagination
                  total={totalPagesSugeridos}
                  current={currentPageSugeridos}
                  onPageChange={pageSugeridos => handlePageChange(pageSugeridos, 'sugeridosPagination')}
                />
              </div>
            </div>
          </div>
        </>
    }

  </Modal.Body >
</Modal >


// if (und) {
//   if ((cart.find((producto) => producto.Codigo === codigo)) && cart.length > 0) {
//     customSwal.fire({
//       title: '¡No puedes agregar el mismo producto 2 veces al presupuesto!',
//       icon: 'error',
//       showConfirmButton: false,
//       timer: 2000,
//       timerProgressBar: true
//     });
//   } else if (und % ventaMinima !== 0 && und <= existencia && existencia < 20) {
//     console.log("primer else if")
//     customSwal.fire({
//       title: `¡La cantidad mínima para el producto ${codigo} es ${ventaMinima}!`,
//       icon: 'error',
//       showConfirmButton: false,
//       timer: 2000,
//       timerProgressBar: true
//     });
//   } else if (und % ventaMinima !== 0 && und <= existencia && existencia >= 20 && und < ventaMinima) {
//     console.log("segundo else")
//     customSwal.fire({
//       title: `La cantidad mínima para el producto ${codigo} es ${ventaMinima}, ya que la existencia es mayor a 20`,
//       icon: 'error',
//       showConfirmButton: false,
//       timer: 2000,
//       timerProgressBar: true
//     });
//   } else {
//     // rest of your code
//   }
// } else if (und % ventaMinima !== 0 && und <= existencia && existencia < 20) {
//   console.log("und % ventaMinima !== 0 && und <= existencia && existencia < 20")
//   customSwal.fire(`Has agregado ${und} unidades del producto: ${codigo}`)
//   var data = {
//     Codigo: codigo,
//     Nombre: nombre,
//     Existencia: existencia,
//     Precio: parseFloat(precio),
//     Unidades: parseInt(und),
//     SubTotal: parseFloat((und * precio).toFixed(2)),
//     RutaImagen: rutaImagen,
//     VentaMinima: parseInt(ventaMinima)
//   }
//   producto.push(data)
//   setCart(producto => [...producto, data]);
//   setSubtotal((parseFloat(subtotal) + parseFloat(data.SubTotal)))
// }
// else if (und % ventaMinima === 0) {
//   customSwal.fire({
//     title: '¡La cantidad debe ser múltiplo de la venta minima!',
//     icon: 'error',
//     showConfirmButton: false,
//     timer: 2000,
//     timerProgressBar: true
//   });
// }
// else {
//   customSwal.fire(`Has agregado ${und} unidades del producto: ${codigo}`)
//   var data = {
//     Codigo: codigo,
//     Nombre: nombre,
//     Existencia: existencia,
//     Precio: parseFloat(precio),
//     Unidades: parseInt(und),
//     SubTotal: parseFloat((und * precio).toFixed(2)),
//     RutaImagen: rutaImagen,
//     VentaMinima: parseInt(ventaMinima)
//   }
//   producto.push(data)
//   setCart(producto => [...producto, data]);
//   setSubtotal((parseFloat(subtotal) + parseFloat(data.SubTotal)))
// }
// }


{/* <DropdownButton
  key={'down'}
  id={`dropdown-button-drop-${'down'}`}
  drop={'down'}
  variant="primary"
  title={` Búscar Productos `}
  style={{ width: '100% !important' }}
>
  <Dropdown.Item eventKey="1" className='text-decoration-none' onClick={e => showFilter(e, 'Codigo')}>Por Código</Dropdown.Item>
  <Dropdown.Item eventKey="2" className='text-decoration-none' onClick={e => showFilter(e, 'Nombre')}>Por Nombre</Dropdown.Item>
  <Dropdown.Divider />
  <Dropdown.Item eventKey="4" className='bg-danger text-light text-decoration-none' onClick={e => showFilter(e, 'Limpiar')}>Limpiar</Dropdown.Item>
</DropdownButton> */}