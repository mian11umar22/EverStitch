import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../CartContext/CartContext";
import toast from "react-hot-toast";

export default function SinglePage() {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(
          `http://localhost:5000/api/single-product/${id}`
        );
        const data = await res.json();
        setProduct(data?.data || null);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    }
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-72">
        <p className="text-gray-500">Loading product…</p>
      </div>
    );
  }

const handleAddToCart = () => {
  if (!size) {
    toast.error("Please select a size first 🙂");
    return;
  }

 const cartItem = {
   id: `${product._id}-${size}`,
   productId: product._id,
   name: product.name,
   price: product.price,
   image: Array.isArray(product.image) ? product.image[0] : product.image,
   selectedSize: size,
   qty: 1,
 };

  addToCart(cartItem);
  toast.success(`✅ ${product.name} (Size ${size}) added to cart!`);
};


  return (
    <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[450px] w-auto object-cover rounded-lg shadow-md"
          />
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
          <p className="mt-3 text-lg text-gray-600">{product.description}</p>
          <p className="mt-4 text-xl font-semibold text-orange-600">
            ${product.price}
          </p>

          {/* Size Selection */}
          {product.sizes?.length > 0 && (
            <div className="mt-6">
              <h3 className="font-medium text-gray-700">Select Size:</h3>
              <div className="mt-2 flex gap-3">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-4 py-2 rounded-md border ${
                      size === s
                        ? "bg-orange-500 text-white border-orange-500"
                        : "bg-white text-gray-700 border-gray-300 hover:border-orange-500"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-md font-medium
                       bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700 transition shadow-sm
                       disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={!product.sizes?.length}
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
