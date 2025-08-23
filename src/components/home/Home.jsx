import Banner from "../Banner/Banner"
import Navbar from "../navBar/Navbar"
import Products from "../products/products"

export const Home = () => {
  return (
    <>
      <Navbar />
      <Banner /> 
      <div className="product-card-container">
        <Products /> 
      </div>
    </>
  )
}
