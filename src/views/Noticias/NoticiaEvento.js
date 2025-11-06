import React from 'react'

import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

import { famac1, famac2, famac3, famac4 } from '../../assets/img'

export const NoticiaEvento = () => {
  return (
    <>
      <Header></Header>
      <div className="noticia-wrapper container mt-5">
        {/* <h2 className="text-center text-belmeny">Title goes here</h2> */}
        <div className="dashboard-title mt-2 mb-3">
          <h4 className='bg-belmeny text-light px-5 rounded-pill'>Title goes here</h4>
        </div>
        <div className="text-center"><img src={famac1} alt="Famac 2022" className='rounded drop-shadow w-50 my-4' /></div>
        <div className="division my-4"></div>
        <p className='fs-4'>News content goes here, until then Lorem Ipsum...</p>
        <p className='fs-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, amet repudiandae. Dolore sequi voluptas fuga dolorem sunt nisi nemo neque laborum delectus repellendus architecto impedit, odio eveniet, maxime illo consectetur!</p>
        <p className='fs-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, amet repudiandae. Dolore sequi voluptas fuga dolorem sunt nisi nemo neque laborum delectus repellendus architecto impedit, odio eveniet, maxime illo consectetur!</p>
        <p className='fs-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, amet repudiandae. Dolore sequi voluptas fuga dolorem sunt nisi nemo neque laborum delectus repellendus architecto impedit, odio eveniet, maxime illo consectetur!</p>
        <div className="division my-4"></div>
        <p className='fs-5'>More images</p>
        <div className="collage-row">
          <div className="collage-col">
            <img src={famac1} alt="" />
            <img src={famac2} alt="" />
            <img src={famac1} alt="" />
            <img src={famac1} alt="" />
          </div>
          <div className="collage-col">
            <img src={famac1} alt="" />
            <img src={famac1} alt="" />
            <img src={famac1} alt="" />
            <img src={famac1} alt="" />
          </div>
          {/* <img src={famac1} alt="" /> */}
        </div>
      </div>
      <Footer></Footer>
    </>
  )
}
