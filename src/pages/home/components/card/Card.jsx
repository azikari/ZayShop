import React from "react";
import { FaStar } from "react-icons/fa";


const Card = ({ image, title, subtitle, price, rating, reviews }) => {
  const renderStars = () =>
    [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={`text-xl mr-1 ${i < rating ? "text-yellow-200" : "text-gray-300"
          }`}
      />
    ));


  return (
    <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden max-w-[420px] w-full h-[580px] flex flex-col">
      <img src={image} alt={title} className="w-full h-80 object-cover" />

      <div className="p-4 flex flex-col flex-1 text-left">
        <div className="flex justify-between items-center mb-3">
          <div className="flex">{renderStars()}</div>
          <p className="text-gray-300 text-lg font-normal">{price}</p>
        </div>

        <div className="mb-6">
          <h3 className="text-black font-light text-3xl mb-1">{title}</h3>
          <p className="text-black font-light text-lg">{subtitle}</p>
        </div>

        <p className="text-gray-300 text-lg font-normal mt-auto mb-16">
          {reviews}
        </p>
      </div>

    </div>

  );
};

export default Card;
