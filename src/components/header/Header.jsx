import { useState, useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { CartContext } from "../../context/CartContext";
import { FiUser, FiShoppingCart, FiSearch } from "react-icons/fi"
import { RxHamburgerMenu } from "react-icons/rx"
import { IoClose } from "react-icons/io5"
import { FaRegHeart } from "react-icons/fa"

const Header = () => {
  const [open, setOpen] = useState(false)
  const { cartCount } = useContext(CartContext)
  const navigate = useNavigate();

  const linkClass =
    "text-gray-700 font-normal hover:text-[#198754] focus:text-[#198754] transition"

  return (
    <header className="bg-white shadow font-roboto sticky top-0 z-50">
      <div className="container mx-auto px-6 h-24 flex items-center justify-between">

        <NavLink to="/" className="text-5xl font-bold text-[#198754]">
          Zay
        </NavLink>

        <nav className="hidden lg:flex gap-12 text-lg">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/shop" className={linkClass}>Shop</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-6 text-xl relative">
          <FiSearch strokeWidth={2.5} />

          <div
            className="cursor-pointer transform transition-transform duration-200 hover:scale-110 active:scale-95"
            onClick={() => navigate("/favorites")}
          >
            <FaRegHeart strokeWidth={2.5} />
          </div>

          <div
            className="relative cursor-pointer transform transition-transform duration-200 hover:scale-110 active:scale-95"
            onClick={() => navigate("/cart")}
          >
            <FiShoppingCart strokeWidth={2.5} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-[#198754] text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>

          <div
            className="transform transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
            onClick={() => navigate("/login")}
          >
            <FiUser strokeWidth={2.5} />
          </div>
        </div>

        <RxHamburgerMenu
          size={30}
          className="lg:hidden cursor-pointer"
          onClick={() => setOpen(true)}
        />
      </div>

      {open && (
        <div className="fixed inset-0 bg-white z-50 lg:hidden">
          <div className="flex justify-between items-center px-6 h-24">
            <span className="text-3xl font-semibold text-[#198754]">Zay</span>
            <IoClose
              size={30}
              className="cursor-pointer"
              onClick={() => setOpen(false)}
            />
          </div>

          <nav className="flex flex-col gap-6 mt-6 px-6 text-lg">
            <NavLink onClick={() => setOpen(false)} to="/" className={linkClass}>Home</NavLink>
            <NavLink onClick={() => setOpen(false)} to="/about" className={linkClass}>About</NavLink>
            <NavLink onClick={() => setOpen(false)} to="/shop" className={linkClass}>Shop</NavLink>
            <NavLink onClick={() => setOpen(false)} to="/contact" className={linkClass}>Contact</NavLink>
          </nav>

          <div className="flex items-center gap-4 px-6 mt-10">
            <div className="relative w-96">
              <input
                type="text"
                placeholder="Search..."
                className="w-full border border-gray-300 py-2 pl-3 pr-12 text-base outline-none"
              />
              <span className="absolute top-0 right-0 h-full w-10 flex items-center justify-center bg-gray-200">
                <FiSearch strokeWidth={2.5} className="text-black" />
              </span>
            </div>

            <div className="flex gap-4 text-xl relative">
              <div
                className="cursor-pointer transform transition-transform duration-200 hover:scale-110 active:scale-95"
                onClick={() => {
                  setOpen(false);
                  navigate("/favorites");
                }}
              >
                <FaRegHeart size={24} className="text-black" />
              </div>

              <div
                className="relative cursor-pointer transform transition-transform duration-200 hover:scale-110 active:scale-95"
                onClick={() => {
                  setOpen(false);
                  navigate("/cart");
                }}
              >
                <FiShoppingCart strokeWidth={2.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-[#198754] text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>

              <div
                className="transform transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                onClick={() => {
                  setOpen(false);
                  navigate("/login");
                }}
              >
                <FiUser strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
