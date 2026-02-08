import React from "react";
import Title from "../../../../components/title/Title.jsx";
import Watch from "../../../../assets/images/category_img_01.jpg";
import Shoes from "../../../../assets/images/category_img_02.jpg";
import Accessories from "../../../../assets/images/category_img_03.jpg";

const Categories = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const categories = [
    { name: "Watches", img: Watch, id: 1 },
    { name: "Shoes", img: Shoes, id: 2 },
    { name: "Accessories", img: Accessories, id: 3 },
  ];

  return (
    <div className="bg-white pt-16 pb-32">
      <div className="container mx-auto px-4 text-center">
        <Title
          title="Categories of The Month"
          subTitle="Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />

        <div className="flex flex-col md:flex-row justify-center items-center gap-16 md:gap-24 mt-12">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col items-center text-center cursor-pointer"
            >
              <div
                onClick={scrollToTop}
                className="w-52 h-52 md:w-72 md:h-72 lg:w-88 lg:h-88 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-200 mx-auto"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="mt-6 text-xl text-gray-800 font-medium">
                {cat.name}
              </h3>

              <button className="mt-4 bg-[#59ab6e] text-white text-lg px-4 py-2 rounded-sm">
                Go Shop
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
