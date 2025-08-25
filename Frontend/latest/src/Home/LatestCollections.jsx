import { useEffect, useState } from "react";

export default function LatestCollections() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      let response = await fetch("http://localhost:5000/api/home-products");
      let data = await response.json();
      console.log(data);
      setProducts(data.data);
    }
    fetchProducts();
  }, []);

  return (
    <div className="bg-white py-12">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-black tracking-wide">
          LATEST <span className="text-orange-500">COLLECTIONS</span>
        </h1>
       
      </div>

      {/* Grid inside container with side spacing */}
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {products.map((product, index) => (
            <div key={index} className="flex flex-col items-start">
              <img
                src={product.image[0]}
                alt={product.name}
                className="w-full h-72 object-cover rounded-lg border border-gray-200"
              />
              <h2 className="mt-3 text-lg font-medium text-black">
                {product.name}
              </h2>
              <p className="text-base font-semibold text-gray-800">
                ${product.price}
              </p>
             
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
