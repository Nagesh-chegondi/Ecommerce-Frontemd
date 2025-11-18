import React, { useContext } from 'react'
import "./Product.css"
import Breadcrum from '../../Components/Breadcrum/Breadcrum';
import { ShopContext } from '../../Components/Context/ShopContext';
import { useParams } from 'react-router-dom';
import ProductDisplay from '../../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../../Components/DescriptionBox/DescriptionBox';
import RelatedProduct from '../../Components/RelatedProduct/RelatedProduct';


function Product() {
  const {all_product} =useContext(ShopContext);
  const {productId} =useParams();
  const product =all_product.find((e)=>e.id=== Number(productId))
  console.log('hello')
  console.log(product)
  console.log(product.name)

  return (
    <div>
      <Breadcrum  product={product}/>
      <ProductDisplay product={product}/> 
      <DescriptionBox/>
      <RelatedProduct/>
      
      
    </div>
  )
}

export default Product
