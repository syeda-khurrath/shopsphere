
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-black text-white px-10 py-4 flex justify-between items-center shadow-lg">
        <h1 className="text-3xl font-bold tracking-wide">
          ShopSphere
        </h1>

        <div className="space-x-6 text-lg">
          <button className="hover:text-gray-300">
            Home
          </button>

          <button className="hover:text-gray-300">
            Products
          </button>

          <button className="hover:text-gray-300">
            Cart
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20 px-10 text-center">
        <h2 className="text-5xl font-extrabold mb-6">
          Welcome to ShopSphere
        </h2>

        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Explore premium electronics, gadgets, and accessories at the best prices.
        </p>

        <button className="mt-8 bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition duration-300">
          Shop Now
        </button>
      </section>

      {/* Products Section */}
      <section className="px-10 py-16">
        <h2 className="text-4xl font-bold mb-10 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">
                  {product.name}
                </h3>

                <p className="text-gray-600 mb-4">
                  {product.description}
                </p>

                <div className="flex justify-between items-center">
                  <p className="text-2xl font-bold text-black">
                    ₹{product.price}
                  </p>

                  <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-6 text-center mt-10">
        <p>
          © 2026 ShopSphere. Built with React, Node.js, MongoDB & Kubernetes.
        </p>
      </footer>
    </div>
  );
}

export default App;

