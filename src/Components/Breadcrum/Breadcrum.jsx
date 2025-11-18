import React from 'react'
import './Breadcrum.css'
import breadcrum_arrow from '../Assets/breadcrum_arrow.png'


function Breadcrum(props) {
    const {product} = props;
    console.log(product.category)
  return (
    <div className='breadcrum'>
        HOME <img  src={breadcrum_arrow} alt="" />SHOP<img src={breadcrum_arrow} alt="" />{product.category}<img src={breadcrum_arrow} alt="" />{product.name}
      
    </div>
  )
}

export default Breadcrum
