import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../data/products';
import { getTechnicalSheet } from '../data/technicalSheets';
import TechnicalSheetView from '../components/tds/TechnicalSheetView';

const TechnicalDataSheetPage: React.FC = () => {
  const { productId } = useParams();
  const product = productId ? getProductById(productId) : undefined;

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-28">
        <h1 className="text-3xl font-bold text-gray-900">Product not found</h1>
        <p className="mt-3 text-gray-700">There is no Selecto product with this technical data sheet.</p>
        <Link to="/products" className="mt-6 inline-flex rounded-md bg-pink-700 px-4 py-2 text-sm font-medium text-white">
          Back to Products
        </Link>
      </div>
    );
  }

  return <TechnicalSheetView product={product} sheet={getTechnicalSheet(product)} />;
};

export default TechnicalDataSheetPage;
