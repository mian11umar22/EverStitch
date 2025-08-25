export default function HeroSection() {
  return (
    <section className="w-full mt-12">
      {" "}
      {/* margin from top */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 border border-gray-200 overflow-hidden rounded-lg">
          {/* Left side */}
          <div className="bg-white flex items-center">
            <div className="w-full md:w-5/6 lg:w-4/5 mx-auto py-10 sm:py-14">
              {/* Small eyebrow with line + orange accent */}
              <div className="flex items-center gap-4 text-gray-700">
                <span className="h-[2px] w-10 bg-orange-500" />
                <span className="tracking-wider text-sm font-semibold text-black">
                  OUR BESTSELLERS
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-snug font-serif text-black">
                Latest Arrivals
              </h1>

              {/* CTA as text only */}
              <div className="flex items-center gap-3 mt-6 font-semibold text-black">
                SHOP NOW
                <span className="h-[2px] w-12 bg-orange-500" />
              </div>
            </div>
          </div>

          {/* Right side: Image */}
          <div className="relative bg-orange-50">
            <img
              src="/images/hero_img.png" // Place inside public/images
              alt="Latest Arrivals"
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="eager"
            />
            {/* smaller height */}
            <div className="pt-[45%] md:pt-0 md:min-h-[400px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
