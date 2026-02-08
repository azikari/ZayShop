import { useState } from "react";
import Shoes from "../../../../assets/images/banner_img_01.jpg";
import Watch from "../../../../assets/images/banner_img_02.jpg";
import Camera from "../../../../assets/images/banner_img_03.jpg";

function Slider() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % 3);
  const prevSlide = () => setIndex((prev) => (prev - 1 + 3) % 3);

  return (
    <section className="bg-[#efefef] relative py-12 md:py-24 min-h-[500px] md:min-h-[700px]">
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-[60px] md:text-[120px] text-[#1f6f42] opacity-50 hover:opacity-100 hover:text-[#198754] transition z-10"
      >
        ‹
      </button>

      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 text-center md:text-left">
        {index === 0 && (
          <>
            <div className="max-w-[38rem]">
              <h2 className="text-2xl md:text-4xl font-light mb-3 md:mb-4">
                <span className="text-[#198754] font-semibold">Zay</span>{" "}
                <span className="text-[#198754] font-light">eCommerce</span>
              </h2>
              <h3 className="text-xl md:text-3xl font-normal text-gray-600 mb-2">
                Tiny and Perfect eCommerce Template
              </h3>
              <p className="text-base md:text-xl font-light text-gray-900 leading-relaxed">
                Zay Shop is an eCommerce HTML5 CSS template with latest version
                of Bootstrap 5. This template is 100% free provided by{" "}
                <a
                  href="https://templatemo.com/"
                  className="text-[#198754] underline decoration-[1px] font-light"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  TemplateMo
                </a>{" "}
                website.
              </p>
            </div>
            <img
              src={Shoes}
              alt=""
              className="w-full max-w-[300px] md:max-w-[550px] h-auto"
            />
          </>
        )}

        {index === 1 && (
          <>
            <div className="max-w-[38rem]">
              <h2 className="text-2xl md:text-4xl font-light mb-3 md:mb-4 text-gray-900">
                Proident occaecat
              </h2>
              <h3 className="text-xl md:text-3xl font-normal text-gray-600 mb-2">
                Aliquip ex ea commodo consequat
              </h3>
              <p className="text-base md:text-xl font-light text-gray-900 leading-relaxed">
                You are permitted to use this Zay CSS template for your
                commercial websites.
              </p>
            </div>
            <img
              src={Watch}
              alt=""
              className="w-full max-w-[300px] md:max-w-[550px] h-auto"
            />
          </>
        )}

        {index === 2 && (
          <>
            <div className="max-w-[38rem]">
              <h2 className="text-2xl md:text-4xl font-light mb-3 md:mb-4 text-gray-900">
                Repr in voluptate
              </h2>
              <h3 className="text-xl md:text-3xl font-normal text-gray-600 mb-2">
                Ullamco laboris nisi ut
              </h3>
              <p className="text-base md:text-xl font-light text-gray-900 leading-relaxed">
                We bring you 100% free CSS templates for your websites.
              </p>
            </div>
            <img
              src={Camera}
              alt="Repr in voluptate"
              className="w-full max-w-[300px] md:max-w-[550px] h-auto"
            />
          </>
        )}
      </div>

      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-[60px] md:text-[120px] text-[#1f6f42] opacity-50 hover:opacity-100 hover:text-[#198754] transition z-10"
      >
        ›
      </button>
    </section>
  );
}

export default Slider;
