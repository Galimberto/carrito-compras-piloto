import { useContext } from "react"
import { Context } from "../../Context/Context"

const CartItemCounter = ({product}) => {
  const {cart, setCart, buyProducts} = useContext(Context)

  const decrese = () => {
    const productrepeat = cart.find((item) => item.id === product.id)  
    
    productrepeat.cantidad !== 1 &&
    setCart(cart.map((item)=> (item.id === product.id ? {...product, cantidad: productrepeat.cantidad - 1} : item )))
    } 
  

  return (
    <>
      <p>
        <span className="counter-button" onClick={decrese}>➖</span>
        <span className="counter-button" onClick={()=> buyProducts(product)}>➕</span> 
        <span>Cant: {product.cantidad}</span> 
      </p>
    </>
  )
}

export default CartItemCounter