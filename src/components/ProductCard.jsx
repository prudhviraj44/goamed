import { useState } from 'react';
import { products } from '../data/mockData';

const ProductCard = ({ product, onAddToCart }) => {
    const [quantity, setQuantity] = useState(0);
    const [isAdding, setIsAdding] = useState(false);

    const nearestExpiry = product.batches[0]?.expiry;
    const inStock = product.batches.reduce((sum, batch) => sum + batch.quantity, 0);

    const handleAdd = () => {
        setIsAdding(true);
        setQuantity(1);
        onAddToCart(product.id, 1);
        setTimeout(() => setIsAdding(false), 300);
    };

    const handleIncrement = () => {
        const newQty = quantity + 1;
        setQuantity(newQty);
        onAddToCart(product.id, 1);
    };

    const handleDecrement = () => {
        if (quantity > 0) {
            const newQty = quantity - 1;
            setQuantity(newQty);
            // In real app, would update cart context
        }
    };

    return (
        <div className="card-hover animate-fade-in">
            <div className="flex items-start gap-3">
                <div className="text-4xl">{product.image}</div>

                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">
                        {product.brandName}
                    </h3>
                    <p className="text-sm text-gray-600 truncate">
                        {product.genericName}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                        {product.strength} • {product.form} • {product.packSize}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                        <span className={`badge ${inStock > 100 ? 'badge-success' : 'badge-warning'}`}>
                            {inStock > 0 ? `In Stock • ${product.batches.length} Batches` : 'Out of Stock'}
                        </span>
                    </div>

                    {nearestExpiry && (
                        <p className="text-xs text-amber-600 mt-1">
                            📅 Nearest expiry: {new Date(nearestExpiry).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                            })}
                        </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                        <div>
                            <p className="text-lg font-bold text-gray-900">
                                ₹{product.distributorPrice.toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-500">
                                MRP: ₹{product.mrp.toFixed(2)} • GST {product.gst}%
                            </p>
                        </div>

                        {quantity === 0 ? (
                            <button
                                onClick={handleAdd}
                                className={`btn-primary px-6 py-2 text-sm ${isAdding ? 'scale-95' : ''
                                    }`}
                            >
                                Add
                            </button>
                        ) : (
                            <div className="flex items-center gap-2 bg-primary-50 rounded-lg p-1">
                                <button
                                    onClick={handleDecrement}
                                    className="w-8 h-8 rounded-md bg-white text-primary-600 font-bold hover:bg-primary-100 active:scale-95 transition-all"
                                >
                                    −
                                </button>
                                <span className="w-8 text-center font-semibold text-primary-600">
                                    {quantity}
                                </span>
                                <button
                                    onClick={handleIncrement}
                                    className="w-8 h-8 rounded-md bg-primary-600 text-white font-bold hover:bg-primary-700 active:scale-95 transition-all"
                                >
                                    +
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
