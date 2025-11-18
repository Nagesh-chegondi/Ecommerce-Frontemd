import React, {createContext} from "react";
import all_product from '../Assets/all_product.js'
import { useState } from "react";
 export const ShopContext = createContext(null);
 function default_Cart(){
  let cart = {};
  for (let index = 0;index<all_product.length+1;index++){
    cart[index]=0;
  }
  return cart;
 }
 
 function ShopContextProvider(props) {
   const [cartItems,setCartItems] = useState(default_Cart())
   function addToCart(itemId){
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}));
      console.log(cartItems)
     }
      function removeFromCart(itemId){
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
     }
    function gettotalCartAmount(){
      let totalamount=0;
      for(const item in cartItems){
        if(cartItems[item]>0){
          let productinfo = all_product.find((product)=> product.id===Number(item))
          totalamount += productinfo.new_price*cartItems[item]
          
          
        }
        
      }
       return totalamount;
      
    }
    function gettotalCartitems(){
      let totalitems=0;
      for(const item in cartItems){
        if(cartItems[item]>0){
          
          totalitems += cartItems[item]
          
          
        }
        
      }
       return totalitems;
      
    }
   const contextValue = {gettotalCartitems,gettotalCartAmount,all_product,cartItems,addToCart,removeFromCart};
    
   return(
    <ShopContext.Provider value={contextValue}>
        {props.children}
    </ShopContext.Provider>
     
   )
 }
 
 export default ShopContextProvider
 