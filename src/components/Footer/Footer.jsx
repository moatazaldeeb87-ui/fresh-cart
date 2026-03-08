import { Link } from 'react-router-dom'
import logo from '../../assets/freshcart-logo.svg'
import { useContext } from 'react'
import { authContext } from '../../context/Auth/Auth'

export default function Footer() {
  const { userToken } = useContext(authContext)

  return (
    <footer className="bg-gray-100 p-6 mt-10">
      <div className="container mx-auto flex flex-col items-center gap-4">

        <img src={logo} alt="freshcart logo" className="w-32" />

        <div className="flex gap-6 text-gray-700 font-medium">

          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>

          <Link to="/cart">Cart</Link>

        </div>

        <p className="text-sm text-gray-500">
          © 2026 Powered by moataz aldeeb
        </p>

      </div>
    </footer>
  )
}