import { useContext } from "react"
import { Context } from "../../Context/Context"

const CartTotal = () => {
  const {cart} = useContext(Context)

  const total = cart.reduce((acc, el) => acc + el.precio * el.cantidad, 0)
  return (
    <div className="cart-total">
      <h3>Total a pagar: $ {total}</h3>
    </div>
  )
}

export default CartTotal