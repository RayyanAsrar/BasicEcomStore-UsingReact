import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-6 w-full md:w-1/2 rounded"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Link
            to={`/products/${product.id}`}
            key={product.id}
            className="border rounded-lg shadow-md p-4 flex flex-col hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 object-contain mb-4"
            />
            <h3 className="font-semibold">{product.title}</h3>
            <p className="text-gray-500">${product.price}</p>
            <p className="text-sm text-yellow-600">
              ⭐ {product.rating.rate} ({product.rating.count})
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;
