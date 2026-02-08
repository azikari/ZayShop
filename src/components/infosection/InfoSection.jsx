import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaPhone, FaEnvelope } from "react-icons/fa"
import { HiLocationMarker } from "react-icons/hi"
import { ImLinkedin } from "react-icons/im"

const InfoSection = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    const linkClass = "text-gray-300 hover:text-[#198754] cursor-pointer transition-colors text-lg"

    return (
        <section className="bg-[#212934] w-full text-gray-300 font-roboto">
            <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 lg:gap-0 justify-between">

                <div className="flex-1">
                    <h2 className="text-[#198754] text-2xl font-medium mb-4">Zay Shop</h2>
                    <div className="h-[0.3px] bg-[#2d343f] w-96 mb-6"></div>
                    <ul className="space-y-3 text-gray-300 text-base">
                        <li className="flex items-center gap-2">
                            <HiLocationMarker className="text-gray-300 text-xl" /> 123 Consectetur at ligula 10660
                        </li>
                        <li className="flex items-center gap-2">
                            <FaPhone className="text-gray-300 text-xl" /> 010-020-0340
                        </li>
                        <li className="flex items-center gap-2">
                            <FaEnvelope className="text-gray-300 text-xl" /> info@company.com
                        </li>
                    </ul>
                </div>

                <div className="flex-1">
                    <h2 className="text-gray-300 text-2xl font-medium mb-4">Products</h2>
                    <div className="h-[0.3px] bg-[#2d343f] w-96 mb-6"></div>
                    <ul className="space-y-2">
                        {["Luxury", "Sport Wear","Men's Shoes","Women's Shoes","Popular Dress","Gym Accessories","Sport Shoes"].map(item => (
                            <li key={item} className={linkClass} onClick={scrollToTop}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="flex-1">
                    <h2 className="text-gray-300 text-2xl font-medium mb-4">Further Info</h2>
                    <div className="h-[0.3px] bg-[#2d343f] w-96 mb-6"></div>
                    <ul className="space-y-2">
                        {["Home","About Us","Shop Locations","FAQs","Contact"].map(item => (
                            <li key={item} className={linkClass} onClick={scrollToTop}>{item}</li>
                        ))}
                    </ul>
                </div>

            </div>

            <div className="container mx-auto px-6 py-6 flex flex-col gap-6 ">

                <div className="border-t border-[#2d343f]"></div>

                <div className="flex flex-col lg:flex-row justify-between items-center gap-6 -mt-3">

                    <div className="flex gap-4">
                        {[FaFacebookF, FaInstagram, FaTwitter, ImLinkedin].map((Icon, idx) => (
                            <div key={idx} className="w-12 h-12 flex items-center justify-center border border-[#2d343f] rounded-full cursor-pointer text-xl transition-colors hover:bg-gray-300 hover:text-[#343a40]">
                                <Icon className="text-xl" />
                            </div>
                        ))}
                    </div>

                    <div className="flex w-full lg:w-auto max-w-md">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="flex-1 border border-[#2d343f] border-r-0 placeholder-gray-400 text-gray-400 outline-none rounded-l-md py-2.5 pl-4"
                        />
                        <button className="bg-[#198754] border border-[#198754] text-gray-300 font-semibold px-6 py-2.5 rounded-r-md">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default InfoSection
