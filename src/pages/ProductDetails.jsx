import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

const ProductDetails = () => {
  const { id } = useParams(); // grabs ":id" from the URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 flex flex-col md:flex-row items-center gap-8">
      <img
        src={product.image}
        alt={product.title}
        className="h-64 object-contain"
      />
      <div className="max-w-lg">
        <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
        <p className="text-gray-600 mb-2">{product.description}</p>
        <p className="text-xl font-semibold text-blue-600 mb-2">${product.price}</p>
        <p className="text-yellow-600">
          ⭐ {product.rating.rate} ({product.rating.count} reviews)
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
