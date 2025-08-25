import React from "react";
import NewsLetter from "../NewsLetter/NewsLetter";


export default function About() {
  return (
    <>
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl tracking-wide font-semibold text-gray-900">
          ABOUT <span className="text-gray-700">US</span>
        </h2>
        <div className="mt-2 mx-auto h-[3px] w-16 bg-orange-500 rounded-full" />
      </div>

      {/* Top: Image + Text */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        {/* Image */}
        <div className="w-full">
          <img
            src="/images/about_img.png"
            alt="About Forever"
            className="w-full h-auto object-cover rounded-md shadow-sm"
          />
        </div>

        {/* Copy */}
        <div className="text-[15px] leading-7 text-gray-700">
          <p className="mb-4">
            Forever was born out of a passion for innovation and a desire to
            revolutionize the way people shop online. Our journey began with a
            simple idea: provide a platform where customers can easily discover,
            explore, and purchase a wide range of products from the comfort of
            their homes.
          </p>
          <p className="mb-4">
            Since our inception, we’ve worked tirelessly to curate a diverse
            selection of high‑quality products that cater to every taste and
            preference. From fashion and beauty to electronics and home
            essentials, we offer an extensive collection sourced from trusted
            brands and suppliers.
          </p>

          <h3 className="font-semibold text-gray-900 mb-2">Our Mission</h3>
          <p>
            Our mission at Forever is to empower customers with choice,
            convenience, and confidence. We’re dedicated to providing a seamless
            shopping experience that exceeds expectations—from browsing and
            ordering to delivery and beyond.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mt-14">
        <div className="flex items-center gap-3 mb-5">
          <h4 className="text-sm tracking-widest text-gray-600">
            WHY <span className="font-semibold text-gray-800">CHOOSE US</span>
          </h4>
          <span className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rounded-md border overflow-hidden">
          {/* Card 1 */}
          <div className="p-6">
            <p className="font-semibold text-gray-900 mb-2">
              Quality Assurance
            </p>
            <p className="text-gray-600 text-sm leading-6">
              We meticulously select and vet each product to ensure it meets our
              stringent quality standards.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6">
            <p className="font-semibold text-gray-900 mb-2">Convenience</p>
            <p className="text-gray-600 text-sm leading-6">
              With our user‑friendly interface and hassle‑free ordering process,
              shopping has never been easier.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6">
            <p className="font-semibold text-gray-900 mb-2">
              Exceptional Customer Service
            </p>
            <p className="text-gray-600 text-sm leading-6">
              Our dedicated team is here to assist you every step of the way,
              ensuring your satisfaction is our top priority.
            </p>
          </div>
        </div>
      </div>
      
    </section>
    <NewsLetter/>
    </>
  );
}
