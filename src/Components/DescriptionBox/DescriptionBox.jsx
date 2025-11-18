import React from 'react'
import  './DescriptionBox.css'

function DescriptionBox() {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box-fade">Reviews (122)</div>
        </div>
      <div className="descriptionbox-description">
        <p>ShopEase is a modern e-commerce platform designed to bring customers a seamless shopping experience. The website offers a wide range of products including fashion, electronics, home essentials, and personal care items from trusted brands.With an intuitive navigation system, users can easily browse categories, filter products, and view detailed product descriptions with high-quality images. A smart search bar ensures customers quickly find what they need.</p>
      </div>
    </div>
  )
}

export default DescriptionBox

