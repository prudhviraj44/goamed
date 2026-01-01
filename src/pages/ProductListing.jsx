import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/mockData';

const ProductListing = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [selectedFilters, setSelectedFilters] = useState({
        category: searchParams.get('category') || '',
        form: '',
        inStockOnly: false
    });
    const [showFilters, setShowFilters] = useState(false);

    const searchQuery = searchParams.get('search') || '';

    // Filter products
    let filteredProducts = products;

    if (searchQuery) {
        filteredProducts = filteredProducts.filter(p =>
            p.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.genericName.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (selectedFilters.category) {
        filteredProducts = filteredProducts.filter(p => p.category === selectedFilters.category);
    }

    if (selectedFilters.form) {
        filteredProducts = filteredProducts.filter(p => p.form === selectedFilters.form);
    }

    if (selectedFilters.inStockOnly) {
        filteredProducts = filteredProducts.filter(p =>
            p.batches.reduce((sum, b) => sum + b.quantity, 0) > 0
        );
    }

    const forms = [...new Set(products.map(p => p.form))];

    const handleAddToCart = (productId, quantity) => {
        console.log('Add to cart:', productId, quantity);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4 pt-safe sticky top-0 z-40">
                <div className="max-w-lg mx-auto">
                    <div className="flex items-center gap-3 mb-3">
                        <button
                            onClick={() => navigate('/home')}
                            className="text-2xl"
                        >
                            ←
                        </button>
                        <h1 className="text-xl font-bold text-gray-900 flex-1">
                            {searchQuery ? `Search: "${searchQuery}"` : 'Products'}
                        </h1>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="text-2xl"
                        >
                            🔍
                        </button>
                    </div>

                    {/* Filter Chips */}
                    {(selectedFilters.category || selectedFilters.form || selectedFilters.inStockOnly) && (
                        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                            {selectedFilters.category && (
                                <button
                                    onClick={() => setSelectedFilters({ ...selectedFilters, category: '' })}
                                    className="badge badge-info flex items-center gap-1"
                                >
                                    {categories.find(c => c.id === selectedFilters.category)?.name}
                                    <span>✕</span>
                                </button>
                            )}
                            {selectedFilters.form && (
                                <button
                                    onClick={() => setSelectedFilters({ ...selectedFilters, form: '' })}
                                    className="badge badge-info flex items-center gap-1"
                                >
                                    {selectedFilters.form}
                                    <span>✕</span>
                                </button>
                            )}
                            {selectedFilters.inStockOnly && (
                                <button
                                    onClick={() => setSelectedFilters({ ...selectedFilters, inStockOnly: false })}
                                    className="badge badge-success flex items-center gap-1"
                                >
                                    In Stock Only
                                    <span>✕</span>
                                </button>
                            )}
                            <button
                                onClick={() => setSelectedFilters({ category: '', form: '', inStockOnly: false })}
                                className="text-xs text-primary-600 font-medium"
                            >
                                Clear All
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Filters Panel */}
            {showFilters && (
                <div className="bg-white border-b border-gray-200 p-4 animate-slide-up">
                    <div className="max-w-lg mx-auto space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category
                            </label>
                            <select
                                value={selectedFilters.category}
                                onChange={(e) => setSelectedFilters({ ...selectedFilters, category: e.target.value })}
                                className="input"
                            >
                                <option value="">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Form
                            </label>
                            <select
                                value={selectedFilters.form}
                                onChange={(e) => setSelectedFilters({ ...selectedFilters, form: e.target.value })}
                                className="input"
                            >
                                <option value="">All Forms</option>
                                {forms.map(form => (
                                    <option key={form} value={form}>{form}</option>
                                ))}
                            </select>
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedFilters.inStockOnly}
                                onChange={(e) => setSelectedFilters({ ...selectedFilters, inStockOnly: e.target.checked })}
                                className="w-5 h-5 text-primary-600 rounded"
                            />
                            <span className="text-sm font-medium text-gray-700">In Stock Only</span>
                        </label>
                    </div>
                </div>
            )}

            {/* Products Grid */}
            <div className="max-w-lg mx-auto p-4">
                <p className="text-sm text-gray-600 mb-4">
                    {filteredProducts.length} products found
                </p>

                {filteredProducts.length > 0 ? (
                    <div className="space-y-3">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                        <p className="text-gray-600">Try adjusting your filters or search query</p>
                    </div>
                )}
            </div>

            <BottomNav />
        </div>
    );
};

export default ProductListing;
