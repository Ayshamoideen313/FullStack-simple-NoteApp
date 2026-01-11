import { Link } from "react-router-dom";
import React from 'react'

function Hero() {
  return (
    <div className="min-h-screen bg-green-200 flex items-center justify-center px-4">

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Text */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold text-emerald-900 mb-4">
            Organize Your Notes Effortlessly
          </h1>

          <p className="text-emerald-700 mb-6">
            Create, manage, and access your notes anytime, anywhere.
          </p>

          <Link to="/home">
            <button className="bg-emerald-900 text-white px-6 py-2 rounded
                               hover:bg-emerald-800 hover:shadow transition">
              Get Started
            </button>
          </Link>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://images.stockcake.com/public/8/8/9/8896696e-5e63-41cb-83b9-5a801dc3c77c_large/writing-at-desk-stockcake.jpg"
            alt="Notes Illustration"
            className="w-80 md:w-96"
          />
        </div>

      </div>

    </div>
  );
}

export default Hero;
