import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { getProductById } from '../data/products';

const formatPrice = (price: number) => {
  const fractionDigits = Number.isInteger(price) ? 0 : 2;
  return price.toLocaleString('en-PK', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: 2,
  });
};

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams();
  const product = productId ? getProductById(productId) : undefined;

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-28">
        <h1 className="text-3xl font-bold text-gray-900">Product not found</h1>
        <Link to="/products" className="mt-6 inline-flex rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-gray-50 px-4 pb-16 pt-28 md:px-8">
      <article className="mx-auto grid max-w-5xl items-start gap-8 rounded-xl bg-white p-5 shadow-md md:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.2fr)] md:p-8">
        <img src={product.imageUrl} alt={`${product.name} pack`} className="mx-auto h-64 w-full max-w-sm object-contain" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">{product.name}</h1>
          <p className="mt-2 text-lg text-gray-900">{product.tagline}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-700">{product.description}</p>
          {product.packs && (
            <table className="mt-6 w-full max-w-md border-collapse text-sm">
              <thead>
                <tr className="border-b border-blue-100 text-left text-xs uppercase tracking-wide text-blue-800">
                  <th className="py-2 font-semibold">Pack</th>
                  <th className="py-2 text-right font-semibold">PKR</th>
                </tr>
              </thead>
              <tbody>
                {product.packs.map((pack) => (
                  <tr key={pack.quantity} className="border-b border-blue-50 last:border-0">
                    <td className="py-2 text-gray-700">{pack.quantity}</td>
                    <td className="py-2 text-right font-medium tabular-nums text-gray-900">{formatPrice(pack.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to={`/products/${product.id}/how-to-use`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-pink-700 px-4 py-2 text-sm font-medium text-white shadow-md hover:bg-pink-800"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              How to Use
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-md border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ProductDetailPage;
