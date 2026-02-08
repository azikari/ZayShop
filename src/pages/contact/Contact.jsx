import React from 'react'
import InfoSection from '../../components/infosection/InfoSection.jsx'

const Contact = () => {
    return (
        <div>

            <div className="bg-[#e9eef5] w-full flex flex-col items-center justify-center py-24">
                <h1 className="text-4xl text-black text-center mb-3">Contact Us</h1>
                <p className="text-base text-black text-center max-w-2xl">
                    Proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet.
                </p>
            </div>

            <div className="w-full h-96">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.6533303596666!2d49.835159176505336!3d40.372210558346964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307daf022c6f8d%3A0x4e6535d9afac4056!2sNizami%20St%2C%20Baku!5e0!3m2!1sru!2saz!4v1770119886993!5m2!1sru!2saz"
                    className="w-full h-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>

            <div className="container mx-auto px-6 py-16 flex justify-center">
                <div className="w-full lg:w-2/3 grid grid-cols-1 lg:grid-cols-2 gap-6">

                    <div className="flex flex-col">
                        <label className="mb-1 text-gray-700">Name</label>
                        <input
                            type="text"
                            placeholder="Name"
                            className="border border-gray-300 rounded-md py-3 px-4 w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#198754]"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1 text-gray-700">Email</label>
                        <input
                            type="email"
                            placeholder="Email"
                            className="border border-gray-300 rounded-md py-3 px-4 w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#198754]"
                        />
                    </div>

                    <div className="flex flex-col col-span-1 lg:col-span-2">
                        <label className="mb-1 text-gray-700">Subject</label>
                        <input
                            type="text"
                            placeholder="Subject"
                            className="border border-gray-300 rounded-md py-3 px-4 w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#198754]"
                        />
                    </div>

                    <div className="flex flex-col col-span-1 lg:col-span-2 relative">
                        <label className="mb-1 text-gray-700">Message</label>
                        <textarea
                            placeholder="Message"
                            className="border border-gray-300 rounded-md py-3 px-4 w-full h-48 font-semibold text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-[#198754]"
                        ></textarea>
                        <div className="flex justify-end mt-2">
                            <button className="bg-[#59ab6e] text-white font-semibold px-4 py-3 rounded-md text-xl">
                                Let's Talk
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            <InfoSection />

        </div>
    )
}

export default Contact
