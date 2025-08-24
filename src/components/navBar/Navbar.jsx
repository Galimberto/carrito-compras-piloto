import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='nav-container'>
      <nav className='navbar'>
        <Link to='/'>
          <img className='navbar-logo' src="./logo.svg" alt="logo" title='Ir a Inicio'/>
        </Link>
        <Link to='/cart'>
          <h2 className='navbar-cart'>🛒</h2>
        </Link>
      </nav>
    </div>
  )
}

export default Navbar