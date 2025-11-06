import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'

import { ProSidebarProvider, Sidebar, Menu, MenuItem, SubMenu, toggleSidebar, useProSidebar } from 'react-pro-sidebar';
import { FaTachometerAlt, FaList, FaFileInvoiceDollar, FaFileInvoice, FaUserAlt, FaFileAlt, FaBars, FaBoxOpen, FaVideo } from 'react-icons/fa';
import { GiStairsGoal } from "react-icons/gi";
import { BiLogOut } from "react-icons/bi";
import { AiOutlineLineChart, AiFillDollarCircle } from "react-icons/ai";
import { MdLocalShipping, MdQueryStats } from "react-icons/md";
import { HiMenuAlt1 } from "react-icons/hi";

import AuthUser from '../components/AuthUser';

import belmenyLogo from '../assets/img/logo-png.webp';
import belmenySvg from '../assets/img/logos/BELMENY-SVG.svg';

export const SideNavbar = ({ }) => {

  const navigate = useNavigate();

  const { token, logout, user } = AuthUser();

  const { collapseSidebar, toggleSidebar, collapsed } = useProSidebar();

  const logoutUser = () => {
    if (token !== undefined) {
      logout();
      navigate('/login');
    }
  }

  return (
    <>
      <div className="btn-toggle text-center text-light fs-5 bg-belmeny-gradient position-absolute top-0 w-100 d-sm-block d-md-none z-100" style={{ zIndex: '15' }} onClick={() => toggleSidebar()}>
        <FaBars />
      </div>

      <div className="d-flex h-100">
        <Sidebar className='text-light'
          defaultCollapsed={false}
          width="250px"
          customBreakPoint="767px"
          collapsedWidth="100px"
          rootStyles={{
            background:
              'linear-gradient(180deg, rgba(37, 50, 109, 1) 0%, rgba(0, 41, 117, 1) 50%, rgba(0, 41, 117, 1) 50%)',
          }}
        >
          <div className="row mt-2">
            <div className="col-1 mb-2 d-none d-md-block d-lg-block">
              <HiMenuAlt1 className='fs-3 mt-1 ms-1 text-start collapse-menu' onClick={() => collapseSidebar()} />
            </div>

            {/* Logo Belmeny */}
            {
              (collapsed) ?
                <>
                  <div className="col text-start ms-2">
                    <Link to="/" className='text-center' style={{ zIndex: '1010 !important' }}><img width={80} src={belmenyLogo} alt="Belmeny Logo" className='text-center drop-shadow-sm' style={{ zIndex: '1010 !important' }} /></Link>
                  </div>
                </> :
                <>
                  <div className="col text-start ms-5 ps-4">
                    <Link to="/" className='text-center' style={{ zIndex: '1010 !important' }}><img width={80} src={belmenyLogo} alt="Belmeny Logo" className='text-center drop-shadow-sm' style={{ zIndex: '1010 !important' }} /></Link>
                  </div>
                </>
            }

          </div>
          <div className="division my-2"></div>
          <Menu>
            {
              (user.CodVendedor !== null && user.CodGerente === null) ?
                <>
                  {/* Menu Vendedor */}
                  <MenuItem className='bg-belmeny' component={<Link to="/dashboard" />} icon={<FaTachometerAlt className='fs-5 text-light' />}>Inicio</MenuItem>
                  <SubMenu className='text-light' label="Módulos" icon={<FaList className='p-2 font-36 text-light' />}>
                    <MenuItem className='bg-belmeny' component={<Link to="/clients" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Clientes</MenuItem>
                    <MenuItem className='bg-belmeny' component={<Link to="/invoices" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Facturas</MenuItem>
                    <MenuItem className='bg-belmeny' component={<Link to="/orders" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Pedidos</MenuItem>
                    <SubMenu className='text-light bg-belmeny ms-auto' label="Presupuestos" icon={<FaFileInvoiceDollar className='p-2 font-36 text-light' />}>
                      <MenuItem className='bg-belmeny' component={<Link to="/preorders" />} icon={<FaFileInvoiceDollar className='fs-5 text-light' />}>Consulta Presupuestos</MenuItem>
                      <MenuItem className='bg-belmeny' component={<Link to="/make-preorders" />} icon={<FaFileInvoiceDollar className='fs-5 text-light' />}>Nuevo Presupuesto</MenuItem>
                      {
                      (user.VendeLubricantes === '1') ?
                      <MenuItem className='bg-belmeny' component={<Link to="/make-preorders" />} icon={<FaFileInvoiceDollar className='fs-5 text-light' />}>Nuevo Presupuesto Lubricantes</MenuItem> : null
                    }
                    </SubMenu>
                    <MenuItem className='bg-belmeny' component={<Link to="/payments" />} icon={<AiFillDollarCircle className='fs-5 text-light' />}>Cobranzas</MenuItem>
                    <MenuItem className='bg-belmeny' component={<Link to="/tracking" />} icon={<MdLocalShipping className='fs-5 text-light' />}>Tracking</MenuItem>
                    <MenuItem className='bg-belmeny' component={<Link to="/cargo-manifest" />} icon={<FaFileAlt className='fs-5 text-light' />}>Manifiestos</MenuItem>
                    {
                      (user.CodVendedor === 'V138' || user.CodVendedor === 'V67') ?
                        <MenuItem className='bg-belmeny' component={<Link to="/price-list" />} icon={<FaFileAlt className='fs-5 text-light' />}>Lista de Precios</MenuItem> : null
                    }
                  </SubMenu>
                  <MenuItem className='bg-belmeny' component={<Link to="/top-list" />} icon={<FaFileAlt className='fs-5 text-light' />}>Consulta TOP 100</MenuItem> : null
                  <MenuItem className='bg-belmeny' component={<Link to="/tutorials" />} icon={<FaVideo className='fs-5 text-light' />}>Tutoriales</MenuItem>
                </> :
                // Menú Operaciones Tracking
                ((user.CodSupervisor !== null || user.CodGerente !== null) && user.CodSupervisor === 'OPERACIONES') ?
                  <>
                    <MenuItem className='bg-belmeny' component={<Link to="/dashboard-supervisor" />} icon={<FaTachometerAlt className='fs-5 text-light' />}>Inicio</MenuItem>
                    <SubMenu className='text-light' label="Módulos" icon={<FaList className='p-2 fs-2 text-light' />}>
                      <MenuItem className='bg-belmeny' component={<Link to="/operations/tracking" />} icon={<MdLocalShipping className='fs-5 text-light' />}>Tracking</MenuItem>
                    </SubMenu>
                  </> :
                  // Menú Consulta Productos
                  ((user.CodSupervisor !== null || user.CodGerente !== null) && user.CodSupervisor === 'CONSULTA') ?
                    <>
                      <MenuItem className='bg-belmeny' component={<Link to="/" />} icon={<FaTachometerAlt className='fs-5 text-light' />}>Inicio</MenuItem>
                      <MenuItem className='bg-belmeny' component={<Link to="/products" />} icon={<FaBoxOpen className='fs-5 text-light' />}>Consulta Productos</MenuItem>
                    </> :
                    // Menú Supervisores
                    ((user.CodSupervisor === 'SSAAB' || user.CodGerente === null)) ?
                      <>
                        {/* <MenuItem className='bg-belmeny' component={<Link to="/dashboard" />} icon={<FaTachometerAlt className='fs-5 text-light' />}>Inicio</MenuItem> */}
                        <MenuItem className='bg-belmeny' component={<Link to="/tutorials" />} icon={<FaVideo className='fs-5 text-light' />}>Tutoriales</MenuItem>
                        <MenuItem className='bg-belmeny' component={<Link to="/register-videos" />} icon={<FaVideo className='fs-5 text-light' />}>Registrar nuevo vídeo</MenuItem>
                      </> :
                      ((user.CodSupervisor === null || user.CodGerente !== null) && user.CodSupervisor !== 'OPERACIONES') ?
                        <>
                          {
                            (user.CodGerente === 'HABOULMOUNA') ?
                              <>
                                <MenuItem className='bg-belmeny' component={<Link to="/dashboard-gerente" />} icon={<FaTachometerAlt className='fs-5 text-light' />}>Inicio</MenuItem>
                                <SubMenu className='text-light' label="Módulos" icon={<FaList className='p-2 font-36 text-light' />}>
                                  {/* <MenuItem className='bg-belmeny' component={<Link to="/general-stats" />} icon={<AiOutlineLineChart className='fs-5 text-light' />}>Estadisticas</MenuItem> */}
                                  <MenuItem className='bg-belmeny' component={<Link to="/appraisals" />} icon={<MdQueryStats className='fs-5 text-light' />}>Estimaciones</MenuItem>
                                  <MenuItem className='bg-belmeny' component={<Link to="/clients" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Clientes</MenuItem>
                                  <MenuItem className='bg-belmeny' component={<Link to="/invoices" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Facturas</MenuItem>
                                  <MenuItem className='bg-belmeny' component={<Link to="/orders" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Pedidos</MenuItem>
                                  <div>
                                    <MenuItem className='bg-belmeny' component={<Link to="/payments" />} icon={<AiFillDollarCircle className='fs-5 text-light' />}>Cobranzas</MenuItem>
                                  </div>
                                </SubMenu>
                              </>
                              : (user.CodGerente === 'COBRANZASBG') ?
                                <>
                                  <MenuItem className='bg-belmeny' component={<Link to="/appraisals" />} icon={<FaTachometerAlt className='fs-5 text-light' />}>Inicio</MenuItem>
                                  <SubMenu className='text-light' label="Módulos" icon={<FaList className='p-2 font-36 text-light' />}>
                                    {/* <MenuItem className='bg-belmeny' component={<Link to="/zone-stats" />} icon={<AiOutlineLineChart className='fs-5 text-light' />}>Estadisticas</MenuItem> */}
                                    {/* <MenuItem className='bg-belmeny' component={<Link to="/goals" />} icon={<GiStairsGoal className='fs-5 text-light' />}>Metas</MenuItem> */}
                                     <MenuItem className='bg-belmeny' component={<Link to="/clients" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Clientes</MenuItem> 
                                     <MenuItem className='bg-belmeny' component={<Link to="/invoices2" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Facturas</MenuItem> 
                                    <MenuItem className='bg-belmeny' component={<Link to="/orders2" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Pedidos</MenuItem> 
                                    <MenuItem className='bg-belmeny' component={<Link to="/payments2" />} icon={<AiFillDollarCircle className='fs-5 text-light' />}>Cobranzas</MenuItem>
                                  </SubMenu>
                                </>
                                :
                                <>
                                  <MenuItem className='bg-belmeny' component={<Link to="/dashboard-supervisor" />} icon={<FaTachometerAlt className='fs-5 text-light' />}>Inicio</MenuItem>
                                  <SubMenu className='text-light' label="Módulos" icon={<FaList className='p-2 font-36 text-light' />}>
                                    <MenuItem className='bg-belmeny' component={<Link to="/zone-stats" />} icon={<AiOutlineLineChart className='fs-5 text-light' />}>Estadisticas</MenuItem>
                                    <MenuItem className='bg-belmeny' component={<Link to="/goals" />} icon={<GiStairsGoal className='fs-5 text-light' />}>Metas</MenuItem>
                                    <MenuItem className='bg-belmeny' component={<Link to="/clients" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Clientes</MenuItem>
                                    <MenuItem className='bg-belmeny' component={<Link to="/invoices" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Facturas</MenuItem>
                                    <MenuItem className='bg-belmeny' component={<Link to="/orders" />} icon={<FaFileInvoice className='fs-5 text-light' />}>Pedidos</MenuItem>
                                    <MenuItem className='bg-belmeny' component={<Link to="/payments" />} icon={<AiFillDollarCircle className='fs-5 text-light' />}>Cobranzas</MenuItem>
                                    <MenuItem className='bg-belmeny' component={<Link to="/tutorials" />} icon={<FaVideo className='fs-5 text-light' />}>Tutoriales</MenuItem>
                                  </SubMenu>
                                </>
                          }
                        </> :
                        null
            }
            <Menu>
              {
                (collapsed) ?
                  <>
                    <MenuItem className='bg-belmeny fs-1' onClick={logoutUser} icon={<BiLogOut className='ms-3  text-light' />}></MenuItem>
                  </> :
                  <>
                    <MenuItem className='bg-belmeny' onClick={logoutUser} icon={<BiLogOut className='fs-4 text-light' />}>Cerrar sesión</MenuItem>
                  </>
              }
            </Menu>
          </Menu>

          {/* Footer */}
          {
            (collapsed) ?
              <>
                <div
                  className=""
                  style={{
                    position: 'fixed',
                    bottom: '0',
                    left: '0.5%',
                    textAlign: 'center',
                  }}
                >
                  <small className='text-center'>Belmeny Group <br />© 2023</small>
                </div>
              </> :
              <>
                <div className="d-sm-md-view">
                  <div
                    className=""
                    style={{
                      position: 'fixed',
                      bottom: '0',
                      left: '6%',
                    }}
                  >
                    <small>Belmeny Group © 2025</small>
                  </div>
                </div>

                <div className="d-md-lg-view">
                  <div
                    className="sidebar-btn-wrapper"
                    style={{
                      position: 'fixed',
                      bottom: '0',
                      left: '4%',
                    }}
                  >
                    <small>Belmeny Group © 2025</small>
                  </div>
                </div>

                <div className="d-lg-xl-view">
                  <div
                    className="sidebar-btn-wrapper"
                    style={{
                      position: 'fixed',
                      bottom: '0',
                      left: '3%',
                    }}
                  >
                    <small>Belmeny Group © 2025</small>
                  </div>
                </div>
              </>
          }

        </Sidebar >
      </div >
    </>
  );
};
