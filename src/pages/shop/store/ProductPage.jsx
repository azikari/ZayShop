import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaStar, FaStarHalfAlt, FaRegStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { useCart } from "../../../context/CartContext";
import { useFavorites } from "../../../context/FavoritesContext";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { cartItems, addToCart, removeFromCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();

  const isFavorite = favorites.some(item => item.id === Number(id));

  const existingItem = cartItems.find(item => item.id === Number(id));
  const quantity = existingItem ? existingItem.quantity : 0;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<FaStar key={i} className="text-yellow-400 text-xl mr-1" />);
      } else if (i - rating < 1) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400 text-xl mr-1" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-gray-300 text-xl mr-1" />);
      }
    }
    return stars;
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center py-20">Error: {error.message}</div>;
  if (!product) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="flex justify-start mb-6">
        <button
          onClick={() => navigate("/shop")}
          className="bg-[#59ab6e] text-white font-semibold px-4 py-3 rounded-md text-xl hover:bg-[#4f9d62] transition"
        >
          Back to Shop
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-10 min-h-[65vh]">
        <div className="bg-gray-50 p-4 flex items-center justify-center rounded-md relative">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[400px] max-w-[90%] object-contain"
          />

          <div
            className="absolute top-2 right-2 cursor-pointer text-2xl transition-transform transform hover:scale-110"
            onClick={() => toggleFavorite(product)}
          >
            {isFavorite ? (
              <FaHeart className="text-red-500" />
            ) : (
              <FaRegHeart className="text-gray-400" />
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="text-3xl font-semibold mb-4">{product.title}</h1>

          <div className="flex items-center mb-4">
            {renderStars(product.rating?.rate || 0)}
            <span className="ml-2 text-gray-600">
              ({product.rating?.count} reviews)
            </span>
          </div>

          <p className="text-gray-500 uppercase text-sm mb-2">{product.category}</p>
          <p className="text-3xl font-bold mb-6">${product.price}</p>
          <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center mb-6">
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                onClick={() => removeFromCart(product.id)}
                className="px-3 py-2 text-lg bg-gray-100 hover:bg-gray-200 transition"
              >
                -
              </button>
              <span className="px-4 text-lg">{quantity}</span>
              <button
                onClick={() => addToCart(product, 1)}
                className="px-3 py-2 text-lg bg-gray-100 hover:bg-gray-200 transition"
              >
                +
              </button>
            </div>

            {!quantity && (
              <button
                onClick={() => addToCart(product, 1)}
                className="ml-4 bg-[#198754] text-white font-semibold px-6 py-3 rounded-md text-lg hover:bg-[#157347] transition"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
