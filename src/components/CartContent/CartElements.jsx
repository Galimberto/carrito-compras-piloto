import { useContext, useState, useEffect } from "react"
import { Context } from "../../Context/Context"

const CartElements = () => {
  const {cart} = useContext(Context)

  return cart.map((product) => {
    return (
      <div className="product-card-container" key={product.id}>
        <img src={product.img} alt="product-card" />
        <h3>{product.name}</h3>
        <h4>$ {product.precio}</h4>
      </div>
    );
  })
  
};

export default CartElements;
