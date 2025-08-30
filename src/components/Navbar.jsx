import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-bold border-b-2 border-blue-500"
      : "text-gray-700 hover:text-blue-500";

  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white">
      <h1 className="text-xl font-bold">Mini E-Commerce</h1>
      <div className="space-x-6">
        <NavLink to="/" className={linkClasses}>Home</NavLink>
        <NavLink to="/products" className={linkClasses}>Products</NavLink>
        <NavLink to="/contact" className={linkClasses}>Contact</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
