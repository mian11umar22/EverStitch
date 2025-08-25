import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default function CollectionData({ categorycheck, subcategorycheck }) {
  const [products, setProducts] = useState([]);
const navigate= useNavigate();
  useEffect(() => {
    async function fetchProducts() {
      try {
         

        const query = new URLSearchParams();

        if (categorycheck.length > 0) {
          query.append("category", categorycheck.join(","));
        }
        if (subcategorycheck.length > 0) {
          query.append("subCategory", subcategorycheck.join(","));
        }

console.log("Query string:", query.toString());

        const response = await fetch(
            
          `http://localhost:5000/api/filter-collection?${query.toString()}`
        );

        const data = await response.json();
        console.log("Fetched products:", data);
        setProducts(data.data || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

    fetchProducts();
  }, [categorycheck, subcategorycheck]); // ✅ re-fetch when filters change

  return (
    <div className="bg-white py-12">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-black tracking-wide">
          All <span className="text-orange-500">COLLECTIONS</span>
        </h1>
      </div>

      {/* Grid inside container with side spacing */}
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {products.length > 0 ? (
            products.map((product, index) => (
              <Link
                to={`/product/${product._id}`}
                key={product._id}
                className="flex flex-col items-start"
              >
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
              </Link>
            ))
          ) : (
            <p className="text-gray-500 text-center col-span-full">
              No products found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
