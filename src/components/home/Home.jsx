import Banner from "../Banner/Banner"
import Navbar from "../navBar/Navbar"
import Products from "../products/products"

export const Home = () => {
  return (
    <>
      <Navbar />
      <Banner /> 
      <h2 className="subTitle">Catalogo de Productos:</h2>
      <div className="product-card-container">
        <Products /> 
      </div>
    </>
  )
}
