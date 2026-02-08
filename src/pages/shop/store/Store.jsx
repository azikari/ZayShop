import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaStar, FaStarHalfAlt, FaRegStar, FaRegHeart, FaHeart } from "react-icons/fa";
import { useFavorites } from "../../../context/FavoritesContext";

const Card = ({ id, image, title, price, rating, product }) => {
  const { favorites, toggleFavorite } = useFavorites();

  const isFavorite = favorites.some(item => item.id === id);

  const renderStars = () => {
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

  return (
    <Link to={`/shop/product/${id}`}>
      <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden max-w-[420px] w-full flex flex-col hover:shadow-xl transition-shadow cursor-pointer h-[550px] relative">
        
        <div
          className="absolute top-2 right-2 text-2xl cursor-pointer transition-transform transform hover:scale-110"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(product);
          }}
        >
          {isFavorite ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-gray-400" />
          )}
        </div>

        <div className="w-full h-[350px] flex items-center justify-center bg-gray-50 border-b border-gray-200">
          <img src={image} alt={title} className="max-h-[90%] max-w-[90%] object-contain" />
        </div>

        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-black font-light text-xl mb-3 line-clamp-2">{title}</h3>
          <div className="flex flex-col items-center w-full mt-auto">
            <div className="flex mb-2">{renderStars()}</div>
            <span className="text-gray-800 font-semibold text-lg">${price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};


const Store = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [sortOption, setSortOption] = useState("featured");

  const categories = [
    { label: "All", value: "all" },
    { label: "Men", value: "men's clothing" },
    { label: "Women", value: "women's clothing" },
    { label: "Jewellery", value: "jewelery" },
    { label: "Electronics", value: "electronics" },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredAndSorted = useMemo(() => {
    let data = [...products];

    if (activeTab !== "all") {
      data = data.filter((p) => p.category === activeTab);
    }

    switch (sortOption) {
      case "az":
        data.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "za":
        data.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "rating":
        data.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case "priceLow":
        data.sort((a, b) => a.price - b.price);
        break;
      case "priceHigh":
        data.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return data;
  }, [products, activeTab, sortOption]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center py-20">Error: {error.message}</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div className="flex gap-6">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveTab(cat.value)}
              className={`text-sm uppercase tracking-wide pb-1 transition-colors ${
                activeTab === cat.value
                  ? "text-[#198754] font-semibold border-b-2 border-[#198754]"
                  : "text-gray-500 hover:text-[#198754]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="
              border border-gray-300 
              px-4 py-2 
              text-sm 
              w-60 
              rounded-md
              bg-white
              appearance-none 
              focus:outline-none 
              focus:border-[#0d6efd] 
              focus:shadow-[0_0_0_3px_rgba(13,110,253,0.25)]
              transition
            "
          >
            <option value="featured">Featured</option>
            <option value="az">A to Z</option>
            <option value="za">Z to A</option>
            <option value="rating">Rating high to low</option>
            <option value="priceLow">Price low to high</option>
            <option value="priceHigh">Price high to low</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAndSorted.map((product) => (
          <Card
            key={product.id}
            id={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
            rating={product.rating?.rate || 0}
            product={product} 
          />
        ))}
      </div>
    </div>
  );
};

export default Store;
