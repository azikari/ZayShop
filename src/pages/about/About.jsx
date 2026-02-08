import React from 'react'
import InfoSection from '../../components/infosection/InfoSection.jsx'
import aboutHero from '../../assets/images/about-hero.svg'
import Title from '../../components/title/Title.jsx'
import { FaTruck, FaExchangeAlt, FaTag, FaUser } from 'react-icons/fa'
import Brands from '../../components/brands/Brands.jsx'

const About = () => {
    return (
        <div>
            <div className="bg-[#59ab6e] w-full overflow-hidden">
                <div className="container mx-auto px-6 lg:px-12 py-24 flex flex-col lg:flex-row items-center lg:items-center gap-8">
                    <div className="flex-1 text-white flex flex-col justify-center max-w-full lg:max-w-4xl">
                        <h1 className="text-4xl font-bold mb-4">About Us</h1>
                        <p className="text-lg leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                    <div className="flex-none">
                        <img
                            src={aboutHero}
                            alt=""
                            className="w-64 lg:w-80"
                        />
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 lg:px-12 py-24 text-center">
                <Title
                    title="Our Services"
                    subTitle="Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod Lorem ipsum dolor sit amet."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 justify-center">
                    <div className="group bg-white rounded-lg shadow-lg flex flex-col items-center justify-center w-72 lg:w-80 h-56 lg:h-60 p-6 transition-colors duration-300 hover:bg-[#59ab6e]">
                        <FaTruck className="text-[#59ab6e] text-7xl mb-5 transition-colors duration-300 group-hover:text-white" />
                        <p className="text-black font-semibold text-center text-lg transition-colors duration-300 group-hover:text-white">
                            Delivery Services
                        </p>
                    </div>

                    <div className="group bg-white rounded-lg shadow-lg flex flex-col items-center justify-center w-72 lg:w-80 h-56 lg:h-60 p-6 transition-colors duration-300 hover:bg-[#59ab6e]">
                        <FaExchangeAlt className="text-[#59ab6e] text-7xl mb-5 transition-colors duration-300 group-hover:text-white" />
                        <p className="text-black font-semibold text-center text-lg transition-colors duration-300 group-hover:text-white">
                            Shipping & Return
                        </p>
                    </div>

                    <div className="group bg-white rounded-lg shadow-lg flex flex-col items-center justify-center w-72 lg:w-80 h-56 lg:h-60 p-6 transition-colors duration-300 hover:bg-[#59ab6e]">
                        <FaTag className="text-[#59ab6e] text-7xl mb-5 transition-colors duration-300 group-hover:text-white" />
                        <p className="text-black font-semibold text-center text-lg transition-colors duration-300 group-hover:text-white">
                            Promotion
                        </p>
                    </div>

                    <div className="group bg-white rounded-lg shadow-lg flex flex-col items-center justify-center w-72 lg:w-80 h-56 lg:h-60 p-6 transition-colors duration-300 hover:bg-[#59ab6e]">
                        <FaUser className="text-[#59ab6e] text-7xl mb-5 transition-colors duration-300 group-hover:text-white" />
                        <p className="text-black font-semibold text-center text-lg transition-colors duration-300 group-hover:text-white">
                            24 Hours Service
                        </p>
                    </div>
                </div>

            </div>


            <Brands />
            <InfoSection />
        </div>
    )
}

export default About
