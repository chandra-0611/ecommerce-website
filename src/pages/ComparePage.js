import React from 'react';
import { Link } from 'react-router-dom';
import { useCartCompare } from '../context/CartCompareContext';

const ComparePage = () => {
  const { compareItems } = useCartCompare();

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-6">Compare Products</h2>

      {compareItems.length === 0 ? (
        <p className="text-gray-600">No items selected for comparison.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {compareItems.map((product) => (
            <div key={product.id} className="border rounded-lg p-4 shadow-md">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-48 object-cover mb-4 rounded"
              />
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-700 text-sm mt-1">{product.description}</p>
              <p className="text-blue-600 font-bold text-lg mt-2">₹{product.price}</p>
              <Link 
                to={`/product/${product.id}`} 
                className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComparePage;
