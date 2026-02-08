import React from 'react'
import InfoSection from '../../components/infosection/InfoSection.jsx'
import Product from "./components/product/Product.jsx";
import Categories from "./components/categories/Categories.jsx";
import Slider from "./components/slider/Slider.jsx";


const Home = () => {
  return (
    <div>
      <Slider />
      <Categories />
      <Product />
      <InfoSection />
    </div>
  )
}

export default Home