import React from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useFavorites } from "../../context/FavoritesContext";

const FavoritesPage = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <h1 className="text-3xl font-semibold mb-6 text-center">
        Favorites
      </h1>

      {favorites.length === 0 ? (
        <p className="text-gray-500 text-2xl text-center">
          You have no favorite products yet.
        </p>
      ) : (
        <div className="max-w-7xl mx-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow duration-200 relative flex flex-col h-full"
                onClick={() => navigate(`/shop/product/${product.id}`)}
              >
                <div
                  className="absolute top-2 right-2 text-2xl text-red-500 hover:scale-110 transition-transform z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(product);
                  }}
                >
                  <FaHeart />
                </div>

                <div className="flex items-center justify-center mb-4 flex-1">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-48 object-contain rounded-md"
                  />
                </div>
                <div className="mt-auto text-center">
                  <h2 className="text-lg font-semibold">{product.title}</h2>
                  <p className="text-[#198754] font-bold mt-2">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
