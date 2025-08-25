import { useContext, useState, useEffect } from "react"
import { Context } from "../../Context/Context"
import './Products.css'

const Products = () => {
  const [products, setProducts] = useState([])
  const { buyProducts} = useContext(Context)

  // Cargar el sonido
  const clickSound = new Audio("computer-click.mp3")

  useEffect(() => {
    fetch("data.json")
    .then((response) => response.json())
    .then((data) => setProducts(data)) 
  }, [])

  const handleBuy = (product) => {
    clickSound.play()
    buyProducts(product)
  }
  
  return products.map((product)=>{
    return(
      <div className="card" key={product.id}>
        <img src={product.img} alt={product.name} />
        <h3>{product.name}</h3>
        <h4>$ {product.precio}</h4>
        <button onClick={() => handleBuy(product)}>buy</button>
      </div>
    )
  })
}

export default Products