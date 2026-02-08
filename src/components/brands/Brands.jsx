import React from 'react'
import Title from '../../components/title/Title.jsx'

import Levis from '../../assets/images/levis-logo.svg'
import Adidas from '../../assets/images/adidas-logo.svg'
import Nike from '../../assets/images/nike-logo.svg'
import Hm from '../../assets/images/hm-logo.svg'

const Brands = () => {
  return (
    <div className="bg-[#e9eef5] py-24">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        <Title
          title="Our Brands"
          subTitle="Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore."
        />

        <div className="flex justify-center items-center mt-12">
          <img
            src={Levis}
            alt=""
            className="h-20 w-auto grayscale transition duration-300 cursor-pointer hover:grayscale-0 hover:brightness-100 mr-12"
          />

          <img
            src={Adidas}
            alt=""
            className="h-16 w-auto grayscale transition duration-300 cursor-pointer hover:grayscale-0 hover:brightness-100 mr-12"
          />

          <img
            src={Nike}
            alt=""
            className="h-24 w-auto grayscale transition duration-300 cursor-pointer hover:grayscale-0 hover:brightness-100 mr-6"
          />

          <img
            src={Hm}
            alt=""
            className="h-20 w-auto grayscale transition duration-300 cursor-pointer hover:grayscale-0 hover:brightness-100"
          />
        </div>

      </div>
    </div>
  )
}

export default Brands
